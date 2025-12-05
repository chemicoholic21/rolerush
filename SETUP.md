# Setup Instructions

## 📦 Complete Folder Structure

```
job-apply-extension/
├── manifest.json
├── popup.html
├── popup.js
├── contentScript.js
├── background.js
├── style.css
├── options.html
├── options.js
├── options.css
├── utils/
│   └── geminiClient.js
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## 🚀 How to Load Extension in Chrome

1. **Open Chrome Extensions Page**
   - Open Chrome browser
   - Navigate to `chrome://extensions/`
   - Or go to Menu (⋮) → Extensions → Manage Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click the "Load unpacked" button
   - Select the `job-apply-extension` folder (or `rolerush` folder)
   - The extension should now appear in your extensions list

4. **Pin the Extension** (Optional)
   - Click the puzzle piece icon (🧩) in Chrome toolbar
   - Find "Job Apply Extension" and click the pin icon

## 🔑 How to Generate a Gemini API Key

1. **Visit Google AI Studio**
   - Go to https://makersuite.google.com/app/apikey
   - Sign in with your Google account

2. **Create API Key**
   - Click "Create API Key" button
   - Select "Create API key in new project" (or choose existing project)
   - Copy the generated API key

3. **Set API Key in Extension**
   - Right-click the extension icon in Chrome toolbar
   - Select "Options"
   - Paste your API key in the "Gemini API Key" field
   - Click "Save Settings"

**Alternative: Using .env file**
- If you have a `.env` file with `GEMINI_API_KEY=your_key_here`
- Copy the key value and paste it in the Options page
- Or run `node load-env.js` to see your key

## 🧪 How to Test on a LinkedIn Job Page

1. **Navigate to a LinkedIn Job Posting**
   - Go to https://www.linkedin.com/jobs/
   - Search for any job
   - Click on a job posting to open it

2. **Open the Extension**
   - Click the extension icon in your Chrome toolbar
   - The popup should open

3. **Auto-Fill Test**
   - The extension should automatically detect:
     - Job title (if available)
     - Company name (if available)
     - Recruiter email (if mentioned on the page)

4. **Generate Email Test**
   - Fill in any missing fields (recruiter email is required)
   - Click "Generate Email"
   - Wait for the AI to generate the email (should take 2-5 seconds)
   - The generated email should appear in the textarea

5. **Test Actions**
   - **Copy Email**: Click "Copy Email" - email should be copied to clipboard
   - **Open Gmail**: Click "Open Gmail" - Gmail compose window should open with email pre-filled

## 🐛 Troubleshooting

### Extension Not Loading
- Make sure all files are in the correct folder structure
- Check Chrome's extension error page for details
- Ensure `manifest.json` is valid JSON

### API Key Issues
- Verify your API key is correct (no extra spaces)
- Check if you have API quota remaining
- Try regenerating the API key

### Email Not Generating
- Check browser console (F12) for errors
- Verify API key is set in Options
- Make sure you have internet connection
- Check if Gemini API is accessible

### Content Script Not Working
- Make sure you're on a LinkedIn job page: `https://www.linkedin.com/jobs/*`
- Refresh the page after installing the extension
- Check if content script is injected (F12 → Console)

### Gmail Not Opening
- Make sure pop-ups are not blocked
- Try manually opening Gmail first
- Check if you're logged into Gmail

## 📝 Testing with Mock Data

If you want to test without a LinkedIn page:

1. Open the extension popup
2. Manually enter:
   - Recruiter Email: `recruiter@example.com`
   - Job Title: `Software Engineer`
   - Company Name: `Tech Corp`
3. Click "Generate Email"
4. The extension will call Gemini API and generate an email

## ✅ Checklist

Before using the extension:

- [ ] Extension loaded in Chrome
- [ ] API key set in Options
- [ ] Tested on a LinkedIn job page
- [ ] Generated email successfully
- [ ] Copied email to clipboard
- [ ] Opened Gmail with pre-filled email

## 🎯 Quick Test Commands

Open Chrome DevTools Console (F12) and run:

```javascript
// Check if API key is set
chrome.storage.sync.get(['apiKey'], (result) => {
  console.log('API Key:', result.apiKey ? 'Set ✓' : 'Not set ✗');
});

// Check last job details
chrome.storage.local.get(['lastJobDetails'], (result) => {
  console.log('Last Job Details:', result.lastJobDetails);
});
```

