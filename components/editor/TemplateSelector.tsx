'use client'

import { useResumeStore } from '@/lib/store/resume-store'

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design',
    preview: '🎨'
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional professional layout',
    preview: '📋'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant',
    preview: '✨'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold and eye-catching',
    preview: '🎯'
  }
]

export default function TemplateSelector() {
  const { currentResume, setTemplate } = useResumeStore()

  if (!currentResume) return null

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Template</h3>
      <div className="grid grid-cols-2 gap-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => setTemplate(template.id as any)}
            className={`p-4 rounded-lg border-2 transition-all duration-200 text-left hover:shadow-md ${
              currentResume.template === template.id
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-2xl mb-2">{template.preview}</div>
            <div className="font-medium text-gray-900">{template.name}</div>
            <div className="text-sm text-gray-600">{template.description}</div>
          </button>
        ))}
      </div>
    </div>
  )
}