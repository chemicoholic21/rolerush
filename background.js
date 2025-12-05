/**
 * Background Service Worker
 * Handles messages between popup and content script
 * Manages Gmail compose window opening
 */

// Listen for messages from popup or content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'openGmail') {
    // Handle Gmail compose window opening
    const { email, subject, body } = request;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    chrome.tabs.create({ url: gmailUrl }, (tab) => {
      sendResponse({ success: true, tabId: tab.id });
    });
    
    return true; // Indicates we will send a response asynchronously
  }
  
  // Forward other messages if needed
  return false;
});

// Optional: Log when extension is installed
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Job Apply Extension installed');
  }
});
