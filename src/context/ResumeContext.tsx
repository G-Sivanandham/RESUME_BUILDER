// src/context/ResumeContext.tsx
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define structural interfaces for TypeScript stability
interface PersonalInfo {
  fullName: string;
  email: string;
  location: string;
}

interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface ProjectItem {
  id: string;
  name: string;
  technologies: string;
  description: string;
}

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  date: string;
}

interface ResumeData {
  templateId: string;
  targetRole: string;
  personalInfo: PersonalInfo;
  skills: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}

interface ResumeContextType {
  resumeData: ResumeData;
  updateSection: (section: string, value: any) => void;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  // CRITICAL: We populate this with sample data array items so that templates can visibly look different right away!
  const [resumeData, setResumeData] = useState<ResumeData>({
    templateId: 'classic-ats',
    targetRole: 'Full Stack Engineer',
    personalInfo: {
      fullName: 'SIVA KUMAR',
      email: 'siva.kumar@example.com',
      location: 'Chennai, India',
    },
    skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Java', 'PostgreSQL'],
    experience: [
      {
        id: 'exp-1',
        position: 'Senior Software Engineer',
        company: 'Nexus Tech Architectures',
        startDate: 'Jan 2024',
        endDate: 'Present',
        description: 'Engineered clean web-application features utilizing Next.js layout structures. Optimized application loading parameters by 40% across client routes.',
      },
      {
        id: 'exp-2',
        position: 'Frontend Developer',
        company: 'Cloud Scale Applications',
        startDate: 'Jun 2022',
        endDate: 'Dec 2023',
        description: 'Built interactive dashboard systems using core component state systems and managed API hooks cleanly.',
      }
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'AI-Driven Travel Framework Planner',
        technologies: 'Python, Streamlit, Ollama Engine',
        description: 'Designed a privacy-focused offline application for generating structured regional travel itineraries using local LLM environments.',
      },
      {
        id: 'proj-2',
        name: 'High-Fidelity Document Scanner Tool',
        technologies: 'React, TypeScript, Vision Models',
        description: 'Developed an elegant workspace layout application optimizing local client canvas systems for high-resolution document processing.',
      }
    ],
    education: [
      {
        id: 'edu-1',
        institution: 'Anna University Campus',
        degree: 'B.E. Computer Science and Engineering',
        date: '2023 — 2027',
      }
    ],
  });

  const updateSection = (section: string, value: any) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: value,
    }));
  };

  return (
    <ResumeContext.Provider value={{ resumeData, updateSection, setResumeData }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResumeData() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResumeData must be utilized inside an active ResumeProvider block');
  }
  return context;
}