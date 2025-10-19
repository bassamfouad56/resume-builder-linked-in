# Quick Setup Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Get Your Free Google Gemini API Key

1. Visit https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key (starts with "AIza...")

## 3. Configure Environment

Open `.env.local` and add your API key:

```env
GOOGLE_GEMINI_API_KEY=AIzaSy...your-key-here
```

## 4. Run the Development Server

```bash
npm run dev
```

## 5. Open in Browser

Navigate to: http://localhost:3000

## 6. Start Building Your Resume!

### Option 1: Import from LinkedIn (Fastest! ⚡)

1. Click "Get Started" on the home page
2. You'll see the "LinkedIn Import" tab (already selected)
3. Choose "Import from URL (AI-Powered)"
4. Paste your LinkedIn profile URL (e.g., https://linkedin.com/in/yourname)
5. Click "Import Profile Data"
6. Wait 5-10 seconds for AI to generate your resume
7. Review and customize the imported data
8. Preview your resume in real-time
9. Export to PDF using Ctrl+P (Cmd+P on Mac)

📖 **Detailed Guide**: See [LINKEDIN_IMPORT.md](LINKEDIN_IMPORT.md) for complete instructions

### Option 2: Manual Entry

1. Click "Get Started" on the home page
2. Skip the LinkedIn Import tab or click "Personal Info" tab
3. Fill in your personal information
4. Add your work experience
5. Add education, skills, projects, and certifications
6. Use the AI features to improve your resume:
   - Generate professional summary
   - Improve bullet points
   - Get skill suggestions
   - Analyze your resume
   - Get career insights
7. Preview your resume in real-time
8. Export to PDF using Ctrl+P (Cmd+P on Mac)

## Features Available

### ✅ LinkedIn Import (NEW!)
- **AI-Powered Import**: Paste LinkedIn URL → Get complete resume in seconds
- **OAuth Import**: Connect LinkedIn account (requires API setup)
- **Fast & Easy**: Save 20-30 minutes on resume creation
- **Smart Generation**: AI creates professional content based on your profile
- See [LINKEDIN_IMPORT.md](LINKEDIN_IMPORT.md) for complete guide

### ✅ 100% Free Forever
- No subscriptions
- No credit card required
- No hidden costs

### ✅ AI-Powered
- Professional summary generation
- Bullet point enhancement
- Skill recommendations
- Resume analysis
- Career insights
- Match scoring

### ✅ Multiple Resume Management
- Create multiple versions
- Edit and update anytime
- Delete old versions
- Track last updated date

### ✅ Professional Templates
- ATS-optimized layouts
- Clean, modern design
- Print-ready formatting

## Troubleshooting

### AI Features Not Working?

Make sure:
1. You added your Gemini API key to `.env.local`
2. The file is in the root directory (same folder as package.json)
3. You restarted the dev server after adding the key

### Resume Not Saving?

1. Click the "Save Resume" button in the editor
2. Data is stored in browser localStorage
3. Don't use private/incognito mode

## Need Help?

Check the main [README.md](README.md) for detailed documentation.

---

Happy resume building! 🚀
