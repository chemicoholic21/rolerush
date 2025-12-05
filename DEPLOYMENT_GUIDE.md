# 🚀 How to Deploy and Test Your Chrome Extension

## Step-by-Step Instructions

### Step 1: Prepare Your Extension Files

Make sure you have all the required files in your `rolerush` folder:
- ✅ manifest.json
- ✅ popup.html
- ✅ popup.js
- ✅ contentScript.js
- ✅ background.js
- ✅ style.css
- ✅ utils/geminiClient.js
- ✅ icons/ (with icon16.png, icon48.png, icon128.png)

### Step 2: Open Chrome Extensions Page

1. **Open Google Chrome browser**
2. **Navigate to the Extensions page** using one of these methods:
   - Type in address bar: `chrome://extensions/`
   - Or: Click the three dots menu (⋮) → **Extensions** → **Manage extensions**
   - Or: Press `Ctrl+Shift+E` (Windows) or `Cmd+Shift+E` (Mac)

### Step 3: Enable Developer Mode

1. Look for the **"Developer mode"** toggle in the **top-right corner**
2. **Turn it ON** (toggle should be blue/enabled)
3. You'll see new buttons appear: "Load unpacked", "Pack extension", etc.

### Step 4: Load Your Extension

1. Click the **"Load unpacked"** button
2. A file browser window will open
3. **Navigate to your extension folder**: `C:\Users\taniy\Desktop\rolerush`
4. **Select the folder** (click on it once, then click "Select Folder" or "Open")
5. Your extension should now appear in the extensions list!

### Step 5: Pin the Extension (Optional but Recommended)

1. Look for the **puzzle piece icon** (🧩) in Chrome's toolbar (top-right)
2. Click it to see your extensions
3. Find **"Job Apply Extension"** in the list
4. Click the **pin icon** (📌) next to it
5. The extension icon will now appear in your toolbar for easy access

### Step 6: Set Up Your API Key

1. **Right-click** the extension icon in your toolbar
2. Select **"Options"** from the menu
3. In the settings page:
   - Enter your **Gemini API Key** (get it from https://makersuite.google.com/app/apikey)
   - Click **"Save Settings"**
4. You should see a success message

### Step 7: Test the Extension!

#### Test on a LinkedIn Job Page:

1. **Go to LinkedIn Jobs**:
   - Visit: https://www.linkedin.com/jobs/
   - Or search for any job on LinkedIn

2. **Open a Job Posting**:
   - Click on any job listing
   - Make sure the URL looks like: `https://www.linkedin.com/jobs/view/...`

3. **Open the Extension**:
   - Click the extension icon in your Chrome toolbar
   - The popup should open with the cartoonish UI!

4. **Auto-Fill Test**:
   - The extension should automatically detect:
     - Job title (if available)
     - Company name (if available)
     - Recruiter email (if mentioned on the page)

5. **Generate Email**:
   - Fill in any missing fields (recruiter email is required)
   - Click **"Generate Email"** button
   - Wait 2-5 seconds for the AI to generate the email
   - The email should appear in the textarea

6. **Test Actions**:
   - **Copy Email**: Click "Copy Email" → Check clipboard
   - **Open Gmail**: Click "Open Gmail" → Gmail should open with email pre-filled

## 🐛 Troubleshooting

### Extension Not Appearing After Loading

**Problem**: Extension doesn't show up in the list
**Solution**:
- Check that you selected the **folder** (not a file inside it)
- Make sure `manifest.json` is in the root of the folder
- Check for errors in the Extensions page (red error messages)

### Extension Shows Errors

**Problem**: Red error badge or error message
**Solution**:
1. Click on the extension card
2. Look for error messages
3. Common issues:
   - Missing files (check all files are present)
   - Invalid JSON in manifest.json
   - Missing icons (extension will work but show warnings)

### Content Script Not Working

**Problem**: Extension doesn't detect job details on LinkedIn
**Solution**:
1. Make sure you're on a LinkedIn job page: `https://www.linkedin.com/jobs/*`
2. **Refresh the page** after installing the extension
3. Open Chrome DevTools (F12) → Console tab → Check for errors
4. Try clicking the extension icon again

### API Key Not Working

**Problem**: Email generation fails
**Solution**:
1. Verify API key is correct (no extra spaces)
2. Check you have API quota remaining
3. Test API key at: https://makersuite.google.com/app/apikey
4. Check browser console (F12) for error messages

### Extension Icon Missing

**Problem**: Extension shows default icon or no icon
**Solution**:
1. Make sure `icons/` folder exists with:
   - icon16.png
   - icon48.png
   - icon128.png
2. If icons are missing, the extension will still work but show a default icon

## 🔄 Reloading After Changes

If you make changes to the code:

1. Go to `chrome://extensions/`
2. Find your extension
3. Click the **refresh/reload icon** (🔄) on the extension card
4. Test again!

## 📝 Quick Test Checklist

- [ ] Extension loads without errors
- [ ] Extension icon appears in toolbar
- [ ] Popup opens when clicking icon
- [ ] Settings page opens (right-click → Options)
- [ ] API key can be saved
- [ ] Extension detects LinkedIn job pages
- [ ] Auto-fills job details (if available)
- [ ] Email generation works
- [ ] Copy button works
- [ ] Gmail opens with pre-filled email

## 🎯 Testing Without LinkedIn (Mock Test)

You can test the extension without a LinkedIn page:

1. Open the extension popup
2. Manually enter:
   - Recruiter Email: `test@example.com`
   - Job Title: `Software Engineer`
   - Company Name: `Tech Corp`
3. Click "Generate Email"
4. Should generate an email using your API key

## 💡 Pro Tips

1. **Keep Developer Mode ON** while developing
2. **Check Console** (F12) for debugging info
3. **Reload extension** after code changes
4. **Test on real LinkedIn pages** for best results
5. **Check Network tab** (F12) to see API calls

## 🆘 Still Having Issues?

1. **Check Chrome Console**:
   - Right-click extension icon → "Inspect popup"
   - Or: F12 → Console tab

2. **Check Extension Errors**:
   - Go to `chrome://extensions/`
   - Click "Errors" button if shown

3. **Verify File Structure**:
   - All files should be in the correct locations
   - No typos in file names

4. **Test API Key**:
   - Make sure it's valid and has quota
   - Try generating a new key if needed

---

**You're all set!** 🎉 Your extension should now be working in Chrome!

