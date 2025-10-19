# Resume Builder - AI-Powered Professional Resume Creator

A modern, free, and AI-powered resume builder built with Next.js 15, TypeScript, TailwindCSS, and Google Gemini AI. Create professional, ATS-optimized resumes with intelligent suggestions and career insights.

## Features

- **🔗 LinkedIn Import**: Import your professional data from LinkedIn using AI (recommended) or OAuth
- **100% Free**: No subscriptions, no hidden costs, completely free forever
- **AI-Powered Suggestions**: Get intelligent recommendations to improve your resume using Google Gemini AI (free tier)
- **Multiple Resume Versions**: Create and manage multiple tailored resumes for different job applications
- **Real-Time Preview**: See your resume take shape as you fill in the information
- **ATS-Optimized**: Templates designed to pass Applicant Tracking Systems
- **Career Insights**: Get personalized career advice and skill recommendations
- **PDF Export**: Export your resume to PDF (using browser's print-to-PDF feature)
- **Modern UI**: Beautiful, responsive interface built with TailwindCSS
- **Client-Side Storage**: Your data stays on your device (localStorage)

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **AI**: Google Gemini 2.0 Flash (Free Tier)
- **State Management**: Zustand
- **Validation**: Zod
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Google Gemini API key (free, no credit card required)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd resume-builder-linked-in
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

4. **Get your free Google Gemini API key**

   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the API key

5. **Add your API key to `.env.local`**
   ```
   GOOGLE_GEMINI_API_KEY=your-api-key-here
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Creating Your First Resume

#### Option 1: Import from LinkedIn (Fastest)

1. **Start on the Home Page**: Click "Get Started" or "Create Your Resume Now"
2. **Go to LinkedIn Import Tab**: It opens by default
3. **Choose Import Method**:
   - **AI URL Import (Recommended)**: Paste your LinkedIn profile URL and let AI generate your resume data
   - **OAuth Import**: Connect with LinkedIn account (requires API setup)
   - **Manual Entry**: Skip import and fill in manually
4. **Review and Customize**: Edit the imported data to match your actual profile

📖 **Detailed Guide**: See [LINKEDIN_IMPORT.md](LINKEDIN_IMPORT.md) for complete instructions

#### Option 2: Manual Entry

1. **Start on the Home Page**: Click "Get Started" or "Create Your Resume Now"
2. **Skip LinkedIn Import**: Go to "Personal Information" tab
3. **Fill in Personal Information**: Add your contact details and professional summary
4. **Add Experience**: Include your work history with achievements
5. **Add Education**: List your degrees and certifications
6. **Add Skills**: Categorize your technical and soft skills
7. **Add Projects** (Optional): Showcase your personal or professional projects
8. **Add Certifications** (Optional): Include any professional certifications

### Using AI Features

#### Generate Professional Summary
- Navigate to "Personal Info" tab
- Fill in your experience first
- Click "Generate with AI" next to Professional Summary
- The AI will create a compelling summary based on your experience

#### Improve Bullet Points
- In the Experience section, click the ✨ button next to any description field
- The AI will enhance your bullet point with action verbs and quantifiable results

#### Get Resume Suggestions
- Go to "AI Suggestions" tab
- Click "Analyze My Resume"
- Review AI-generated suggestions to improve your resume

#### Get Career Insights
- Go to "AI Suggestions" tab
- Optionally enter a target role
- Click "Get Insights"
- View your match score, missing skills, and recommendations

#### Get Skill Suggestions
- Go to "Skills" tab
- Click "Get Suggestions"
- Review AI-recommended skills relevant to your experience
- Click "+ skill" to add suggested skills quickly

### Managing Multiple Resumes

1. **Dashboard**: Click "Dashboard" in the navigation
2. **View All Resumes**: See all your saved resumes with stats
3. **Create New**: Click "Create New Resume" to start a new version
4. **Edit**: Click "Edit" on any resume to modify it
5. **Delete**: Click "Delete" to remove a resume (cannot be undone)

### Exporting Your Resume

#### Method 1: Export PDF Button (Browser Print)
- Click "Export PDF" in the preview panel
- Use your browser's print-to-PDF feature
- Save the PDF to your computer

#### Method 2: Browser Print
- Press `Ctrl+P` (Windows/Linux) or `Cmd+P` (Mac)
- Select "Save as PDF" as the printer
- Adjust margins and settings as needed
- Save your resume

## API Endpoints

### AI Endpoints

- `POST /api/ai/suggestions` - Generate resume improvement suggestions
- `POST /api/ai/career-insights` - Get career insights and match score
- `POST /api/ai/improve-bullet` - Improve a single bullet point
- `POST /api/ai/generate-summary` - Generate professional summary
- `POST /api/ai/suggest-skills` - Get skill recommendations

### LinkedIn Import Endpoints

- `POST /api/linkedin/import-profile` - Import via LinkedIn OAuth (requires API approval)
- `POST /api/linkedin/import-from-url` - Import via AI from LinkedIn URL (recommended)

### Export Endpoints

- `POST /api/export/pdf` - PDF export (currently uses browser print)

## Google Gemini API Free Tier Limits

The free tier includes:

- **Gemini 2.0 Flash**: 10 requests per minute, 250,000 tokens per minute
- **No credit card required**
- **Perfect for personal use**

These limits are more than sufficient for building resumes. Each AI feature uses approximately 1-3 requests.

## Project Structure

```
resume-builder-linked-in/
├── app/
│   ├── api/              # API routes
│   ├── dashboard/        # Dashboard page
│   ├── editor/           # Resume editor
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/
│   └── editor/           # Editor components
│       ├── PersonalInfoForm.tsx
│       ├── ExperienceForm.tsx
│       ├── EducationForm.tsx
│       ├── SkillsForm.tsx
│       ├── ProjectsForm.tsx
│       ├── CertificationsForm.tsx
│       ├── AISuggestions.tsx
│       └── ResumePreview.tsx
├── lib/
│   ├── ai/
│   │   └── gemini.ts     # AI integration
│   ├── store/
│   │   └── resume-store.ts # State management
│   └── types/
│       └── resume.ts     # TypeScript types
├── .env.local            # Environment variables (create this)
├── .env.example          # Example environment file
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # TailwindCSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Features in Detail

### Personal Information
- Full name, email, phone, location
- LinkedIn profile and website links
- AI-generated professional summary

### Work Experience
- Company, position, location, dates
- Multiple description bullet points
- AI-powered bullet point improvement
- Current position toggle

### Education
- Institution, degree, field of study
- GPA (optional)
- Additional description
- Date range

### Skills
- Categorized by type (technical, soft, language, other)
- Proficiency levels
- AI skill suggestions based on experience

### Projects
- Project name and description
- Technologies used
- Project URL
- Date range

### Certifications
- Certification name and issuer
- Issue date
- Credential URL

### AI Features
- Resume analysis with actionable suggestions
- Career insights with match scoring
- Missing skills identification
- Industry trends
- Bullet point enhancement
- Professional summary generation

## Data Storage

Currently, all resume data is stored locally in your browser's localStorage. This means:

- ✅ Your data never leaves your device
- ✅ Complete privacy
- ✅ No backend database needed
- ⚠️ Data is tied to your browser (clearing browser data will delete resumes)
- ⚠️ No sync across devices

### Future Enhancement
For production use, consider adding:
- Database storage (Vercel Postgres, Supabase, etc.)
- User authentication
- Cloud sync across devices

## Deployment

### Deploy to Vercel (Recommended - Free)

1. **Push your code to GitHub**
2. **Visit [Vercel](https://vercel.com)**
3. **Import your repository**
4. **Add environment variables** in Vercel dashboard:
   - `GOOGLE_GEMINI_API_KEY`
5. **Deploy**

The free tier includes:
- Unlimited deployments
- Automatic HTTPS
- Global CDN
- 100 GB bandwidth

## Troubleshooting

### AI Features Not Working

**Problem**: AI suggestions return errors

**Solutions**:
1. Check that `GOOGLE_GEMINI_API_KEY` is set in `.env.local`
2. Verify your API key is valid at [Google AI Studio](https://aistudio.google.com/app/apikey)
3. Check browser console for specific error messages
4. Ensure you haven't exceeded free tier rate limits (10 requests/min)

### Resume Not Saving

**Problem**: Resume data disappears after closing browser

**Solutions**:
1. Make sure you click "Save Resume" button
2. Check browser localStorage isn't disabled
3. Don't use private/incognito mode (data won't persist)

### Styling Issues

**Problem**: Styles not loading correctly

**Solutions**:
1. Clear browser cache
2. Run `npm run build` to rebuild
3. Check browser console for errors

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- AI powered by [Google Gemini](https://ai.google.dev/)
- UI components styled with [TailwindCSS](https://tailwindcss.com/)

## Support

If you encounter any issues or have questions:
1. Check this README first
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Check [Google Gemini API docs](https://ai.google.dev/docs)
4. Open an issue on GitHub

---

Built with ❤️ using 100% free tools and services.
