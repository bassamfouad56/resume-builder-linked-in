'use client'

import { useState } from 'react'
import { useResumeStore } from '@/lib/store/resume-store'
import { signIn, signOut, useSession } from 'next-auth/react'

export default function LinkedInImport() {
  const { data: session, status } = useSession()
  const { updatePersonalInfo, addExperience, addEducation, addSkill } = useResumeStore()
  const [linkedInUrl, setLinkedInUrl] = useState('')
  const [isImporting, setIsImporting] = useState(false)
  const [importMethod, setImportMethod] = useState<'oauth' | 'url' | null>(null)

  const handleOAuthImport = async () => {
    if (!session) {
      await signIn('linkedin', { callbackUrl: '/editor?tab=linkedin' })
      return
    }

    setIsImporting(true)
    try {
      // Call API to fetch LinkedIn profile data using OAuth token
      const response = await fetch('/api/linkedin/import-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!response.ok) throw new Error('Failed to import profile')

      const data = await response.json()
      populateResumeFromLinkedIn(data)

      alert('LinkedIn profile imported successfully!')
    } catch (error) {
      console.error('Error importing LinkedIn profile:', error)
      alert('Failed to import LinkedIn profile. This feature requires LinkedIn API approval.')
    } finally {
      setIsImporting(false)
    }
  }

  const handleUrlImport = async () => {
    if (!linkedInUrl.trim()) {
      alert('Please enter your LinkedIn profile URL')
      return
    }

    if (!linkedInUrl.includes('linkedin.com/in/')) {
      alert('Please enter a valid LinkedIn profile URL (e.g., https://linkedin.com/in/username)')
      return
    }

    setIsImporting(true)
    try {
      // Try to scrape LinkedIn profile data
      const response = await fetch('/api/linkedin/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileUrl: linkedInUrl }),
      })

      const data = await response.json()

      if (!response.ok) {
        // Show specific error message from API
        const errorMsg = data.error || 'Failed to import profile'
        const suggestion = data.suggestion || ''
        alert(`${errorMsg}\n\n${suggestion}`)
        return
      }

      // Check if we got valid data
      if (!data.personalInfo && !data.experience && !data.education) {
        alert('No data was returned from the AI. Please try again or use manual entry.')
        return
      }

      populateResumeFromLinkedIn(data)

      alert('✅ Sample resume data loaded!\n\nThis is template data - please customize it with your actual information in the Personal Info, Experience, and other tabs.')
      setLinkedInUrl('')
    } catch (error) {
      console.error('Error importing from URL:', error)
      const errorMsg = error instanceof Error ? error.message : 'Unknown error'
      alert(`Failed to import LinkedIn profile.\n\nError: ${errorMsg}\n\nPlease check:\n1. Your Gemini API key is configured in .env.local\n2. Your internet connection is working\n3. Try the manual entry method as an alternative`)
    } finally {
      setIsImporting(false)
    }
  }

  const populateResumeFromLinkedIn = (data: any) => {
    // Populate personal info
    if (data.personalInfo) {
      updatePersonalInfo(data.personalInfo)
    }

    // Add experiences
    if (data.experience && Array.isArray(data.experience)) {
      data.experience.forEach((exp: any) => {
        addExperience({
          id: crypto.randomUUID(),
          ...exp,
        })
      })
    }

    // Add education
    if (data.education && Array.isArray(data.education)) {
      data.education.forEach((edu: any) => {
        addEducation({
          id: crypto.randomUUID(),
          ...edu,
        })
      })
    }

    // Add skills
    if (data.skills && Array.isArray(data.skills)) {
      data.skills.forEach((skill: string) => {
        addSkill({
          id: crypto.randomUUID(),
          name: skill,
          category: 'technical',
          level: 'intermediate',
        })
      })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Import from LinkedIn</h2>
        <p className="text-gray-600 mb-6">
          Connect your LinkedIn profile to automatically populate your resume with your professional information.
        </p>
      </div>

      {!importMethod && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* OAuth Method */}
          <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-linkedin transition cursor-pointer">
            <div className="flex flex-col h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔗</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Connect with LinkedIn</h3>
              <p className="text-gray-600 mb-4 flex-1">
                Sign in with your LinkedIn account to automatically import your profile data.
                <span className="block text-sm text-orange-600 mt-2">
                  ⚠️ Requires LinkedIn API approval (limited availability)
                </span>
              </p>
              <button
                onClick={() => setImportMethod('oauth')}
                className="w-full px-6 py-3 bg-linkedin text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Connect LinkedIn Account
              </button>
            </div>
          </div>

          {/* URL Method */}
          <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-purple-500 transition cursor-pointer">
            <div className="flex flex-col h-full">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Generate Template from URL</h3>
              <p className="text-gray-600 mb-4 flex-1">
                Paste your LinkedIn profile URL and AI will generate a professional resume template for you to customize.
                <span className="block text-sm text-blue-600 mt-2">
                  ℹ️ Creates sample data as a starting point
                </span>
              </p>
              <button
                onClick={() => setImportMethod('url')}
                className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium"
              >
                Use Profile URL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OAuth Import Flow */}
      {importMethod === 'oauth' && (
        <div className="border rounded-lg p-6 bg-blue-50">
          <div className="flex items-start gap-4 mb-6">
            <span className="text-3xl">🔗</span>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Connect with LinkedIn OAuth</h3>
              <p className="text-gray-700 mb-4">
                This method uses LinkedIn's official API to securely access your profile data.
              </p>

              {status === 'loading' && (
                <div className="text-gray-600">Loading...</div>
              )}

              {status === 'unauthenticated' && (
                <div className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Important Note</h4>
                    <p className="text-sm text-yellow-700">
                      LinkedIn's API has restricted access. You need to:
                    </p>
                    <ul className="list-disc list-inside text-sm text-yellow-700 mt-2 space-y-1">
                      <li>Create a LinkedIn Developer App</li>
                      <li>Request API access (can take weeks for approval)</li>
                      <li>Get approved for "Sign In with LinkedIn" product</li>
                    </ul>
                  </div>

                  <button
                    onClick={() => signIn('linkedin')}
                    disabled={!process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID}
                    className="w-full px-6 py-3 bg-linkedin text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID
                      ? 'Sign In with LinkedIn'
                      : 'LinkedIn OAuth Not Configured'}
                  </button>

                  {!process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID && (
                    <p className="text-sm text-gray-600 text-center">
                      Configure LINKEDIN_CLIENT_ID and LINKEDIN_CLIENT_SECRET in your .env.local file
                    </p>
                  )}
                </div>
              )}

              {status === 'authenticated' && session && (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-700">
                      ✓ Connected as {session.user?.name || session.user?.email}
                    </p>
                  </div>

                  <button
                    onClick={handleOAuthImport}
                    disabled={isImporting}
                    className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium disabled:opacity-50"
                  >
                    {isImporting ? (
                      <>
                        <div className="inline-block animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                        Importing Profile...
                      </>
                    ) : (
                      'Import LinkedIn Data'
                    )}
                  </button>

                  <button
                    onClick={() => signOut()}
                    className="w-full px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-medium"
                  >
                    Disconnect LinkedIn
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => setImportMethod(null)}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            ← Back to import options
          </button>
        </div>
      )}

      {/* URL Import Flow */}
      {importMethod === 'url' && (
        <div className="border rounded-lg p-6 bg-purple-50">
          <div className="flex items-start gap-4 mb-6">
            <span className="text-3xl">🤖</span>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Generate Resume Template</h3>
              <p className="text-gray-700 mb-4">
                Paste your LinkedIn profile URL below. AI will generate professional resume content as a starting template that you can customize.
              </p>

              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">📋 How to get your LinkedIn URL:</h4>
                  <ol className="list-decimal list-inside text-sm text-blue-700 space-y-1">
                    <li>Go to your LinkedIn profile</li>
                    <li>Click "Contact info" or copy URL from browser</li>
                    <li>Make sure your profile is set to public</li>
                    <li>Paste the URL below (e.g., https://linkedin.com/in/yourname)</li>
                  </ol>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    value={linkedInUrl}
                    onChange={(e) => setLinkedInUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/yourname"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <button
                  onClick={handleUrlImport}
                  disabled={isImporting || !linkedInUrl.trim()}
                  className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium disabled:opacity-50"
                >
                  {isImporting ? (
                    <>
                      <div className="inline-block animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      Importing with AI...
                    </>
                  ) : (
                    'Import Profile Data'
                  )}
                </button>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> This feature generates professional resume content as a template. 
                    The AI creates realistic sample data that you should customize with your actual information.
                    This gives you a professional starting point to build from.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setImportMethod(null)}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            ← Back to import options
          </button>
        </div>
      )}

      {/* Manual Entry Option */}
      <div className="border-t pt-6">
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <span className="text-3xl">✍️</span>
            <div>
              <h3 className="text-lg font-semibold mb-2">Prefer Manual Entry?</h3>
              <p className="text-gray-600 mb-3">
                You can also manually fill in your information using the tabs above. This gives you complete control
                over what information to include and how it's formatted.
              </p>
              <p className="text-sm text-gray-500">
                Use the "Personal Info", "Experience", "Education", and other tabs to build your resume step by step.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
