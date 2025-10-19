'use client'

import { useEffect, useState } from 'react'
import { useResumeStore } from '@/lib/store/resume-store'
import PersonalInfoForm from '@/components/editor/PersonalInfoForm'
import ExperienceForm from '@/components/editor/ExperienceForm'
import EducationForm from '@/components/editor/EducationForm'
import SkillsForm from '@/components/editor/SkillsForm'
import ProjectsForm from '@/components/editor/ProjectsForm'
import CertificationsForm from '@/components/editor/CertificationsForm'
import ResumePreview from '@/components/editor/ResumePreview'
import AISuggestions from '@/components/editor/AISuggestions'
import LinkedInImport from '@/components/editor/LinkedInImport'
import Link from 'next/link'
import { SessionProvider } from 'next-auth/react'

export default function EditorPage() {
  const { currentResume, createNewResume, saveResume } = useResumeStore()
  const [activeTab, setActiveTab] = useState<'linkedin' | 'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'ai'>('linkedin')
  const [showPreview, setShowPreview] = useState(true)

  useEffect(() => {
    if (!currentResume) {
      createNewResume('My Resume')
    }
  }, [currentResume, createNewResume])

  const handleSave = () => {
    saveResume()
    alert('Resume saved successfully!')
  }

  if (!currentResume) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-linkedin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading editor...</p>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'linkedin', label: 'LinkedIn Import', icon: '🔗' },
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'certifications', label: 'Certifications', icon: '📜' },
    { id: 'ai', label: 'AI Suggestions', icon: '🤖' },
  ] as const

  return (
    <SessionProvider>
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-40 shadow-soft">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md">
                  R
                </div>
                <span className="text-xl font-bold hidden sm:inline bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">ResumeBuilder</span>
              </Link>
              <div className="hidden md:flex items-center space-x-2">
                <span className="text-gray-300">|</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">Editing:</span>
                  <h1 className="text-lg font-semibold text-gray-900">{currentResume.title}</h1>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="btn btn-ghost text-sm"
              >
                <span className="mr-2">{showPreview ? '👁️' : '👀'}</span>
                {showPreview ? 'Hide' : 'Show'} Preview
              </button>
              <button
                onClick={handleSave}
                className="btn btn-primary text-sm"
              >
                <span className="mr-2">💾</span>
                Save Resume
              </button>
              <Link
                href="/dashboard"
                className="btn btn-secondary text-sm"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Editor Panel */}
          <div className={`${showPreview ? 'w-1/2' : 'w-full'} transition-all duration-300`}>
            {/* Tabs */}
            <div className="card mb-6 overflow-hidden">
              <div className="flex overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-2 border-b-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                        : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="card p-8 animate-fade-in">
              {activeTab === 'linkedin' && <LinkedInImport />}
              {activeTab === 'personal' && <PersonalInfoForm />}
              {activeTab === 'experience' && <ExperienceForm />}
              {activeTab === 'education' && <EducationForm />}
              {activeTab === 'skills' && <SkillsForm />}
              {activeTab === 'projects' && <ProjectsForm />}
              {activeTab === 'certifications' && <CertificationsForm />}
              {activeTab === 'ai' && <AISuggestions />}
            </div>
          </div>

          {/* Preview Panel */}
          {showPreview && (
            <div className="w-1/2 sticky top-28 h-fit animate-slide-in">
              <ResumePreview resume={currentResume} />
            </div>
          )}
        </div>
      </div>
    </div>
    </SessionProvider>
  )
}
