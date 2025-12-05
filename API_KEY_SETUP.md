# 🔑 How to Set Up Your Gemini API Key

## Step-by-Step Guide

### Step 1: Get Your Gemini API Key

1. **Visit Google AI Studio**:
   - Go to: https://makersuite.google.com/app/apikey
   - Sign in with your Google account

2. **Create API Key**:
   - Click **"Create API Key"** button
   - Select **"Create API key in new project"** (or choose existing project)
   - **Copy the generated API key** (it looks like: `AIzaSy...`)

### Step 2: Open Extension Options

**Method 1: Right-Click Extension Icon** (Easiest)
1. Find the extension icon in your Chrome toolbar (top-right)
2. **Right-click** on the extension icon
3. Select **"Options"** from the menu

**Method 2: Via Extensions Page**
1. Go to `chrome://extensions/`
2. Find "Job Apply Extension" in the list
3. Click **"Options"** link (or click "Details" then "Extension options")

**Method 3: Direct URL** (If above don't work)
1. Type in address bar: `chrome-extension://YOUR_EXTENSION_ID/options.html`
2. Replace `YOUR_EXTENSION_ID` with your actual extension ID
3. To find your extension ID: Go to `chrome://extensions/` → Find your extension → Copy the ID

### Step 3: Enter and Save API Key

1. In the Options page, you'll see:
   - **"Gemini API Key"** input field
   - A link to get your API key

2. **Paste your API key**:
   - Click in the "Gemini API Key" field
   - Paste your copied API key (Ctrl+V or Cmd+V)
   - Make sure there are no extra spaces before or after

3. **Save**:
   - Click the **"Save Settings"** button at the bottom
   - You should see a green success message: "Settings saved successfully!"

### Step 4: Verify It Works

1. Go back to a LinkedIn job page
2. Click the extension icon
3. Try generating an email
4. If it works, you're all set! ✅

## 🎯 Visual Guide

```
1. Right-click extension icon
        ↓
2. Click "Options"
        ↓
3. Paste API key in field
        ↓
4. Click "Save Settings"
        ↓
5. See success message ✅
```

## 🐛 Troubleshooting

### "Options" Menu Not Appearing

**Problem**: Right-click doesn't show "Options"
**Solutions**:
- Try Method 2 or 3 above
- Make sure extension is enabled (check `chrome://extensions/`)
- Reload the extension (click refresh icon)

### API Key Not Saving

**Problem**: Settings don't save
**Solutions**:
- Make sure you clicked "Save Settings" button
- Check for error messages (red text)
- Try refreshing the options page
- Check browser console (F12) for errors

### Still Getting "Please set your Gemini API key" Error

**Problem**: Extension still says API key not set
**Solutions**:
1. **Verify it saved**:
   - Open Options page again
   - Check if API key field shows your key (it's hidden, but should be there)

2. **Check storage**:
   - Open Chrome DevTools (F12)
   - Go to Application tab → Storage → Chrome Sync Storage
   - Look for `apiKey` entry

3. **Try saving again**:
   - Re-enter the API key
   - Click "Save Settings"
   - Close and reopen the extension popup

4. **Reload extension**:
   - Go to `chrome://extensions/`
   - Click refresh icon (🔄) on your extension
   - Try again

### API Key Invalid Error

**Problem**: Extension says API key is invalid
**Solutions**:
- Verify API key is correct (no extra spaces)
- Make sure you copied the entire key
- Check if API key has expired (get a new one)
- Verify you have API quota remaining

## 📝 Quick Checklist

- [ ] Got API key from https://makersuite.google.com/app/apikey
- [ ] Opened Options page (right-click extension → Options)
- [ ] Pasted API key in the field
- [ ] Clicked "Save Settings"
- [ ] Saw success message
- [ ] Tested extension (generated email)

## 💡 Pro Tips

1. **Keep API key secure**: Don't share it or commit it to public repos
2. **Check quota**: Free tier has limits, check usage at Google AI Studio
3. **Test first**: Try generating an email to verify it works
4. **Save backup**: Keep a copy of your API key in a secure place

## 🔄 Alternative: Using .env File

If you have a `.env` file with your API key:

1. Open your `.env` file
2. Find the line: `GEMINI_API_KEY=your_key_here` or `API_KEY=your_key_here`
3. Copy the value after the `=` sign
4. Paste it in the Options page
5. Save

Or use the helper script:
```bash
node load-env.js
```
This will display your API key so you can copy it.

---

**Still having issues?** Make sure:
- Extension is loaded and enabled
- Options page opens correctly
- You're clicking "Save Settings" button
- No error messages appear

