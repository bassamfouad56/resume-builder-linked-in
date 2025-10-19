import { GoogleGenerativeAI } from '@google/generative-ai'
import { Resume, AIsuggestion, CareerInsight } from '@/lib/types/resume'

// Initialize Gemini with free tier
const getGeminiClient = () => {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_GEMINI_API_KEY

  if (!apiKey) {
    throw new Error('Google Gemini API key is not configured. Please add GOOGLE_GEMINI_API_KEY to your .env.local file.')
  }

  return new GoogleGenerativeAI(apiKey)
}

// Use stable model name
const MODEL_NAME = 'gemini-1.5-flash'

export async function generateResumeSuggestions(resume: Resume): Promise<AIsuggestion[]> {
  try {
    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: MODEL_NAME })

    const prompt = `You are an expert resume consultant and career advisor. Analyze the following resume and provide specific, actionable suggestions to improve it.

Resume Data:
${JSON.stringify(resume, null, 2)}

Please provide 5-10 specific suggestions in the following JSON format:
{
  "suggestions": [
    {
      "type": "improvement" | "addition" | "removal" | "formatting",
      "section": "personalInfo" | "experience" | "education" | "skills" | "projects" | "certifications",
      "itemId": "id of the specific item if applicable",
      "suggestion": "specific suggestion text",
      "reason": "why this suggestion would improve the resume",
      "priority": "high" | "medium" | "low"
    }
  ]
}

Focus on:
1. Making bullet points more impactful with action verbs and quantifiable results
2. Identifying missing key skills for the user's target roles
3. Improving the professional summary
4. Suggesting better formatting or organization
5. Identifying weak or generic descriptions that need strengthening
6. Ensuring ATS (Applicant Tracking System) compatibility

Return ONLY valid JSON, no additional text.`

    const result = await model.generateContent(prompt)
    const response = result.response.text()

    // Parse the JSON response
    const cleanedResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const parsed = JSON.parse(cleanedResponse)

    return parsed.suggestions || []
  } catch (error) {
    console.error('Error generating resume suggestions:', error)
    throw new Error('Failed to generate AI suggestions. Please try again.')
  }
}

export async function generateCareerInsights(resume: Resume, targetRole?: string): Promise<CareerInsight> {
  try {
    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: MODEL_NAME })

    const prompt = `You are an expert career advisor. Analyze this resume and provide career insights.

Resume Data:
${JSON.stringify(resume, null, 2)}

${targetRole ? `Target Role: ${targetRole}` : 'Determine the most likely target role based on experience.'}

Please provide career insights in the following JSON format:
{
  "targetRole": "suggested or provided target role",
  "matchScore": 0-100 score indicating how well the resume matches the target role,
  "missingSkills": ["skill1", "skill2", "skill3"],
  "recommendations": [
    "recommendation 1",
    "recommendation 2",
    "recommendation 3"
  ],
  "industryTrends": [
    "relevant trend 1",
    "relevant trend 2"
  ]
}

Provide specific, actionable insights that would help the candidate land their target role.
Return ONLY valid JSON, no additional text.`

    const result = await model.generateContent(prompt)
    const response = result.response.text()

    const cleanedResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const parsed = JSON.parse(cleanedResponse)

    return parsed
  } catch (error) {
    console.error('Error generating career insights:', error)
    throw new Error('Failed to generate career insights. Please try again.')
  }
}

export async function improveBulletPoint(bulletPoint: string, jobTitle: string): Promise<string> {
  try {
    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: MODEL_NAME })

    const prompt = `You are an expert resume writer. Improve this bullet point for a ${jobTitle} role to be more impactful, quantifiable, and action-oriented.

Original: "${bulletPoint}"

Guidelines:
- Start with a strong action verb
- Include quantifiable results if possible (use placeholder numbers like "X%" if specific numbers aren't provided)
- Keep it concise (1-2 lines max)
- Make it achievement-focused, not task-focused
- Ensure it's ATS-friendly

Return ONLY the improved bullet point text, nothing else.`

    const result = await model.generateContent(prompt)
    const improved = result.response.text().trim()

    // Remove quotes if the AI added them
    return improved.replace(/^["']|["']$/g, '')
  } catch (error) {
    console.error('Error improving bullet point:', error)
    throw new Error('Failed to improve bullet point. Please try again.')
  }
}

export async function generateProfessionalSummary(resume: Resume): Promise<string> {
  try {
    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: MODEL_NAME })

    const experienceYears = resume.experience.length > 0
      ? Math.max(...resume.experience.map(exp => {
          const start = new Date(exp.startDate).getFullYear()
          const end = exp.current ? new Date().getFullYear() : new Date(exp.endDate).getFullYear()
          return end - start
        }))
      : 0

    const prompt = `You are an expert resume writer. Create a compelling professional summary for this candidate.

Experience:
${resume.experience.map(exp => `- ${exp.position} at ${exp.company}`).join('\n')}

Skills:
${resume.skills.map(s => s.name).join(', ')}

Education:
${resume.education.map(edu => `${edu.degree} in ${edu.field} from ${edu.institution}`).join('\n')}

Years of Experience: ~${experienceYears}

Write a professional summary that:
- Is 2-4 sentences long
- Highlights key strengths and achievements
- Mentions years of experience and key skills
- Is tailored to their career level
- Uses strong, active language
- Is ATS-friendly

Return ONLY the professional summary text, nothing else.`

    const result = await model.generateContent(prompt)
    const summary = result.response.text().trim()

    return summary.replace(/^["']|["']$/g, '')
  } catch (error) {
    console.error('Error generating professional summary:', error)
    throw new Error('Failed to generate professional summary. Please try again.')
  }
}

export async function suggestSkills(resume: Resume, targetRole: string): Promise<string[]> {
  try {
    const genAI = getGeminiClient()
    const model = genAI.getGenerativeModel({ model: MODEL_NAME })

    const prompt = `You are an expert career advisor. Based on this resume and target role, suggest relevant skills the candidate should add or learn.

Current Skills:
${resume.skills.map(s => s.name).join(', ')}

Experience:
${resume.experience.map(exp => exp.position).join(', ')}

Target Role: ${targetRole}

Suggest 5-10 relevant skills that would strengthen this candidate's profile for the target role.
Consider:
- In-demand skills for the role
- Skills that complement their existing expertise
- Technologies and tools commonly required
- Soft skills that are valuable

Return the suggestions as a JSON array of skill names only:
["skill1", "skill2", "skill3"]

Return ONLY valid JSON array, nothing else.`

    const result = await model.generateContent(prompt)
    const response = result.response.text().trim()

    const cleanedResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const skills = JSON.parse(cleanedResponse)

    return Array.isArray(skills) ? skills : []
  } catch (error) {
    console.error('Error suggesting skills:', error)
    throw new Error('Failed to suggest skills. Please try again.')
  }
}