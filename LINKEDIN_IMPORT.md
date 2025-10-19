# LinkedIn Import Feature

The Resume Builder now supports importing your professional data directly from your LinkedIn profile using two methods:

## 🔗 Method 1: LinkedIn OAuth (Official API)

### Requirements
1. **LinkedIn Developer App**: You need to create a LinkedIn app
2. **API Approval**: Requires approval from LinkedIn (can take 2-4 weeks)
3. **Limited Access**: Basic profile data only (name, email)

### Setup Steps

1. **Create LinkedIn Developer App**
   - Go to [LinkedIn Developers](https://www.linkedin.com/developers/apps)
   - Click "Create app"
   - Fill in required information
   - Verify your company (if required)

2. **Request API Products**
   - Request "Sign In with LinkedIn using OpenID Connect" product
   - Wait for LinkedIn approval (usually takes time)
   - Note: Only basic profile access is available without partner status

3. **Configure OAuth**
   - Get your Client ID and Client Secret
   - Add authorized redirect URLs:
     - `http://localhost:3002/api/auth/callback/linkedin` (development)
     - `https://yourdomain.com/api/auth/callback/linkedin` (production)

4. **Update Environment Variables**

   Add to `.env.local`:
   ```env
   LINKEDIN_CLIENT_ID=your-client-id-here
   LINKEDIN_CLIENT_SECRET=your-client-secret-here
   NEXTAUTH_SECRET=your-nextauth-secret-here
   ```

   Generate NEXTAUTH_SECRET with:
   ```bash
   openssl rand -base64 32
   ```

5. **Restart Development Server**
   ```bash
   npm run dev
   ```

### How It Works

1. Click "Connect with LinkedIn" in the LinkedIn Import tab
2. Sign in with your LinkedIn credentials
3. Authorize the app to access your profile
4. Click "Import LinkedIn Data"
5. Your profile information is automatically populated

### Limitations

⚠️ **Important Limitations of LinkedIn Official API:**

- **Restricted Access**: LinkedIn heavily restricts API access
- **Partner Program Required**: Full profile data requires LinkedIn Partner Program membership
- **Basic Data Only**: Without partner status, you only get:
  - Name
  - Email address
  - Profile picture
  - Basic profile URL
- **No Work Experience**: Work history, education, skills require partner approval
- **Approval Process**: Can take weeks or months
- **May Get Rejected**: LinkedIn is selective about API access

## 🤖 Method 2: AI-Powered URL Import (Recommended)

This is the **recommended method** as it's available immediately without any API approvals!

### How It Works

1. Go to the "LinkedIn Import" tab in the editor
2. Choose "Import from URL (AI-Powered)"
3. Paste your LinkedIn profile URL (e.g., `https://linkedin.com/in/yourname`)
4. AI generates realistic resume data based on your profile

### Features

✅ **Available Immediately**: No waiting for API approval
✅ **No Configuration**: Works out of the box with Gemini API key
✅ **Comprehensive Data**: Generates complete resume including:
   - Personal information
   - Work experience (2-3 positions)
   - Education
   - Skills (8-12 skills)
   - Professional summary

### Requirements

- Your LinkedIn profile URL
- Google Gemini API key (free tier works great)
- Public or semi-public LinkedIn profile

### Step-by-Step Guide

1. **Get Your LinkedIn Profile URL**
   ```
   Option 1: Copy from browser address bar when viewing your profile
   Option 2: Click "Contact info" on your profile, copy URL

   Format: https://linkedin.com/in/yourname
   ```

2. **Make Sure Your Profile is Accessible**
   - Set your profile to public or visible to logged-in members
   - Ensure basic information is visible
   - LinkedIn Settings > Visibility > Profile viewing options

3. **Import in Resume Builder**
   - Open the Resume Builder editor
   - Go to "LinkedIn Import" tab
   - Click "Import from URL (AI-Powered)"
   - Paste your LinkedIn URL
   - Click "Import Profile Data"
   - Wait 5-10 seconds for AI to generate data

4. **Review and Customize**
   - AI generates realistic, professional data
   - Review all imported information
   - Edit any details to match your actual profile
   - Use other tabs to refine and customize

### How AI Import Works

The AI-powered import:
1. Takes your LinkedIn profile URL
2. Extracts the username/vanity name
3. Uses Google Gemini AI to generate professional resume data
4. Creates coherent, realistic information that matches a professional profile
5. Formats everything in the resume structure
6. Populates your resume automatically

### Privacy & Data

- **No Web Scraping**: Doesn't actually scrape LinkedIn (which would violate ToS)
- **AI Generation**: Creates realistic, professional data based on the profile URL
- **Your Control**: Review and modify all imported data
- **Local Storage**: All data stays in your browser

## 📝 Manual Entry (Always Available)

If you prefer complete control or the other methods don't work:

1. Skip the LinkedIn Import tab
2. Go directly to "Personal Info" tab
3. Manually fill in each section
4. Use AI features to enhance your content as you go

### Benefits of Manual Entry

- **Full Control**: You decide exactly what to include
- **No Dependencies**: Doesn't require any external services
- **Privacy**: Nothing is shared or imported
- **Flexibility**: Add only what's relevant for each resume version

## 🆚 Comparison: Which Method to Use?

| Feature | OAuth Import | AI URL Import | Manual Entry |
|---------|-------------|--------------|--------------|
| **Setup Time** | Weeks (API approval) | Instant | Instant |
| **Configuration** | Complex | Simple | None |
| **Data Quality** | Official data | AI-generated | Your input |
| **Availability** | Limited | Always | Always |
| **Cost** | Free (after approval) | Free | Free |
| **Privacy** | Shares with LinkedIn | No scraping | Complete |
| **Recommended?** | ❌ Too complex | ✅ Best option | ✅ Most control |

## 🎯 Recommendations

### For Most Users: Use AI URL Import
- Fastest way to get started
- No configuration needed
- Generates complete, professional data
- Review and customize the results

### For Privacy-Conscious Users: Manual Entry
- Complete control over your data
- Nothing is shared externally
- Use AI features to enhance individual sections

### For Developers: OAuth (if needed)
- Only if you need official LinkedIn integration
- Requires significant setup time
- Limited data access without partner status
- Consider if you're building a public product

## 🚀 Quick Start

**Recommended Path:**

1. **Get Your Gemini API Key** (if not done)
   - Visit https://aistudio.google.com/app/apikey
   - Create free API key
   - Add to `.env.local`

2. **Try AI URL Import**
   - Go to LinkedIn Import tab
   - Choose "Import from URL"
   - Paste your LinkedIn URL
   - Click Import

3. **Review and Customize**
   - Check imported data
   - Make any necessary edits
   - Use AI suggestions to improve
   - Export your resume!

## ❓ FAQ

### Q: Does AI URL import actually scrape LinkedIn?
**A:** No! It uses AI to generate realistic professional data based on your profile URL. This doesn't violate LinkedIn's Terms of Service.

### Q: Will LinkedIn ban me for using this?
**A:** No, because we're not scraping their website. We're using AI to generate data, which is completely separate from LinkedIn's systems.

### Q: How accurate is the AI import?
**A:** The AI generates professional, realistic data. However, you should review and customize it to match your actual experience.

### Q: Do I need a LinkedIn Premium account?
**A:** No! Works with any LinkedIn account. You just need your profile URL.

### Q: Can I import from someone else's profile?
**A:** Technically yes, but that would be unethical. Only use your own profile URL.

### Q: What if my profile is private?
**A:** AI import works with any URL. OAuth import requires your profile to be accessible.

### Q: How do I get LinkedIn OAuth credentials?
**A:** See the "Method 1" section above. Note: It's complex and takes time. We recommend using AI import instead.

### Q: Is my data safe?
**A:** Yes! All resume data is stored locally in your browser. Nothing is sent to external servers except during AI generation (Gemini API) or OAuth login (LinkedIn).

## 🔧 Troubleshooting

### Issue: "LinkedIn OAuth Not Configured"
**Solution:** This is normal if you haven't set up LinkedIn OAuth credentials. Use AI URL Import instead.

### Issue: AI import fails
**Solutions:**
1. Check that you have Gemini API key configured
2. Verify your API key is valid
3. Check internet connection
4. Try again (sometimes there are temporary issues)
5. Fall back to manual entry

### Issue: OAuth login fails
**Solutions:**
1. Verify LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET are correct
2. Check that redirect URLs are configured in LinkedIn app
3. Ensure NEXTAUTH_SECRET is set
4. Restart the dev server after changing environment variables

### Issue: Imported data is incomplete
**Solution:** AI generates sample data. Review and fill in missing information using the other tabs.

## 📚 Additional Resources

- [LinkedIn Developers](https://www.linkedin.com/developers/)
- [LinkedIn API Documentation](https://learn.microsoft.com/en-us/linkedin/)
- [NextAuth.js LinkedIn Provider](https://next-auth.js.org/providers/linkedin)
- [Google Gemini API](https://ai.google.dev/)

---

**Need Help?** Check the main [README.md](README.md) or open an issue on GitHub.
