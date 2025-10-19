'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { useState } from 'react'
import { Experience } from '@/lib/types/resume'

export default function ExperienceForm() {
  const { currentResume, addExperience, updateExperience, deleteExperience } = useResumeStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<Experience>>({
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: [''],
  })

  if (!currentResume) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.company || !formData.position || !formData.startDate) {
      alert('Please fill in all required fields')
      return
    }

    const experienceData: Experience = {
      id: editingId || crypto.randomUUID(),
      company: formData.company,
      position: formData.position,
      location: formData.location || '',
      startDate: formData.startDate,
      endDate: formData.endDate || '',
      current: formData.current || false,
      description: formData.description?.filter(d => d.trim()) || [],
    }

    if (editingId) {
      updateExperience(editingId, experienceData)
    } else {
      addExperience(experienceData)
    }

    // Reset form
    setFormData({
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: [''],
    })
    setEditingId(null)
  }

  const handleEdit = (exp: Experience) => {
    setEditingId(exp.id)
    setFormData(exp)
  }

  const handleCancel = () => {
    setEditingId(null)
    setFormData({
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: [''],
    })
  }

  const addDescriptionPoint = () => {
    setFormData({
      ...formData,
      description: [...(formData.description || []), ''],
    })
  }

  const updateDescriptionPoint = (index: number, value: string) => {
    const newDescription = [...(formData.description || [])]
    newDescription[index] = value
    setFormData({ ...formData, description: newDescription })
  }

  const removeDescriptionPoint = (index: number) => {
    const newDescription = (formData.description || []).filter((_, i) => i !== index)
    setFormData({ ...formData, description: newDescription })
  }

  const improveDescription = async (index: number) => {
    const bullet = formData.description?.[index]
    if (!bullet || !formData.position) return

    try {
      const response = await fetch('/api/ai/improve-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bulletPoint: bullet, jobTitle: formData.position }),
      })

      if (!response.ok) throw new Error('Failed to improve')

      const data = await response.json()
      updateDescriptionPoint(index, data.improved)
    } catch (error) {
      console.error('Error improving description:', error)
      alert('Failed to improve description. Please try again.')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Work Experience</h2>
        <p className="text-gray-600 mb-6">
          Add your professional experience. Include achievements and quantifiable results.
        </p>
      </div>

      {/* Existing Experience List */}
      {currentResume.experience.length > 0 && (
        <div className="space-y-4 mb-8">
          {currentResume.experience.map((exp) => (
            <div key={exp.id} className="p-4 border rounded-lg bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{exp.position}</h3>
                  <p className="text-gray-700">{exp.company} • {exp.location}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(exp.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - {' '}
                    {exp.current ? 'Present' : new Date(exp.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </p>
                  {exp.description.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {exp.description.map((desc, idx) => (
                        <li key={idx} className="text-sm text-gray-600">• {desc}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(exp)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteExperience(exp.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} className="space-y-4 border-t pt-6">
        <h3 className="font-semibold text-lg">
          {editingId ? 'Edit Experience' : 'Add New Experience'}
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              placeholder="Senior Software Engineer"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="Tech Company Inc."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="San Francisco, CA"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="month"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date {!formData.current && <span className="text-red-500">*</span>}
              </label>
              <input
                type="month"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                disabled={formData.current}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin disabled:bg-gray-100"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="current"
            checked={formData.current}
            onChange={(e) => setFormData({ ...formData, current: e.target.checked, endDate: '' })}
            className="w-4 h-4 text-linkedin rounded focus:ring-linkedin"
          />
          <label htmlFor="current" className="ml-2 text-sm text-gray-700">
            I currently work here
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Responsibilities & Achievements
          </label>
          {(formData.description || ['']).map((desc, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <textarea
                value={desc}
                onChange={(e) => updateDescriptionPoint(index, e.target.value)}
                placeholder="• Increased sales by 25% through..."
                rows={2}
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
              />
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => improveDescription(index)}
                  className="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200"
                  title="Improve with AI"
                >
                  ✨
                </button>
                {(formData.description?.length || 0) > 1 && (
                  <button
                    type="button"
                    onClick={() => removeDescriptionPoint(index)}
                    className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addDescriptionPoint}
            className="text-sm text-linkedin hover:text-blue-700 font-medium"
          >
            + Add Another Point
          </button>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="px-6 py-2 bg-linkedin text-white rounded-lg hover:bg-blue-700"
          >
            {editingId ? 'Update Experience' : 'Add Experience'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
