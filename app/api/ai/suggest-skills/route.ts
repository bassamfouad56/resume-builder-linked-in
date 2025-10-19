import { NextRequest, NextResponse } from 'next/server'
import { suggestSkills } from '@/lib/ai/gemini'

export async function POST(request: NextRequest) {
  try {
    const { resume, targetRole } = await request.json()

    if (!resume || !targetRole) {
      return NextResponse.json(
        { error: 'Resume data and target role are required' },
        { status: 400 }
      )
    }

    const skills = await suggestSkills(resume, targetRole)

    return NextResponse.json({ skills })
  } catch (error) {
    console.error('Error in suggest skills API:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to suggest skills' },
      { status: 500 }
    )
  }
}
