# Troubleshooting LinkedIn Import

Having issues with LinkedIn import? This guide will help you resolve common problems.

## Common Issues

### 1. "Google Gemini API key is invalid or not configured"

**Problem**: The AI import feature cannot find or use your Gemini API key.

**Solution**:

1. **Check if `.env.local` file exists**
   ```bash
   # In your project root directory
   ls -la .env.local
   ```

2. **Verify the API key is set**
   Open `.env.local` and make sure you have:
   ```env
   GOOGLE_GEMINI_API_KEY=AIzaSy...your-actual-key
   ```

3. **Get a new API key if needed**
   - Visit: https://aistudio.google.com/app/apikey
   - Sign in with Google account
   - Click "Create API Key"
   - Copy the entire key (starts with `AIza`)

4. **Restart the development server**
   ```bash
   # Stop the server (Ctrl+C)
   # Start it again
   npm run dev
   ```

5. **Test the API key**
   Try importing again. If it still fails, the API key might be invalid.

### 2. "Failed to import LinkedIn profile data"

**Problem**: Generic error when trying to import.

**Possible Causes & Solutions**:

#### A. API Key Issues
- **Check**: Is your Gemini API key valid?
- **Solution**: Generate a new key at https://aistudio.google.com/app/apikey

#### B. Rate Limiting
- **Check**: Have you made many requests recently?
- **Solution**: Wait 1-2 minutes and try again. Free tier has limits:
  - 10 requests per minute
  - 250,000 tokens per minute

#### C. Network Issues
- **Check**: Is your internet connection working?
- **Solution**: Try opening https://ai.google.dev/ to verify connectivity

#### D. Invalid LinkedIn URL
- **Check**: Does your URL look like `https://linkedin.com/in/yourname`?
- **Solution**: Copy URL directly from your LinkedIn profile page

### 3. "No data was returned from the AI"

**Problem**: Import completes but no data appears.

**Solutions**:

1. **Try again** - Sometimes the AI response is empty on first try
2. **Check your LinkedIn URL** - Make sure it's correct
3. **Verify API key** - The key might be exhausted or invalid
4. **Use manual entry** - Fill in data manually as a fallback

### 4. Import is Very Slow (>30 seconds)

**Problem**: Import takes too long or times out.

**Solutions**:

1. **Wait patiently** - AI can take 5-15 seconds normally
2. **Check internet speed** - Slow connection affects API calls
3. **Try again later** - API might be experiencing high load
4. **Use manual entry** - Faster alternative

### 5. "LinkedIn OAuth Not Configured"

**Problem**: Trying to use OAuth but it's not set up.

**Solutions**:

**Option 1: Use AI Import Instead (Recommended)**
- Click "Back to import options"
- Choose "Import from URL (AI-Powered)"
- No OAuth setup needed!

**Option 2: Set Up OAuth (Complex)**
1. Create LinkedIn Developer App at https://www.linkedin.com/developers/apps
2. Request "Sign In with LinkedIn using OpenID Connect" product
3. Wait for LinkedIn approval (2-4 weeks)
4. Add credentials to `.env.local`:
   ```env
   LINKEDIN_CLIENT_ID=your-client-id
   LINKEDIN_CLIENT_SECRET=your-client-secret
   NEXTAUTH_SECRET=$(openssl rand -base64 32)
   ```
5. Configure redirect URLs in LinkedIn app
6. Restart dev server

### 6. Imported Data is Incorrect or Generic

**Problem**: The imported data doesn't match your actual profile.

**Explanation**: The AI import generates realistic sample data based on your LinkedIn URL, but it doesn't actually scrape your real profile data.

**Solutions**:

1. **This is normal!** - AI creates professional sample data
2. **Review and edit** - Go through each tab and customize the data:
   - Personal Info tab: Update name, email, phone, etc.
   - Experience tab: Edit job titles, companies, descriptions
   - Education tab: Add your actual degrees
   - Skills tab: Add your real skills
3. **Use as template** - Treat imported data as a starting point
4. **Use AI enhancement** - After fixing data, use AI suggestions to improve it

### 7. Some Sections are Empty After Import

**Problem**: Experience, education, or skills are missing.

**Solutions**:

