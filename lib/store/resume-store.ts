import { create } from 'zustand'
import { Resume, Experience, Education, Skill, Project, Certification, PersonalInfo } from '@/lib/types/resume'

interface ResumeState {
  currentResume: Resume | null
  resumes: Resume[]
  setCurrentResume: (resume: Resume) => void
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void
  addExperience: (experience: Experience) => void
  updateExperience: (id: string, experience: Partial<Experience>) => void
  deleteExperience: (id: string) => void
  addEducation: (education: Education) => void
  updateEducation: (id: string, education: Partial<Education>) => void
  deleteEducation: (id: string) => void
  addSkill: (skill: Skill) => void
  updateSkill: (id: string, skill: Partial<Skill>) => void
  deleteSkill: (id: string) => void
  addProject: (project: Project) => void
  updateProject: (id: string, project: Partial<Project>) => void
  deleteProject: (id: string) => void
  addCertification: (certification: Certification) => void
  updateCertification: (id: string, certification: Partial<Certification>) => void
  deleteCertification: (id: string) => void
  setTemplate: (template: Resume['template']) => void
  saveResume: () => void
  loadResume: (id: string) => void
  createNewResume: (title: string) => void
  deleteResume: (id: string) => void
}

const createEmptyResume = (title: string, userId: string = 'default-user'): Resume => ({
  id: crypto.randomUUID(),
  userId,
  title,
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  template: 'modern',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
})

export const useResumeStore = create<ResumeState>((set, get) => ({
  currentResume: null,
  resumes: [],

  setCurrentResume: (resume) => set({ currentResume: resume }),

  updatePersonalInfo: (info) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            personalInfo: { ...state.currentResume.personalInfo, ...info },
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  addExperience: (experience) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            experience: [...state.currentResume.experience, experience],
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  updateExperience: (id, experience) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            experience: state.currentResume.experience.map((exp) =>
              exp.id === id ? { ...exp, ...experience } : exp
            ),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  deleteExperience: (id) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            experience: state.currentResume.experience.filter((exp) => exp.id !== id),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  addEducation: (education) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            education: [...state.currentResume.education, education],
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  updateEducation: (id, education) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            education: state.currentResume.education.map((edu) =>
              edu.id === id ? { ...edu, ...education } : edu
            ),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  deleteEducation: (id) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            education: state.currentResume.education.filter((edu) => edu.id !== id),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  addSkill: (skill) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            skills: [...state.currentResume.skills, skill],
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  updateSkill: (id, skill) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            skills: state.currentResume.skills.map((s) =>
              s.id === id ? { ...s, ...skill } : s
            ),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  deleteSkill: (id) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            skills: state.currentResume.skills.filter((s) => s.id !== id),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  addProject: (project) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            projects: [...state.currentResume.projects, project],
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  updateProject: (id, project) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            projects: state.currentResume.projects.map((p) =>
              p.id === id ? { ...p, ...project } : p
            ),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  deleteProject: (id) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            projects: state.currentResume.projects.filter((p) => p.id !== id),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  addCertification: (certification) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            certifications: [...state.currentResume.certifications, certification],
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  updateCertification: (id, certification) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            certifications: state.currentResume.certifications.map((cert) =>
              cert.id === id ? { ...cert, ...certification } : cert
            ),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  deleteCertification: (id) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            certifications: state.currentResume.certifications.filter((cert) => cert.id !== id),
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  setTemplate: (template) =>
    set((state) => ({
      currentResume: state.currentResume
        ? {
            ...state.currentResume,
            template,
            updatedAt: new Date().toISOString(),
          }
        : null,
    })),

  saveResume: () => {
    const state = get()
    if (!state.currentResume) return

    // Save to localStorage (in production, save to database)
    const existingIndex = state.resumes.findIndex((r) => r.id === state.currentResume?.id)

    let newResumes
    if (existingIndex >= 0) {
      newResumes = [...state.resumes]
      newResumes[existingIndex] = state.currentResume
    } else {
      newResumes = [...state.resumes, state.currentResume]
    }

    set({ resumes: newResumes })
    localStorage.setItem('resumes', JSON.stringify(newResumes))
  },

  loadResume: (id) => {
    const state = get()
    const resume = state.resumes.find((r) => r.id === id)
    if (resume) {
      set({ currentResume: resume })
    }
  },

  createNewResume: (title) => {
    const newResume = createEmptyResume(title)
    set((state) => ({
      currentResume: newResume,
      resumes: [...state.resumes, newResume],
    }))
  },

  deleteResume: (id) => {
    set((state) => {
      const newResumes = state.resumes.filter((r) => r.id !== id)
      localStorage.setItem('resumes', JSON.stringify(newResumes))
      return {
        resumes: newResumes,
        currentResume: state.currentResume?.id === id ? null : state.currentResume,
      }
    })
  },
}))

// Load resumes from localStorage on initialization
if (typeof window !== 'undefined') {
  const savedResumes = localStorage.getItem('resumes')
  if (savedResumes) {
    try {
      const resumes = JSON.parse(savedResumes)
      useResumeStore.setState({ resumes })
    } catch (error) {
      console.error('Failed to load saved resumes:', error)
    }
  }
}
