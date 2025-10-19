export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
  linkedIn?: string
  website?: string
  summary: string
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa?: string
  description?: string
}

export interface Skill {
  id: string
  name: string
  category: 'technical' | 'soft' | 'language' | 'other'
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  url?: string
  startDate: string
  endDate?: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
  url?: string
}

export interface Resume {
  id: string
  userId: string
  title: string
  personalInfo: PersonalInfo
  experience: Experience[]
  education: Education[]
  skills: Skill[]
  projects: Project[]
  certifications: Certification[]
  template: 'modern' | 'classic' | 'minimal' | 'creative'
  createdAt: string
  updatedAt: string
}

export interface AIsuggestion {
  type: 'improvement' | 'addition' | 'removal' | 'formatting'
  section: keyof Resume
  itemId?: string
  suggestion: string
  reason: string
  priority: 'high' | 'medium' | 'low'
}

export interface CareerInsight {
  targetRole: string
  matchScore: number
  missingSkills: string[]
  recommendations: string[]
  industryTrends: string[]
}
