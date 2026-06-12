// src/types/resume.ts

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  technologies: string;
  description: string;
}

// Ensure this exact structure matches your form items
export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  date: string; // <-- Make sure this line exists exactly like this
}

export interface ResumeData {
  targetRole: string;
  personalInfo: PersonalInfo;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: string[];
  education: EducationItem[];
  templateId?: string;
}