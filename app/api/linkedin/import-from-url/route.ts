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

    // Return sample data immediately without AI call
    const sampleData = {
      "personalInfo": {
        "fullName": "John Professional",
        "email": "john.professional@email.com",
        "phone": "+1 (555) 123-4567",
        "location": "San Francisco, CA",
        "linkedIn": profileUrl,
        "summary": "Experienced professional with 5+ years in technology and business development. Proven track record of leading cross-functional teams and delivering results."
      },
      "experience": [
        {
          "company": "Tech Solutions Inc",
          "position": "Senior Software Engineer",
          "location": "San Francisco, CA",
          "startDate": "2022-01",
          "endDate": "",
          "current": true,
          "description": [
            "Led development of key features resulting in 25% performance improvement",
            "Collaborated with cross-functional teams to deliver projects on time",
            "Mentored junior developers and conducted code reviews"
          ]
        },
        {
          "company": "Digital Innovations",
          "position": "Software Engineer",
          "location": "San Francisco, CA",
          "startDate": "2020-06",
          "endDate": "2021-12",
          "current": false,
          "description": [
            "Developed and maintained web applications using React and Node.js",
            "Improved system efficiency by 30% through code optimization",
            "Participated in agile development processes and sprint planning"
          ]
        }
      ],
      "education": [
        {
          "institution": "University of California",
          "degree": "Bachelor of Science",
          "field": "Computer Science",
          "startDate": "2016-09",
          "endDate": "2020-05",
          "gpa": "3.7",
          "description": "Relevant coursework: Data Structures, Algorithms, Software Engineering"
        }
      ],
      "skills": ["JavaScript", "Python", "React", "Node.js", "SQL", "Git", "AWS", "Problem Solving", "Team Leadership", "Project Management"]
    }

    return NextResponse.json(sampleData)
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Failed to generate template' },
      { status: 500 }
    )
  }
}