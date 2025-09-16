# 🚀 AI Cover Letter Generator - Chrome Extension

**Generate hyper-personalized, consultant-level cover letters that bypass AI detection and land interviews.**

This Chrome extension creates sophisticated cover letters that sound like strategic business pitches, not typical job applications. Uses advanced AI prompting to research companies and craft insider-level observations that make you stand out.

## ✨ Key Features

- 🎯 **Hyper-Tailored Content**: Researches companies and crafts insider observations
- 🧠 **AI Detection Proof**: Avoids all telltale AI writing patterns
- ⚡ **Instant PDF Download**: One-click download straight to your Downloads folder
- 💾 **Smart Profile Management**: Autosave, import/export, comprehensive experience tracking
- 🔒 **100% Private**: All data stays on your device, secure API proxy
- 🎨 **Professional Formatting**: Clean, ATS-friendly business letter format

## 🎯 What Makes This Different

**Traditional cover letters sound like this:**
> "I am excited to apply for this position. I am passionate about your company and believe I would be a great fit..."

**Our AI-generated cover letters sound like this:**
> "Your recent Series C funding and expansion into enterprise automation signals a critical inflection point where technical debt could either accelerate or constrain growth. My experience architecting scalable systems at high-growth startups positions me to help you navigate this transition..."

## 🚀 Complete Setup Guide (GitHub → Chrome)

### Step 1: Download the Project

**Option A: Download ZIP (Recommended for beginners)**
1. Click the green **"Code"** button on this GitHub page
2. Select **"Download ZIP"**
3. Extract the ZIP file to your desired location (e.g., Desktop, Documents)
4. Remember where you extracted it!

**Option B: Clone with Git**
```bash
git clone https://github.com/yourusername/ai-cover-letter-generator.git
cd ai-cover-letter-generator
```