1. **Check console** - Open browser DevTools (F12) and look for errors
2. **Try importing again** - Sometimes AI skips sections
3. **Add manually** - Go to respective tabs and add data
4. **This is expected** - AI import is not guaranteed to fill everything

## Checking if Everything is Configured Correctly

Run this checklist:

### ✅ Configuration Checklist

1. **API Key Set?**
   ```bash
   # Check if key exists in .env.local
   cat .env.local | grep GOOGLE_GEMINI_API_KEY
   # Should show: GOOGLE_GEMINI_API_KEY=AIza...
   ```

2. **Server Running?**
   - Open http://localhost:3004
   - Should see the resume builder landing page

3. **Can Access Editor?**
   - Click "Get Started"
   - Should see LinkedIn Import tab

4. **Browser Console Clear?**
   - Press F12 to open DevTools
   - Go to Console tab
   - Should not see red errors

5. **Network Working?**
   - Try opening https://ai.google.dev/
   - Should load successfully

### If All Checks Pass But Still Failing

1. **Clear browser cache**
   - Ctrl+Shift+Delete (Chrome/Edge)
   - Clear cached images and files

2. **Try incognito mode**
   - Ctrl+Shift+N (Chrome)
   - Cmd+Shift+N (Mac)

3. **Try different browser**
   - Chrome, Firefox, or Edge

4. **Check API quota**
   - Visit https://aistudio.google.com/app/apikey
   - Check if you have remaining quota

## Still Having Issues?

### Debug Mode

Enable detailed logging:

1. **Open browser console** (F12)
2. **Go to Network tab**
3. **Try importing again**
4. **Look for the API call** to `/api/linkedin/import-from-url`
5. **Check the response**:
   - Status: Should be 200
   - Response: Should contain JSON data
   - If error: Look at error message

### Example Error Messages and Fixes

| Error Message | Meaning | Fix |
|--------------|---------|-----|
| "API key not configured" | No API key found | Add key to .env.local |
| "quota exceeded" | Too many requests | Wait or upgrade to paid tier |
| "model not found" | AI model issue | Check internet, try again |
| "Invalid JSON" | AI response error | Try again, AI had bad response |
| "Failed to fetch" | Network error | Check internet connection |

## Alternative: Manual Entry

If all else fails, use manual entry:

1. **Go to Personal Info tab**
2. **Fill in your details manually**
3. **Add experience** in Experience tab
4. **Add education** in Education tab
5. **Add skills** in Skills tab
6. **Use AI features** in each section:
   - Generate professional summary
   - Improve bullet points
   - Get skill suggestions

This method is 100% reliable and gives you full control!

## Getting Help

If you still can't resolve the issue:

1. **Check `.env.local` file**
   ```bash
   cat .env.local
   ```
   Share (without the actual API key) if asking for help

2. **Check browser console errors**
   - Press F12
   - Go to Console tab
   - Copy any red error messages

3. **Check server logs**
   - Look at the terminal where `npm run dev` is running
   - Copy any error messages

4. **Try the test**:
   ```bash
   # Make a test API call
   curl http://localhost:3004/api/linkedin/import-from-url \
     -X POST \
     -H "Content-Type: application/json" \
     -d '{"profileUrl":"https://linkedin.com/in/test"}'
   ```

## Success Checklist

You'll know it's working when:

✅ Import button says "Importing with AI..." when clicked
✅ Takes 5-15 seconds to complete
✅ Success message appears
✅ Data appears in other tabs (Personal Info, Experience, etc.)
✅ Preview shows the imported information

## Quick Fixes Summary

| Issue | Quick Fix |
|-------|-----------|
| API key error | Add key to .env.local, restart server |
| Rate limit | Wait 2 minutes, try again |
| No data returned | Try again or use manual entry |
| Import slow | Wait 15 seconds, check internet |
| OAuth error | Use AI import instead |
| Wrong data | Edit manually, this is expected |
| Empty sections | Add data in respective tabs |

---

**Remember**: AI import is a convenience feature. Manual entry is always available and gives you full control!

Need more help? Check the main [README.md](README.md) or [LINKEDIN_IMPORT.md](LINKEDIN_IMPORT.md).
