'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { useState } from 'react'
import { AIsuggestion, CareerInsight } from '@/lib/types/resume'

export default function AISuggestions() {
  const { currentResume } = useResumeStore()
  const [suggestions, setSuggestions] = useState<AIsuggestion[]>([])
  const [careerInsights, setCareerInsights] = useState<CareerInsight | null>(null)
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false)
  const [isLoadingInsights, setIsLoadingInsights] = useState(false)
  const [targetRole, setTargetRole] = useState('')

  if (!currentResume) return null

  const generateSuggestions = async () => {
    setIsLoadingSuggestions(true)
    try {
      const response = await fetch('/api/ai/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume: currentResume }),
      })

      if (!response.ok) throw new Error('Failed to generate suggestions')

      const data = await response.json()
      setSuggestions(data.suggestions)
    } catch (error) {
      console.error('Error generating suggestions:', error)
      alert('Failed to generate suggestions. Make sure you have added your Gemini API key.')
    } finally {
      setIsLoadingSuggestions(false)
    }
  }

  const generateCareerInsights = async () => {
    setIsLoadingInsights(true)
    try {
      const response = await fetch('/api/ai/career-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume: currentResume, targetRole: targetRole || undefined }),
      })

      if (!response.ok) throw new Error('Failed to generate insights')

      const data = await response.json()
      setCareerInsights(data.insights)
    } catch (error) {
      console.error('Error generating insights:', error)
      alert('Failed to generate career insights. Make sure you have added your Gemini API key.')
    } finally {
      setIsLoadingInsights(false)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'improvement': return '✏️'
      case 'addition': return '➕'
      case 'removal': return '➖'
      case 'formatting': return '📝'
      default: return '💡'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">AI-Powered Suggestions</h2>
        <p className="text-gray-600 mb-6">
          Get intelligent recommendations to improve your resume and advance your career.
        </p>
      </div>

      {/* Resume Suggestions */}
      <div className="border-t pt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Resume Improvements</h3>
          <button
            onClick={generateSuggestions}
            disabled={isLoadingSuggestions}
            className="px-6 py-2 bg-linkedin text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
          >
            {isLoadingSuggestions ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                Analyzing...
              </>
            ) : (
              <>
                <span>🤖</span> Analyze My Resume
              </>
            )}
          </button>
        </div>

        {suggestions.length > 0 && (
          <div className="space-y-4">
            {suggestions.map((suggestion, idx) => (
              <div key={idx} className="p-4 border rounded-lg bg-white shadow-sm hover:shadow-md transition">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{getTypeIcon(suggestion.type)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(suggestion.priority)}`}>
                        {suggestion.priority.toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-600 capitalize">{suggestion.section}</span>
                    </div>
                    <p className="font-medium text-gray-900 mb-1">{suggestion.suggestion}</p>
                    <p className="text-sm text-gray-600">{suggestion.reason}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!suggestions.length && !isLoadingSuggestions && (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">Click the button above to get AI-powered suggestions for your resume.</p>
            <p className="text-sm text-gray-500 mt-2">Make sure you have filled in at least your personal info and experience.</p>
          </div>
        )}
      </div>

      {/* Career Insights */}
      <div className="border-t pt-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold mb-3">Career Insights</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Target role (optional, e.g., Senior Software Engineer)"
              className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-linkedin"
            />
            <button
              onClick={generateCareerInsights}
              disabled={isLoadingInsights}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
            >
              {isLoadingInsights ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <span>🎯</span> Get Insights
                </>
              )}
            </button>
          </div>
        </div>

        {careerInsights && (
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-gradient-to-r from-purple-50 to-blue-50">
              <h4 className="font-semibold text-lg mb-2">Target Role: {careerInsights.targetRole}</h4>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Match Score:</span>
                <div className="flex-1 bg-gray-200 rounded-full h-3 max-w-xs">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all"
                    style={{ width: `${careerInsights.matchScore}%` }}
                  ></div>
                </div>
                <span className="font-bold text-purple-600">{careerInsights.matchScore}%</span>
              </div>
            </div>

            {careerInsights.missingSkills.length > 0 && (
              <div className="p-4 border rounded-lg bg-white">
                <h4 className="font-semibold mb-3">Skills to Add</h4>
                <div className="flex flex-wrap gap-2">
                  {careerInsights.missingSkills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {careerInsights.recommendations.length > 0 && (
              <div className="p-4 border rounded-lg bg-white">
                <h4 className="font-semibold mb-3">Recommendations</h4>
                <ul className="space-y-2">
                  {careerInsights.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {careerInsights.industryTrends.length > 0 && (
              <div className="p-4 border rounded-lg bg-white">
                <h4 className="font-semibold mb-3">Industry Trends</h4>
                <ul className="space-y-2">
                  {careerInsights.industryTrends.map((trend, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">📈</span>
                      <span className="text-gray-700">{trend}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {!careerInsights && !isLoadingInsights && (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">Get personalized career insights and recommendations.</p>
            <p className="text-sm text-gray-500 mt-2">Optionally specify a target role to get tailored advice.</p>
          </div>
        )}
      </div>

      {/* API Key Warning */}
      <div className="border-t pt-6">
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Google Gemini API Required</h4>
          <p className="text-sm text-yellow-700">
            To use AI features, you need a free Google Gemini API key. Get yours at{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline font-medium">
              Google AI Studio
            </a>{' '}
            and add it to your <code className="bg-yellow-100 px-1 rounded">.env.local</code> file.
          </p>
        </div>
      </div>
    </div>
  )
}
