'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { useState } from 'react'
import { Skill } from '@/lib/types/resume'

export default function SkillsForm() {
  const { currentResume, addSkill, deleteSkill } = useResumeStore()
  const [skillName, setSkillName] = useState('')
  const [skillCategory, setSkillCategory] = useState<Skill['category']>('technical')
  const [skillLevel, setSkillLevel] = useState<Skill['level']>('intermediate')
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  if (!currentResume) return null

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!skillName.trim()) return

    addSkill({
      id: crypto.randomUUID(),
      name: skillName,
      category: skillCategory,
      level: skillLevel,
    })

    setSkillName('')
  }

  const getSuggestedSkills = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai/suggest-skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume: currentResume, targetRole: 'Based on experience' }),
      })

      if (!response.ok) throw new Error('Failed to get suggestions')

      const data = await response.json()
      setSuggestedSkills(data.skills)
    } catch (error) {
      console.error('Error getting skill suggestions:', error)
      alert('Failed to get skill suggestions. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const addSuggestedSkill = (skill: string) => {
    addSkill({
      id: crypto.randomUUID(),
      name: skill,
      category: 'technical',
      level: 'intermediate',
    })
    setSuggestedSkills(suggestedSkills.filter(s => s !== skill))
  }

  const skillsByCategory = currentResume.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Skills</h2>
        <p className="text-gray-600 mb-6">Add your technical and soft skills. Organize them by category.</p>
      </div>

      {/* Skills Display by Category */}
      {Object.keys(skillsByCategory).length > 0 && (
        <div className="space-y-4 mb-8">
          {Object.entries(skillsByCategory).map(([category, skills]) => (
            <div key={category}>
              <h3 className="font-semibold text-lg capitalize mb-2">{category} Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <div key={skill.id} className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                    <span>{skill.name}</span>
                    {skill.level && <span className="text-xs opacity-75">({skill.level})</span>}
                    <button onClick={() => deleteSkill(skill.id)} className="text-red-600 hover:text-red-800 ml-1">✕</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Skill Form */}
      <form onSubmit={handleAdd} className="space-y-4 border-t pt-6">
        <h3 className="font-semibold text-lg">Add New Skill</h3>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Skill Name</label>
            <input
              type="text"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              placeholder="JavaScript, Leadership, etc."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={skillCategory}
              onChange={(e) => setSkillCategory(e.target.value as Skill['category'])}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            >
              <option value="technical">Technical</option>
              <option value="soft">Soft Skills</option>
              <option value="language">Language</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Proficiency Level</label>
            <select
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value as Skill['level'])}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
          </div>
        </div>

        <button type="submit" className="px-6 py-2 bg-linkedin text-white rounded-lg hover:bg-blue-700">
          Add Skill
        </button>
      </form>

      {/* AI Skill Suggestions */}
      <div className="border-t pt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-lg">AI Skill Suggestions</h3>
          <button
            onClick={getSuggestedSkills}
            disabled={isLoading}
            className="px-4 py-2 text-sm bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 disabled:opacity-50"
          >
            {isLoading ? 'Loading...' : '✨ Get Suggestions'}
          </button>
        </div>

        {suggestedSkills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {suggestedSkills.map((skill, idx) => (
              <button
                key={idx}
                onClick={() => addSuggestedSkill(skill)}
                className="px-3 py-1 bg-green-100 text-green-800 rounded-full hover:bg-green-200 text-sm"
              >
                + {skill}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
