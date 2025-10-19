'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { useState } from 'react'
import { Certification } from '@/lib/types/resume'

export default function CertificationsForm() {
  const { currentResume, addCertification, deleteCertification } = useResumeStore()
  const [formData, setFormData] = useState<Partial<Certification>>({
    name: '',
    issuer: '',
    date: '',
    url: '',
  })

  if (!currentResume) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.issuer || !formData.date) {
      alert('Please fill in all required fields')
      return
    }

    addCertification({
      id: crypto.randomUUID(),
      name: formData.name,
      issuer: formData.issuer,
      date: formData.date,
      url: formData.url,
    })

    setFormData({ name: '', issuer: '', date: '', url: '' })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Certifications</h2>
        <p className="text-gray-600 mb-6">Add professional certifications, courses, and licenses.</p>
      </div>

      {currentResume.certifications.length > 0 && (
        <div className="space-y-4 mb-8">
          {currentResume.certifications.map((cert) => (
            <div key={cert.id} className="p-4 border rounded-lg bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{cert.name}</h3>
                  <p className="text-gray-700">{cert.issuer}</p>
                  <p className="text-sm text-gray-600">Issued: {new Date(cert.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                  {cert.url && (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-sm text-linkedin hover:underline">
                      View Certificate →
                    </a>
                  )}
                </div>
                <button onClick={() => deleteCertification(cert.id)} className="text-red-600 hover:text-red-800 text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 border-t pt-6">
        <h3 className="font-semibold text-lg">Add New Certification</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Certification Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="AWS Certified Solutions Architect"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Organization <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.issuer}
              onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
              placeholder="Amazon Web Services"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date <span className="text-red-500">*</span></label>
            <input
              type="month"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Credential URL</label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://credentials.example.com/12345"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>
        </div>

        <button type="submit" className="px-6 py-2 bg-linkedin text-white rounded-lg hover:bg-blue-700">Add Certification</button>
      </form>
    </div>
  )
}
