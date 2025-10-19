'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { useState } from 'react'
import { Education } from '@/lib/types/resume'

export default function EducationForm() {
  const { currentResume, addEducation, updateEducation, deleteEducation } = useResumeStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<Education>>({
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    gpa: '',
    description: '',
  })

  if (!currentResume) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.institution || !formData.degree || !formData.field) {
      alert('Please fill in all required fields')
      return
    }

    const educationData: Education = {
      id: editingId || crypto.randomUUID(),
      institution: formData.institution!,
      degree: formData.degree!,
      field: formData.field!,
      startDate: formData.startDate || '',
      endDate: formData.endDate || '',
      gpa: formData.gpa,
      description: formData.description,
    }

    if (editingId) {
      updateEducation(editingId, educationData)
    } else {
      addEducation(educationData)
    }

    setFormData({ institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' })
    setEditingId(null)
  }

  const handleEdit = (edu: Education) => {
    setEditingId(edu.id)
    setFormData(edu)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Education</h2>
        <p className="text-gray-600 mb-6">Add your educational background, degrees, and certifications.</p>
      </div>

      {currentResume.education.length > 0 && (
        <div className="space-y-4 mb-8">
          {currentResume.education.map((edu) => (
            <div key={edu.id} className="p-4 border rounded-lg bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{edu.degree} in {edu.field}</h3>
                  <p className="text-gray-700">{edu.institution}</p>
                  {edu.startDate && edu.endDate && (
                    <p className="text-sm text-gray-600">
                      {new Date(edu.startDate).getFullYear()} - {new Date(edu.endDate).getFullYear()}
                    </p>
                  )}
                  {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                  {edu.description && <p className="text-sm text-gray-600 mt-2">{edu.description}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(edu)} className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                  <button onClick={() => deleteEducation(edu.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 border-t pt-6">
        <h3 className="font-semibold text-lg">{editingId ? 'Edit Education' : 'Add New Education'}</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Institution <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.institution}
              onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
              placeholder="University of California, Berkeley"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Degree <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.degree}
              onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
              placeholder="Bachelor of Science"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Field of Study <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.field}
              onChange={(e) => setFormData({ ...formData, field: e.target.value })}
              placeholder="Computer Science"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
            <input
              type="month"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
            <input
              type="month"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">GPA (Optional)</label>
            <input
              type="text"
              value={formData.gpa}
              onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
              placeholder="3.8/4.0"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Honors, awards, relevant coursework, etc."
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" className="px-6 py-2 bg-linkedin text-white rounded-lg hover:bg-blue-700">
            {editingId ? 'Update Education' : 'Add Education'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setFormData({ institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', description: '' }) }} className="px-6 py-2 border rounded-lg hover:bg-gray-50">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