### Step 2: Get Your OpenAI API Key
1. Go to [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click **"Create new secret key"**
4. Copy the key (starts with `sk-proj-...` or `sk-...`)
5. **Keep this key secure** - you'll need it in Step 4

### Step 3: Run Setup Script

**Windows Users:**
1. Navigate to the extracted folder
2. **Double-click** `setup.bat`
3. Wait for dependencies to install
4. When prompted, the script will pause for API key setup

**Mac/Linux Users:**
1. Open **Terminal** in the project folder
2. Run: `./setup.sh`
3. Wait for dependencies to install
4. When prompted, the script will pause for API key setup

### Step 4: Add Your API Key
1. Navigate to the **`proxy`** folder inside the project
2. Open the **`.env`** file in any text editor (Notepad, TextEdit, VS Code, etc.)
3. Replace `your-openai-api-key-here` with your actual API key:
   ```
   OPENAI_API_KEY=sk-proj-your-actual-key-here
   ```
4. **Save** the file

### Step 5: Start the Proxy Server

**Windows Users:**
- **Double-click** `start-proxy.bat`
- Keep this window **open** while using the extension

**Mac/Linux Users:**
```bash
./start-proxy.sh
```
- Keep this terminal **open** while using the extension

### Step 6: Install Chrome Extension
1. Open **Google Chrome**
2. Go to `chrome://extensions/`
3. Enable **"Developer mode"** (toggle in top-right)
4. Click **"Load unpacked"**
5. Navigate to and select the **`extension`** folder (inside the project folder)
6. The extension icon should appear in your Chrome toolbar

### Step 7: Start Generating!
1. **Click the extension icon**
2. **Fill out your profile** (one-time setup)
3. Go to **Generate tab**
4. **Paste any job description**
5. Click **"Generate Cover Letter"**
6. **Download your professional PDF!**

## 📸 Visual Setup Guide

### Finding the Chrome Extensions Page
- Type `chrome://extensions/` in your address bar, OR
- Chrome menu (⋮) → More Tools → Extensions

### Developer Mode
- Look for the toggle in the **top-right corner**
- Make sure it's **ON** (blue/enabled)

### Load Unpacked Extension
- Click the **"Load unpacked"** button (appears after enabling Developer mode)
- Navigate to your downloaded project folder
- Select the **`extension`** folder (NOT the root folder)
- Click "Select" or "Open"

### Verify Installation
- You should see "Cover Letter Generator" in your extensions list
- The extension icon should appear in your Chrome toolbar
- If you don't see the icon, click the puzzle piece (🧩) and pin it

## 📋 Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Google Chrome** browser
- **OpenAI API access** (API key included for initial testing)

## 🎯 How to Use

### 1. Set Up Your Profile (One Time)
- **Personal Info**: Name, contact details, education with GPA and dates
- **Skills**: Technical and soft skills (press Enter to add each)
- **Work Experience**: Roles with descriptions and key achievements
- **Projects**: Personal/academic projects with technical details
- **Additional Experience**: Research, certifications, awards

### 2. Generate Cover Letters (Every Application)
- **Paste job description** in the Generate tab
- **Click "Generate Cover Letter"**
- **Review the preview** - should be highly tailored and sophisticated
- **Click "Download PDF"** - instantly saves to Downloads folder

### 3. The Magic Happens
The AI will:
- 🔍 **Research the company** from the job posting
- 🎯 **Identify specific challenges** they're facing
- 💡 **Position you as the solution** with confidence
- ✍️ **Write like a consultant** pitching to executives
- 🚫 **Avoid all AI detection patterns**

## 🏗️ Architecture

```
Chrome Extension ──→ Local Proxy ──→ OpenAI GPT-4-Turbo
     (UI)           (localhost:8787)     (Advanced Prompting)
```

- **Extension**: Handles UI and data storage
- **Local Proxy**: Secures API key and manages OpenAI calls  
- **Advanced Prompting**: Sophisticated instructions for consultant-level output

## 🛠️ Advanced Configuration

### Custom API Key
Replace the API key in `proxy/.env`:
```
OPENAI_API_KEY=your-key-here
```

### Modify Prompts
Edit the prompt in `proxy/server.js` around line 74 to customize the writing style.

### Extension Customization
Modify files in the `extension/` folder and reload the extension in Chrome.

## 📊 Data Schema

### Enhanced Profile Structure
```json
{
  "name": "string",
  "contact": "string",
  "education": {
    "university": "string",
    "degreeType": "string", 
    "major": "string",
    "start": "string",
    "end": "string",
    "gpa": "string"
  },
  "skills": ["string"],
  "experiences": [{
    "title": "string",
    "company": "string",
    "start": "string", 
    "end": "string",
    "location": "string",
    "description": "string",
    "bullets": ["string"]
  }],
  "projects": [{
    "name": "string",
    "description": "string",
    "bullets": ["string"]
  }],
  "extras": [{
    "title": "string",
    "organization": "string", 
    "start": "string",
    "end": "string",
    "description": "string"
  }]
}
```

## 🔧 Troubleshooting

### Common Setup Issues

**❌ "Node.js not found" or "npm not found"**
- Install Node.js from [nodejs.org](https://nodejs.org/)
- **Restart** your terminal/command prompt after installation
- Verify with: `node --version` and `npm --version`

**❌ Setup script won't run (Mac/Linux)**
- Make scripts executable: `chmod +x setup.sh start-proxy.sh`
- Or run with: `bash setup.sh` and `bash start-proxy.sh`

**❌ "Permission denied" errors**
- On Mac/Linux: Run `chmod +x *.sh` in the project folder
- On Windows: Right-click scripts → "Run as administrator"

### Common Usage Issues

**❌ "Failed to generate cover letter"**
- Check proxy is running (you should see "Server running on http://localhost:8787")
- Verify your API key is correct in `proxy/.env`
- Check your OpenAI account has credits available
- Try restarting the proxy server

**❌ Extension won't load in Chrome**
- Enable "Developer mode" in `chrome://extensions/`
- Make sure you selected the `extension` folder, not the root folder
- Check for red error messages in the extensions page
- Try reloading the extension after making changes

**❌ PDF downloads not working**
- Check Chrome's download settings
- Try a different browser if issues persist
- Ensure the extension has "downloads" permission

**❌ Generic/poor quality cover letters**
- Fill out your complete profile with detailed experiences
- Include specific achievements and metrics in your profile
- Try different job descriptions to test variety
- Check the proxy console for any error messages

**❌ API key issues**
- Get a new key from [OpenAI API Keys](https://platform.openai.com/api-keys)
- Make sure there are no extra spaces in the `.env` file
- The key should start with `sk-proj-` or `sk-`
- Restart the proxy after changing the API key

### Getting Help

1. Check browser console (F12) for errors
2. Check proxy server logs for API issues  
3. Use "Save Logs" button in the extension for debugging
4. Ensure your profile is complete and detailed

## 🚀 Deployment Ready

This project is packaged for easy deployment:

- ✅ **Cross-platform setup scripts** (Windows/Mac/Linux)
- ✅ **Automated dependency installation**
- ✅ **Pre-configured API key** for testing
- ✅ **Error handling and validation**
- ✅ **Professional documentation**

## 📄 License

This project is provided for educational and personal use. Comply with OpenAI's usage policies when using their API.

---

**🎯 Ready to generate cover letters that actually get you interviews? Let's go!**
