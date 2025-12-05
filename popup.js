/**
 * Popup Script
 * Handles UI interactions and coordinates with content script and Gemini API
 */

import { generateRecruiterEmail } from './utils/geminiClient.js';

// DOM elements
const recruiterEmailInput = document.getElementById('recruiter-email');
const jobTitleInput = document.getElementById('job-title');
const companyNameInput = document.getElementById('company-name');
const emailOutput = document.getElementById('email-output');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const gmailBtn = document.getElementById('gmail-btn');
const errorDiv = document.getElementById('error');

let generatedEmailText = '';

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
  // Request scraped job details from content script
  await loadJobDetails();
  
  // Set up event listeners
  generateBtn.addEventListener('click', handleGenerateEmail);
  copyBtn.addEventListener('click', handleCopyEmail);
  gmailBtn.addEventListener('click', handleOpenGmail);
});

/**
 * Load job details from the LinkedIn page
 */
async function loadJobDetails() {
  try {
    // Get current active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url || !tab.url.includes('linkedin.com/jobs')) {
      showError('Please navigate to a LinkedIn job page first.');
      return;
    }

    // Try to get from session storage first
    const sessionData = await chrome.storage.local.get(['lastJobDetails']);
    if (sessionData.lastJobDetails) {
      populateForm(sessionData.lastJobDetails);
      return;
    }

    // Request from content script
    chrome.tabs.sendMessage(tab.id, { action: 'getJobDetails' }, (response) => {
      if (chrome.runtime.lastError) {
        // Content script might not be ready, that's okay
        console.log('Content script not ready:', chrome.runtime.lastError.message);
        return;
      }
      
      if (response) {
        populateForm(response);
      }
    });
  } catch (error) {
    console.error('Error loading job details:', error);
  }
}

/**
 * Populate form fields with scraped data
 */
function populateForm(details) {
  if (details.email) {
    recruiterEmailInput.value = details.email;
  }
  if (details.jobTitle) {
    jobTitleInput.value = details.jobTitle;
  }
  if (details.companyName) {
    companyNameInput.value = details.companyName;
  }
}

/**
 * Handle Generate Email button click
 */
async function handleGenerateEmail() {
  const recruiterEmail = recruiterEmailInput.value.trim();
  const jobTitle = jobTitleInput.value.trim();
  const companyName = companyNameInput.value.trim();

  // Validation
  if (!recruiterEmail) {
    showError('Please enter a recruiter email address.');
    return;
  }

  if (!jobTitle) {
    showError('Please enter a job title.');
    return;
  }

  if (!companyName) {
    showError('Please enter a company name.');
    return;
  }

  // Check if API key is set
  const storage = await chrome.storage.sync.get(['apiKey']);
  if (!storage.apiKey) {
    showError('Please set your Gemini API key. Right-click the extension icon and select Options.');
    return;
  }

  // Show loading state
  generateBtn.disabled = true;
  generateBtn.textContent = '✨ Generating... ✨';
  hideError();
  emailOutput.value = '🎨 Creating your amazing email... Please wait! 🎨';

  try {
    // Call Gemini API
    const emailText = await generateRecruiterEmail(jobTitle, companyName, recruiterEmail);
    
    // Display the generated email
    generatedEmailText = emailText;
    emailOutput.value = emailText;
    
    // Enable action buttons
    copyBtn.disabled = false;
    gmailBtn.disabled = false;

    // Reset button
    generateBtn.disabled = false;
    generateBtn.textContent = 'Generate Email';
    
  } catch (error) {
    showError(error.message || 'Failed to generate email. Please check your API key.');
    emailOutput.value = '';
    generateBtn.disabled = false;
    generateBtn.textContent = 'Generate Email';
    copyBtn.disabled = true;
    gmailBtn.disabled = true;
  }
}

/**
 * Handle Copy Email button click
 */
async function handleCopyEmail() {
  if (!generatedEmailText) return;

  try {
    await navigator.clipboard.writeText(generatedEmailText);
    copyBtn.textContent = '✅ Copied!';
    setTimeout(() => {
      copyBtn.textContent = 'Copy Email';
    }, 2000);
  } catch (error) {
    showError('Failed to copy email to clipboard.');
  }
}

/**
 * Handle Open Gmail button click
 */
async function handleOpenGmail() {
  if (!generatedEmailText) return;

  const recruiterEmail = recruiterEmailInput.value.trim();
  const jobTitle = jobTitleInput.value.trim();

  // Construct Gmail compose URL
  const subject = encodeURIComponent(`Job Application - ${jobTitle}`);
  const body = encodeURIComponent(generatedEmailText);
  const to = encodeURIComponent(recruiterEmail);
  
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
  
  // Open Gmail in a new tab
  chrome.tabs.create({ url: gmailUrl });
}

/**
 * Show error message
 */
function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.remove('hidden');
}

/**
 * Hide error message
 */
function hideError() {
  errorDiv.classList.add('hidden');
}
