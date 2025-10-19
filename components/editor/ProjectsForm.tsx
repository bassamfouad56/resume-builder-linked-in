'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { useState } from 'react'
import { Project } from '@/lib/types/resume'

export default function ProjectsForm() {
  const { currentResume, addProject, updateProject, deleteProject } = useResumeStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<Project>>({
    name: '',
    description: '',
    technologies: [],
    url: '',
    startDate: '',
    endDate: '',
  })
  const [techInput, setTechInput] = useState('')

  if (!currentResume) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.description) {
      alert('Please fill in project name and description')
      return
    }

    const projectData: Project = {
      id: editingId || crypto.randomUUID(),
      name: formData.name,
      description: formData.description,
      technologies: formData.technologies || [],
      url: formData.url,
      startDate: formData.startDate || '',
      endDate: formData.endDate,
    }

    if (editingId) {
      updateProject(editingId, projectData)
    } else {
      addProject(projectData)
    }

    setFormData({ name: '', description: '', technologies: [], url: '', startDate: '', endDate: '' })
    setEditingId(null)
  }

  const addTechnology = () => {
    if (techInput.trim() && !formData.technologies?.includes(techInput.trim())) {
      setFormData({
        ...formData,
        technologies: [...(formData.technologies || []), techInput.trim()],
      })
      setTechInput('')
    }
  }

  const removeTechnology = (tech: string) => {
    setFormData({
      ...formData,
      technologies: formData.technologies?.filter(t => t !== tech) || [],
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Projects</h2>
        <p className="text-gray-600 mb-6">Showcase your personal or professional projects.</p>
      </div>

      {currentResume.projects.length > 0 && (
        <div className="space-y-4 mb-8">
          {currentResume.projects.map((project) => (
            <div key={project.id} className="p-4 border rounded-lg bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{project.name}</h3>
                  <p className="text-gray-700 mt-1">{project.description}</p>
                  {project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">{tech}</span>
                      ))}
                    </div>
                  )}
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm text-linkedin hover:underline mt-2 inline-block">
                      View Project →
                    </a>
                  )}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditingId(project.id); setFormData(project) }} className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                  <button onClick={() => deleteProject(project.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 border-t pt-6">
        <h3 className="font-semibold text-lg">{editingId ? 'Edit Project' : 'Add New Project'}</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="E-commerce Platform"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description <span className="text-red-500">*</span></label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Built a full-stack e-commerce platform with user authentication, payment processing, and admin dashboard..."
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Technologies Used</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
                placeholder="React, Node.js, MongoDB..."
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
              />
              <button type="button" onClick={addTechnology} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Add</button>
            </div>
            {formData.technologies && formData.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.technologies.map((tech, idx) => (
                  <span key={idx} className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                    {tech}
                    <button type="button" onClick={() => removeTechnology(tech)} className="text-red-600 hover:text-red-800">✕</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Project URL</label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                placeholder="https://github.com/username/project"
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
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" className="px-6 py-2 bg-linkedin text-white rounded-lg hover:bg-blue-700">
            {editingId ? 'Update Project' : 'Add Project'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setFormData({ name: '', description: '', technologies: [], url: '', startDate: '', endDate: '' }) }} className="px-6 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
          )}
        </div>
      </form>
    </div>
  )
}
