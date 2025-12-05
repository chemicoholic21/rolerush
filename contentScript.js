/**
 * Content Script for LinkedIn Job Pages
 * Detects recruiter email and extracts job details from the page
 */

(function() {
  'use strict';

  // Simple throttle to avoid excessive scans during scroll/DOM changes
  function throttle(fn, wait) {
    let last = 0;
    let timeout;
    return (...args) => {
      const now = Date.now();
      const remaining = wait - (now - last);
      if (remaining <= 0) {
        last = now;
        fn(...args);
      } else if (!timeout) {
        timeout = setTimeout(() => {
          last = Date.now();
          timeout = null;
          fn(...args);
        }, remaining);
      }
    };
  }

  // Debounced scan on scroll/DOM changes
  const scanPageForEmails = throttle(() => {
    const details = extractJobDetails();
    if (details.email) {
      showEmailIndicator(details.email);
      chrome.storage.local.set({ lastJobDetails: details });
    }
  }, 1500);

  /**
   * Extract email from text using regex patterns
   * Looks for patterns like "mail to someone@example.com"
   */
  function extractEmail(text) {
    // Pattern 1: "mail to email@domain.com"
    const mailToPattern = /mail\s+to\s+([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i;
    let match = text.match(mailToPattern);
    if (match) return match[1];

    // Pattern 2: Direct email addresses
    const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
    const emails = text.match(emailRegex);
    if (emails && emails.length > 0) {
      // Filter out common non-recruiter emails
      const filtered = emails.filter(email => 
        !email.includes('noreply') && 
        !email.includes('no-reply') &&
        !email.includes('linkedin.com')
      );
      return filtered[0] || emails[0];
    }

    return null;
  }

  /**
   * Extract recruiter name from the page
   */
  function extractRecruiterName() {
    // Try various selectors for recruiter/hiring manager name
    const selectors = [
      '.jobs-poster__name',
      '.jobs-company__box h3',
      '[data-test-id="job-poster-name"]',
      '.jobs-details-top-card__job-poster-name'
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) {
        const text = element.textContent.trim();
        if (text && text.length < 100) { // Reasonable name length
          return text;
        }
      }
    }

    return null;
  }

  /**
   * Extract job details from LinkedIn page
   * Returns job title, company name, recruiter info, and email
   */
  function extractJobDetails() {
    // Job title selectors (LinkedIn uses various class names)
    const jobTitleSelectors = [
      'h1.job-details-jobs-unified-top-card__job-title',
      'h1.top-card-layout__title',
      'h1.jobs-details-top-card__job-title',
      '.jobs-details-top-card__job-title h1'
    ];

    let jobTitle = '';
    for (const selector of jobTitleSelectors) {
      const element = document.querySelector(selector);
      if (element) {
        jobTitle = element.textContent.trim();
        break;
      }
    }

    // Company name selectors
    const companySelectors = [
      'a.topcard__org-name-link',
      'a.job-details-jobs-unified-top-card__company-name',
      '.jobs-details-top-card__company-name a',
      '.jobs-company__box h4 a'
    ];

    let companyName = '';
    for (const selector of companySelectors) {
      const element = document.querySelector(selector);
      if (element) {
        companyName = element.textContent.trim();
        break;
      }
    }

    // Extract recruiter name
    const recruiterName = extractRecruiterName();

    // Extract email from page text
    const pageText = document.body.innerText || document.body.textContent || '';
    const email = extractEmail(pageText);

    return {
      jobTitle: jobTitle || null,
      companyName: companyName || null,
      recruiterName: recruiterName || null,
      email: email || null,
      url: window.location.href
    };
  }

  /**
   * Listen for messages from popup
   */
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getJobDetails') {
      const details = extractJobDetails();
      sendResponse(details);
    }
    return true; // Indicates we will send a response asynchronously
  });

  // Auto-extract on page load
  scanPageForEmails();

  // Re-scan on scroll (throttled) to catch lazy-loaded content
  window.addEventListener('scroll', scanPageForEmails, { passive: true });

  // Re-scan on DOM mutations (list pages and dynamic loads)
  const observer = new MutationObserver(() => scanPageForEmails());
  observer.observe(document.body, { childList: true, subtree: true });
})();

