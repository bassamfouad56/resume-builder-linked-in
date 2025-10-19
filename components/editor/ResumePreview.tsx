'use client'

import { Resume } from '@/lib/types/resume'
import { useState } from 'react'

interface ResumePreviewProps {
  resume: Resume
}

const templates = {
  modern: 'Modern',
  classic: 'Classic',
  minimal: 'Minimal',
  creative: 'Creative'
}

export default function ResumePreview({ resume }: ResumePreviewProps) {
  const [isExporting, setIsExporting] = useState(false)

  const handleExportPDF = async () => {
    setIsExporting(true)
    try {
      const response = await fetch('/api/export/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume }),
      })

      if (!response.ok) throw new Error('Failed to export PDF')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${resume.personalInfo.fullName || 'resume'}-${Date.now()}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Error exporting PDF:', error)
      alert('Failed to export PDF. Using browser print instead.')
      window.print()
    } finally {
      setIsExporting(false)
    }
  }

  const formatDate = (date: string, current?: boolean) => {
    if (!date) return ''
    if (current) return 'Present'
    const d = new Date(date)
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Export Button */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-3 border-b flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Preview</span>
          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
            {templates[resume.template] || 'Modern'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3 py-2 text-sm bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
          >
            <span>🖨️</span> Print
          </button>
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="px-4 py-2 text-sm bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 flex items-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            {isExporting ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                Exporting...
              </>
            ) : (
              <>
                <span>📄</span> Export PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Resume Content */}
      <div className="p-8 max-h-[800px] overflow-y-auto bg-white" id="resume-content" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {/* Header */}
        <div className="text-center mb-8 pb-6 border-b-2 border-gray-800">
          <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
            {resume.personalInfo.fullName || 'Your Name'}
          </h1>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-700 mb-2">
            {resume.personalInfo.email && (
              <span className="flex items-center gap-1">
                <span className="text-gray-500">✉</span>
                {resume.personalInfo.email}
              </span>
            )}
            {resume.personalInfo.phone && (
              <span className="flex items-center gap-1">
                <span className="text-gray-500">📞</span>
                {resume.personalInfo.phone}
              </span>
            )}
            {resume.personalInfo.location && (
              <span className="flex items-center gap-1">
                <span className="text-gray-500">📍</span>
                {resume.personalInfo.location}
              </span>
            )}
          </div>
          {(resume.personalInfo.linkedIn || resume.personalInfo.website) && (
            <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-600 mt-2">
              {resume.personalInfo.linkedIn && (
                <a href={resume.personalInfo.linkedIn} className="hover:underline flex items-center gap-1">
                  <span>🔗</span> LinkedIn
                </a>
              )}
              {resume.personalInfo.website && (
                <a href={resume.personalInfo.website} className="hover:underline flex items-center gap-1">
                  <span>🌐</span> Website
                </a>
              )}
            </div>
          )}
        </div>

        {/* Professional Summary */}
        {resume.personalInfo.summary && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-800 uppercase tracking-wide">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify">{resume.personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {resume.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-800 uppercase tracking-wide">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {resume.experience.map((exp) => (
                <div key={exp.id} className="relative">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                      <div className="text-gray-700 font-semibold">
                        {exp.company} {exp.location && <span className="text-gray-500">• {exp.location}</span>}
                      </div>
                    </div>
                    <span className="text-sm text-gray-600 font-medium bg-gray-100 px-2 py-1 rounded">
                      {formatDate(exp.startDate)} - {formatDate(exp.endDate, exp.current)}
                    </span>
                  </div>
                  {exp.description.length > 0 && (
                    <ul className="list-disc list-inside space-y-2 mt-3">
                      {exp.description.map((desc, idx) => (
                        <li key={idx} className="text-gray-700 leading-relaxed pl-2">
                          {desc}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resume.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b border-gray-300">
              EDUCATION
            </h2>
            <div className="space-y-3">
              {resume.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {edu.degree} in {edu.field}
                    </h3>
                    {edu.startDate && edu.endDate && (
                      <span className="text-sm text-gray-600">
                        {new Date(edu.startDate).getFullYear()} - {new Date(edu.endDate).getFullYear()}
                      </span>
                    )}
                  </div>
                  <div className="text-gray-700 font-medium">
                    {edu.institution} {edu.gpa && `• GPA: ${edu.gpa}`}
                  </div>
                  {edu.description && (
                    <p className="text-sm text-gray-600 mt-1">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {resume.skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-800 uppercase tracking-wide">
              Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['technical', 'soft', 'language', 'other'].map((category) => {
                const categorySkills = resume.skills.filter((s) => s.category === category)
                if (categorySkills.length === 0) return null

                return (
                  <div key={category} className="">
                    <h3 className="font-bold text-gray-800 capitalize mb-2 text-sm uppercase tracking-wide">
                      {category} Skills
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {categorySkills.map((skill) => (
                        <span key={skill.id} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Projects */}
        {resume.projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b border-gray-300">
              PROJECTS
            </h2>
            <div className="space-y-3">
              {resume.projects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                  <p className="text-gray-700 text-sm mb-1">{project.description}</p>
                  {project.technologies.length > 0 && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Technologies:</span> {project.technologies.join(', ')}
                    </p>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      className="text-sm text-linkedin hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.url}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {resume.certifications.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b border-gray-300">
              CERTIFICATIONS
            </h2>
            <div className="space-y-2">
              {resume.certifications.map((cert) => (
                <div key={cert.id}>
                  <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                  <p className="text-sm text-gray-700">
                    {cert.issuer} • {new Date(cert.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!resume.personalInfo.fullName &&
          resume.experience.length === 0 &&
          resume.education.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <div className="text-6xl mb-4">📄</div>
              <p className="text-xl font-medium mb-2">Your resume preview will appear here</p>
              <p className="text-sm">Start filling out the forms to see your resume take shape</p>
            </div>
          )}
      </div>
    </div>
  )
}
