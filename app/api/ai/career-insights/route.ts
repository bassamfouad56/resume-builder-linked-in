import { NextRequest, NextResponse } from 'next/server'
import { generateCareerInsights } from '@/lib/ai/gemini'

export async function POST(request: NextRequest) {
  try {
    const { resume, targetRole } = await request.json()

    if (!resume) {
      return NextResponse.json(
        { error: 'Resume data is required' },
        { status: 400 }
      )
    }

    const insights = await generateCareerInsights(resume, targetRole)

    return NextResponse.json({ insights })
  } catch (error) {
    console.error('Error in career insights API:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate career insights' },
      { status: 500 }
    )
  }
}
