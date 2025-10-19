# LinkedIn API Setup Guide

## Steps to Get LinkedIn API Access

### 1. Create LinkedIn Developer App
1. Go to [LinkedIn Developers](https://www.linkedin.com/developers/apps)
2. Click "Create App"
3. Fill in:
   - App name: "Resume Builder"
   - LinkedIn Page: Your company page (or create one)
   - Privacy policy URL: Your website
   - App logo: Upload any logo

### 2. Configure OAuth Settings
1. In your app dashboard, go to "Auth" tab
2. Add redirect URLs:
   - `http://localhost:3000/api/auth/callback/linkedin`
   - `https://yourdomain.com/api/auth/callback/linkedin`

### 3. Request API Products
1. Go to "Products" tab
2. Request these products:
   - **Sign In with LinkedIn using OpenID Connect** (usually approved)
   - **Profile API** (requires verification)
   - **Marketing Developer Platform** (for full profile access)

### 4. Get Your Credentials
1. Go to "Auth" tab
2. Copy your:
   - Client ID
   - Client Secret

### 5. Update Environment Variables
Add to your `.env.local`:
```
LINKEDIN_CLIENT_ID=your_actual_client_id
LINKEDIN_CLIENT_SECRET=your_actual_client_secret
```

## Important Notes

⚠️ **LinkedIn API Restrictions:**
- Basic access only gives name, email, profile picture
- Full profile data (experience, education, skills) requires **Partner Program** approval
- Partner Program is very selective and typically only for enterprise customers
- Most developers only get basic profile access

✅ **What You Can Get:**
- Name
- Email
- Profile picture
- Basic profile info

❌ **What Requires Partner Access:**
- Work experience
- Education history
- Skills
- Connections
- Full profile data

## Alternative Solutions

Since full LinkedIn API access is restricted:

1. **Use the template generator** (current implementation)
2. **Manual entry** (most reliable)
3. **Import from resume files** (PDF/Word parsing)
4. **Copy-paste from LinkedIn** (user copies their own data)

## Testing

Once configured, users can:
1. Click "Connect with LinkedIn" 
2. Sign in with LinkedIn
3. Get basic profile info (name, email)
4. Manually add experience/education