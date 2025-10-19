import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { profileUrl } = await request.json()

    if (!profileUrl || !profileUrl.includes('linkedin.com/in/')) {
      return NextResponse.json(
        { error: 'Invalid LinkedIn profile URL' },
        { status: 400 }
      )
    }

    // Fetch the LinkedIn profile page
    const response = await fetch(profileUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    })

    if (!response.ok) {
      throw new Error('Failed to fetch LinkedIn profile')
    }

    const html = await response.text()
    
    // Extract basic info using regex patterns
    const nameMatch = html.match(/<title>([^|]+)/i)
    const name = nameMatch ? nameMatch[1].trim() : ''
    
    const extractedData = {
      personalInfo: {
        fullName: name,
        linkedIn: profileUrl,
        summary: 'Please add your professional summary'
      },
      experience: [{
        position: 'Your Job Title',
        company: 'Your Company',
        location: 'City, State',
        startDate: '2023-01',
        endDate: '',
        current: true,
        description: ['Add your key achievements here']
      }],
      education: [{
        institution: 'Your University',
        degree: 'Your Degree',
        field: 'Your Field',
        startDate: '2019-09',
        endDate: '2023-05'
      }],
      skills: ['Skill 1', 'Skill 2', 'Skill 3']
    }

    return NextResponse.json(extractedData)
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'LinkedIn profiles are protected. Please use manual entry.' },
      { status: 500 }
    )
  }
}