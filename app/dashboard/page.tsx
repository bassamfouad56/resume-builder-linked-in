'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

export default function DashboardPage() {
  const { resumes, createNewResume, deleteResume, setCurrentResume } = useResumeStore()
  const router = useRouter()
  const [showNewResumeDialog, setShowNewResumeDialog] = useState(false)
  const [newResumeTitle, setNewResumeTitle] = useState('')

  const handleCreateResume = () => {
    if (!newResumeTitle.trim()) {
      alert('Please enter a resume title')
      return
    }

    createNewResume(newResumeTitle)
    setNewResumeTitle('')
    setShowNewResumeDialog(false)
    router.push('/editor')
  }

  const handleEditResume = (id: string) => {
    const resume = resumes.find((r) => r.id === id)
    if (resume) {
      setCurrentResume(resume)
      router.push('/editor')
    }
  }

  const handleDeleteResume = (id: string) => {
    if (confirm('Are you sure you want to delete this resume? This action cannot be undone.')) {
      deleteResume(id)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 shadow-soft">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md">
              R
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">ResumeBuilder</span>
          </Link>
          <div className="flex items-center space-x-3">
            <Link
              href="/editor"
              className="btn btn-ghost"
            >
              Editor
            </Link>
            <Link
              href="/"
              className="btn btn-secondary"
            >
              Home
            </Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">My Resumes</h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              Manage your professional resumes and create new versions tailored to different job applications.
            </p>
          </div>
          <button
            onClick={() => setShowNewResumeDialog(true)}
            className="btn btn-primary text-lg px-8 py-4 shadow-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
          >
            <span className="mr-2">✨</span>
            Create New Resume
          </button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="group card p-8 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-2">Total Resumes</p>
                <p className="text-4xl font-bold text-gray-900">{resumes.length}</p>
                <p className="text-sm text-gray-600 mt-1">Professional versions</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-2xl">📄</span>
              </div>
            </div>
          </div>

          <div className="group card p-8 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-2">Last Updated</p>
                <p className="text-2xl font-bold text-gray-900">
                  {resumes.length > 0
                    ? formatDate(
                        resumes.sort(
                          (a, b) =>
                            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
                        )[0].updatedAt
                      )
                    : 'Never'}
                </p>
                <p className="text-sm text-gray-600 mt-1">Most recent edit</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-2xl">📅</span>
              </div>
            </div>
          </div>

          <div className="group card p-8 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium mb-2">AI Features</p>
                <p className="text-2xl font-bold text-gray-900">Unlimited</p>
                <p className="text-sm text-gray-600 mt-1">100% free forever</p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <span className="text-2xl">🤖</span>
              </div>
            </div>
          </div>
        </div>

        {/* Resumes Grid */}
        {resumes.length === 0 ? (
          <div className="card p-16 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-soft">
                <span className="text-6xl">📝</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">No resumes yet</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Get started by creating your first professional resume. Use our AI-powered tools to make it stand out and land your dream job!
              </p>
              <button
                onClick={() => setShowNewResumeDialog(true)}
                className="btn btn-primary text-lg px-8 py-4 shadow-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
              >
                <span className="mr-2">✨</span>
                Create Your First Resume
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resumes
              .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
              .map((resume) => (
                <div
                  key={resume.id}
                  className="group card p-8 hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {resume.title}
                      </h3>
                      <p className="text-gray-600 font-medium">
                        {resume.personalInfo.fullName || 'Untitled Resume'}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 text-xs font-semibold rounded-full capitalize">
                      {resume.template}
                    </span>
                  </div>

                  {/* Resume Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                      <p className="text-2xl font-bold text-blue-600">{resume.experience.length}</p>
                      <p className="text-xs text-blue-700 font-medium">Experience</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                      <p className="text-2xl font-bold text-green-600">{resume.skills.length}</p>
                      <p className="text-xs text-green-700 font-medium">Skills</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                      <p className="text-2xl font-bold text-purple-600">{resume.education.length}</p>
                      <p className="text-xs text-purple-700 font-medium">Education</p>
                    </div>
                  </div>

                  <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
                    <span>🕰️</span>
                    Updated: {formatDate(resume.updatedAt)}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEditResume(resume.id)}
                      className="flex-1 btn btn-primary text-sm font-semibold"
                    >
                      <span className="mr-2">✏️</span>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteResume(resume.id)}
                      className="px-4 py-2 border-2 border-red-200 text-red-600 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all text-sm font-semibold"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </main>

      {/* New Resume Dialog */}
      {showNewResumeDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 transform animate-slide-in">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl">✨</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Create New Resume</h2>
              <p className="text-gray-600 leading-relaxed">
                Give your resume a descriptive title to help you organize multiple versions for different job applications.
              </p>
            </div>
            <input
              type="text"
              value={newResumeTitle}
              onChange={(e) => setNewResumeTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreateResume()}
              placeholder="e.g., Software Engineer - Tech Companies"
              className="input text-lg py-4 mb-8"
              autoFocus
            />
            <div className="flex gap-4">
              <button
                onClick={handleCreateResume}
                className="flex-1 btn btn-primary text-lg py-4 font-semibold"
              >
                <span className="mr-2">🚀</span>
                Create Resume
              </button>
              <button
                onClick={() => {
                  setShowNewResumeDialog(false)
                  setNewResumeTitle('')
                }}
                className="btn btn-secondary text-lg py-4 font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
