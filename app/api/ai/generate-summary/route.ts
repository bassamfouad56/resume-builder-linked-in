import { NextRequest, NextResponse } from 'next/server'
import { generateProfessionalSummary } from '@/lib/ai/gemini'

export async function POST(request: NextRequest) {
  try {
    const { resume } = await request.json()

    if (!resume) {
      return NextResponse.json(
        { error: 'Resume data is required' },
        { status: 400 }
      )
    }

    const summary = await generateProfessionalSummary(resume)

    return NextResponse.json({ summary })
  } catch (error) {
    console.error('Error in generate summary API:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate summary' },
      { status: 500 }
    )
  }
}
