import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'

export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session || !session.accessToken) {
      return NextResponse.json(
        { error: 'Not authenticated with LinkedIn' },
        { status: 401 }
      )
    }

    // Fetch LinkedIn profile data using OAuth token
    // Note: This requires LinkedIn API access and proper permissions
    const profileResponse = await fetch('https://api.linkedin.com/v2/me', {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    })

    if (!profileResponse.ok) {
      throw new Error('Failed to fetch LinkedIn profile')
    }

    const profileData = await profileResponse.json()

    // Transform LinkedIn data to resume format
    const resumeData = {
      personalInfo: {
        fullName: `${profileData.localizedFirstName} ${profileData.localizedLastName}`,
        email: session.user?.email || '',
        linkedIn: `https://linkedin.com/in/${profileData.vanityName || ''}`,
      },
      // Note: Additional data (experience, education, skills) requires extra API calls
      // and permissions that may not be available in the basic LinkedIn API access
    }

    return NextResponse.json(resumeData)
  } catch (error) {
    console.error('Error importing LinkedIn profile:', error)
    return NextResponse.json(
      {
        error: 'Failed to import LinkedIn profile. LinkedIn API access is restricted and requires partner approval.',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
