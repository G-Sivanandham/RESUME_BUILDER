// src/data/mockResume.ts
import { ResumeData } from '@/types/resume';

export const mockResumeDraft: ResumeData = {
  targetRole: 'Software Engineer',
  personalInfo: {
    fullName: 'Siva Kumar',
    email: 'siva.dev@example.com',
    phone: '+91 98765 43210',
    location: 'Chennai, India',
    website: 'github.com/siva-codes'
  },
  experience: [
    {
      id: 'mock-exp-1',
      company: 'Quant Core Solutions',
      position: 'Junior Web Developer Intern',
      startDate: 'Jan 2025',
      endDate: 'Present',
      description: 'Integrated local execution processing engines using React dashboards, accelerating state updates across document layouts by 30%.'
    }
  ],
  projects: [
    {
      id: 'mock-proj-1',
      name: 'Privacy Matrix Sync Planner',
      technologies: 'Next.js, Python, Tailwind, Ollama Engine',
      description: 'Designed an offline application for processing core documents without cloud validation paths.'
    }
  ],
  skills: ['TypeScript', 'React (Next.js)', 'Java', 'Data Structures & Algorithms', 'Ubuntu Linux'],
education: [
    {
      id: "edu-1",
      institution: "State University",
      degree: "B.S. in Computer Science",
      date: "2025" // <-- Verify this key name is 'date' and not 'year'
    }
  ]
  
};