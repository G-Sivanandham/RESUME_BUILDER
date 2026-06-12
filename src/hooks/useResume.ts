// hooks/useResume.ts
import { useState } from 'react';
import { ResumeData } from '@/types/resume';

const initialFormState: ResumeData = {
  personalInfo: { fullName: '', email: '', phone: '', location: '', website: '' },
  experience: [],
  skills: [],
  projects: [],
  education: [],
  targetRole: ''
};

export function useResume() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialFormState);
  const [isGenerating, setIsGenerating] = useState(false);

  // Deep update fields cleanly using type pathways
  const updateField = (section: keyof ResumeData, value: any) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: value,
    }));
  };

  // Triggers your app/api/generate endpoint to talk to Ollama
  const optimizeBulletPoints = async (experienceId: string, currentText: string) => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: currentText, role: resumeData.targetRole }),
      });
      const result = await response.json();
      // Handle setting optimized string into state tree here
    } catch (error) {
      console.error("AI Generation Failure:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return { resumeData, updateField, isGenerating, optimizeBulletPoints };
}