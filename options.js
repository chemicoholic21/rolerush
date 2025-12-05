// Options page script
document.addEventListener('DOMContentLoaded', async () => {
  const apiKeyInput = document.getElementById('api-key');
  const resumeUpload = document.getElementById('resume-upload');
  const defaultNameInput = document.getElementById('default-name');
  const defaultEmailInput = document.getElementById('default-email');
  const saveSettingsBtn = document.getElementById('save-settings');
  const loadEnvBtn = document.getElementById('load-env');
  const resumeStatus = document.getElementById('resume-status');
  const resumeName = document.getElementById('resume-name');
  const removeResumeBtn = document.getElementById('remove-resume');
  const successDiv = document.getElementById('success');
  const errorDiv = document.getElementById('error');

  // Load existing settings
  const settings = await chrome.storage.sync.get(['apiKey', 'userName', 'userEmail', 'resumeFileName']);
  if (settings.apiKey) {
    apiKeyInput.value = settings.apiKey;
  }
  if (settings.userName) {
    defaultNameInput.value = settings.userName;
  }
  if (settings.userEmail) {
    defaultEmailInput.value = settings.userEmail;
  }
  if (settings.resumeFileName) {
    resumeName.textContent = settings.resumeFileName;
    resumeStatus.classList.remove('hidden');
  }

  // Load from .env file
  loadEnvBtn.addEventListener('click', async () => {
    // Note: Chrome extensions can't directly read local files for security reasons
    // User needs to manually copy the key or use the helper script
    const instructions = `To load your API key from .env:
    
1. Open your .env file
2. Find the line with GEMINI_API_KEY or API_KEY
3. Copy the value after the = sign
4. Paste it into the API Key field above

Alternatively, run: node load-env.js (if you have Node.js installed)`;
    
    alert(instructions);
  });

  // Handle resume upload
  resumeUpload.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      showError('Please upload a PDF file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      showError('File size must be less than 5MB.');
      return;
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
      
      await chrome.storage.local.set({
        resume: base64,
        resumeFileName: file.name,
        resumeMimeType: file.type
      });

      resumeName.textContent = file.name;
      resumeStatus.classList.remove('hidden');
      showSuccess('Resume uploaded successfully!');
    } catch (error) {
      showError('Error uploading resume: ' + error.message);
    }
  });

  // Remove resume
  removeResumeBtn.addEventListener('click', async () => {
    await chrome.storage.local.remove(['resume', 'resumeFileName', 'resumeMimeType']);
    await chrome.storage.sync.remove(['resumeFileName']);
    resumeStatus.classList.add('hidden');
    resumeUpload.value = '';
    showSuccess('Resume removed.');
  });

  // Save settings
  saveSettingsBtn.addEventListener('click', async () => {
    const apiKey = apiKeyInput.value.trim();
    const userName = defaultNameInput.value.trim();
    const userEmail = defaultEmailInput.value.trim();

    if (!apiKey) {
      showError('Please enter your Gemini API key.');
      return;
    }

    if (userName && !userEmail) {
      showError('Please enter your email address.');
      return;
    }

    try {
      await chrome.storage.sync.set({
        apiKey,
        userName,
        userEmail
      });

      showSuccess('Settings saved successfully!');
    } catch (error) {
      showError('Error saving settings: ' + error.message);
    }
  });

  function showSuccess(message) {
    successDiv.textContent = message;
    successDiv.classList.remove('hidden');
    errorDiv.classList.add('hidden');
    setTimeout(() => {
      successDiv.classList.add('hidden');
    }, 3000);
  }

  function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    successDiv.classList.add('hidden');
  }
});

