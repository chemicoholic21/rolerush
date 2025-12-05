# RoleRush - Quick Job Application Chrome Extension

A Chrome extension that helps you quickly apply to LinkedIn jobs by auto-generating professional application emails using Google's Gemini AI.

## Features

- 🎯 **Auto-detects emails** from LinkedIn job postings
- ✨ **AI-powered email generation** using Gemini 2.5 Flash API
- 📄 **Resume storage** - upload once, use everywhere
- 🚀 **One-click actions** - copy, open in Gmail, or send via mailto
- 🎨 **Minimal UI** - fast and simple to use

## Installation

1. **Clone or download this repository**

2. **Create extension icons (optional but recommended)**
   - Open `create-icons.html` in your browser
   - Click "Generate Icons" (auto-generated on load)
   - Download each icon (icon16.png, icon48.png, icon128.png)
   - Place them in the `icons/` folder
   - Note: The extension will work without custom icons, but Chrome may show warnings

3. **Get your Gemini API Key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

4. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `rolerush` folder

5. **Configure the extension**
   - Click on the RoleRush icon in your Chrome toolbar
   - Click "Settings" or right-click the icon and select "Options"
   - Enter your Gemini API key
   - (Optional) Upload your resume PDF
   - (Optional) Set your default name and email
   - Click "Save Settings"

## Using .env File

If you have a `.env` file with your API key:

1. Open the Settings page
2. Copy the API key from your `.env` file
3. Paste it into the "Gemini API Key" field
4. Save settings

Note: Chrome extensions cannot directly read local `.env` files for security reasons, so you'll need to manually copy the key.

## Usage

1. **Navigate to a LinkedIn job posting**
   - Go to any job listing on LinkedIn
   - The extension will automatically detect if an email is mentioned

2. **Open the extension**
   - Click the RoleRush icon in your Chrome toolbar

3. **Auto-detect or enter email**
   - Click "Auto-detect" to extract the recruiter's email from the page
   - Or manually enter the email address

4. **Fill in your details** (if not set in settings)
   - Enter your name and email

5. **Generate email**
   - Click "Generate Email"
   - Wait for the AI to create a professional application email

6. **Take action**
   - **Copy**: Copy the email to clipboard
   - **Open in Gmail**: Opens Gmail compose window with the email pre-filled
   - **Send Email**: Opens your default email client with the email ready to send

## File Structure

```
rolerush/
├── manifest.json          # Extension configuration
├── background.js          # Service worker for API calls
├── content.js             # Content script for LinkedIn pages
├── popup.html             # Extension popup UI
├── popup.js               # Popup functionality
├── popup.css              # Popup styles
├── options.html           # Settings page
├── options.js             # Settings functionality
├── options.css            # Settings styles
├── icons/                 # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # This file
```

## API Configuration

The extension uses Google's Gemini 1.5 Flash API. Make sure you have:
- A valid API key from Google AI Studio
- Sufficient API quota (free tier available)

**Note:** If you need to use a different Gemini model (e.g., Gemini 2.0 Flash), edit `background.js` and change the model name in the API endpoint URL.

## Privacy & Security

- All data is stored locally in Chrome's storage
- API calls are made directly from your browser to Google's API
- No data is sent to third-party servers
- Your resume is stored locally in Chrome's local storage

## Troubleshooting

**Extension not detecting emails:**
- Make sure you're on a LinkedIn job posting page
- Try clicking "Auto-detect" manually
- Some job postings may not have visible email addresses

**Email generation fails:**
- Check that your API key is correct in Settings
- Verify you have API quota remaining
- Check your internet connection

**Resume not attaching:**
- Currently, the extension generates email text that you can paste into Gmail
- Gmail's compose window will open with the email pre-filled
- You can manually attach your resume in Gmail

## Development

To modify the extension:

1. Make your changes to the files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the RoleRush extension card
4. Test your changes

## License

MIT License - feel free to use and modify as needed.

## Support

For issues or questions, please check:
- Chrome extension console for errors
- Network tab for API call issues
- Storage in Chrome DevTools to verify saved data

