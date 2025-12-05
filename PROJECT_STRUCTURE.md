# 📦 Complete Project Structure

```
job-apply-extension/ (or rolerush/)
├── manifest.json              # Chrome extension manifest (Manifest v3)
├── popup.html                  # Extension popup UI
├── popup.js                    # Popup logic and event handlers
├── contentScript.js            # Content script for LinkedIn job pages
├── background.js               # Background service worker
├── style.css                   # Modern, clean styles with Google Fonts
├── options.html                # Settings page for API key
├── options.js                  # Settings page logic
├── options.css                 # Settings page styles
├── utils/
│   └── geminiClient.js         # Gemini API client (ES6 module)
├── icons/
│   ├── icon16.png              # 16x16 extension icon
│   ├── icon48.png              # 48x48 extension icon
│   └── icon128.png             # 128x128 extension icon
├── README.md                   # Main documentation
├── SETUP.md                    # Setup instructions
├── QUICKSTART.md               # Quick start guide
└── PROJECT_STRUCTURE.md        # This file
```

## 📄 File Descriptions

### Core Extension Files

**manifest.json**
- Manifest v3 configuration
- Permissions: `activeTab`, `tabs`, `scripting`, `storage`
- Content script injection for `https://www.linkedin.com/jobs/*`
- Background service worker
- Popup and options page configuration

**popup.html**
- Clean, minimal UI
- Input fields: Recruiter Email, Job Title, Company Name
- Textarea for generated email output
- Buttons: Generate Email, Copy Email, Open Gmail

**popup.js**
- ES6 module that imports `geminiClient.js`
- Requests job details from content script on load
- Handles form interactions
- Calls Gemini API via `generateRecruiterEmail()`
- Manages copy and Gmail opening functionality

**contentScript.js**
- Injected into LinkedIn job pages
- Detects recruiter email (looks for "mail to someone@example.com")
- Extracts: Job title, Company name, Recruiter name, Email
- Sends data to popup via `chrome.runtime.sendMessage`

**background.js**
- Service worker for message handling
- Handles Gmail compose window opening
- Manages communication between popup and content script

**style.css**
- Modern, clean design
- Uses Google Fonts (Inter)
- Rounded buttons
- Light blue/purple gradient accents
- Responsive and minimal UI

### Utility Files

**utils/geminiClient.js**
- ES6 module export
- Function: `generateRecruiterEmail(jobTitle, companyName, recruiterEmail)`
- Calls Gemini 2.0 Flash API (with 1.5 Flash fallback)
- Uses API key from Chrome storage
- Returns generated email text

### Configuration Files

**options.html/js/css**
- Settings page for API key configuration
- Resume upload (optional)
- Default user information

## 🔧 Key Features

1. **Auto-detection**: Automatically extracts job details from LinkedIn pages
2. **AI Email Generation**: Uses Gemini 2.0 Flash API to generate professional emails
3. **One-click Actions**: Copy email or open Gmail with pre-filled content
4. **Minimal UI**: Clean, fast, and simple interface
5. **Error Handling**: Graceful fallbacks and user-friendly error messages

## 🚀 Quick Start

1. Load extension in Chrome (`chrome://extensions/` → Developer mode → Load unpacked)
2. Set API key in Options (right-click extension → Options)
3. Navigate to a LinkedIn job page
4. Click extension icon → Generate Email → Copy or Open Gmail

## 📝 Code Quality

- ✅ Clean, well-documented code
- ✅ Plain JavaScript (no TypeScript)
- ✅ ES6 modules for organization
- ✅ Beginner-friendly comments
- ✅ Error handling throughout
- ✅ No backend required (fully client-side)

