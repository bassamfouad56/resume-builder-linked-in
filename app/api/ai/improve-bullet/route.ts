import { NextRequest, NextResponse } from 'next/server'
import { improveBulletPoint } from '@/lib/ai/gemini'

export async function POST(request: NextRequest) {
  try {
    const { bulletPoint, jobTitle } = await request.json()

    if (!bulletPoint || !jobTitle) {
      return NextResponse.json(
        { error: 'Bullet point and job title are required' },
        { status: 400 }
      )
    }

    const improved = await improveBulletPoint(bulletPoint, jobTitle)

    return NextResponse.json({ improved })
  } catch (error) {
    console.error('Error in improve bullet API:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to improve bullet point' },
      { status: 500 }
    )
  }
}
