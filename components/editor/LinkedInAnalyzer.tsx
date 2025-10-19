'use client'

import { useState } from 'react'

export default function LinkedInAnalyzer() {
  const [profileText, setProfileText] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeProfile = async () => {
    if (!profileText.trim()) return
    
    setIsAnalyzing(true)
    try {
      const response = await fetch('/api/ai/analyze-linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileText })
      })
      
      const data = await response.json()
      setSuggestions(data.suggestions || [])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">LinkedIn Profile Analyzer</h2>
        <p className="text-gray-600 mb-6">
          Copy your LinkedIn profile content and get AI-powered suggestions to improve it.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Paste your LinkedIn profile content:
        </label>
        <textarea
          value={profileText}
          onChange={(e) => setProfileText(e.target.value)}
          placeholder="Copy and paste your LinkedIn headline, summary, experience descriptions..."
          className="w-full h-64 p-4 border rounded-lg resize-none"
        />
      </div>

      <button
        onClick={analyzeProfile}
        disabled={isAnalyzing || !profileText.trim()}
        className="btn btn-primary"
      >
        {isAnalyzing ? 'Analyzing...' : 'Analyze & Improve'}
      </button>

      {suggestions.length > 0 && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">💡 Improvement Suggestions</h3>
          <ul className="space-y-3">
            {suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-blue-500 mt-1">•</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}