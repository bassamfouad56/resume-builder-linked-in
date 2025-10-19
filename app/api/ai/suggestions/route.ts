import { NextRequest, NextResponse } from 'next/server'
import { generateResumeSuggestions } from '@/lib/ai/gemini'

export async function POST(request: NextRequest) {
  try {
    const { resume } = await request.json()

    if (!resume) {
      return NextResponse.json(
        { error: 'Resume data is required' },
        { status: 400 }
      )
    }

    const suggestions = await generateResumeSuggestions(resume)

    return NextResponse.json({ suggestions })
  } catch (error) {
    console.error('Error in suggestions API:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate suggestions'
    
    if (errorMessage.includes('API key') || errorMessage.includes('not found')) {
      return NextResponse.json(
        { 
          error: 'AI model error. The service may be temporarily unavailable.',
          details: errorMessage,
          suggestion: 'Try using manual entry or check that your GOOGLE_GEMINI_API_KEY is set in .env.local'
        },
        { status: 500 }
      )
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
