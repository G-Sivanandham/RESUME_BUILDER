// src/components/form/ResumeForm.tsx Additions
'use client';

import React from 'react';
import { useResumeData } from '@/context/ResumeContext';
import ExperienceForm from './ExperienceForm';
import ProjectsForm from './ProjectsForm';
import SkillsForm from './SkillsForm';
import EducationForm from './EducationForm'; // <-- 1. Import the new component
import { User, Target } from 'lucide-react';

export default function ResumeForm() {
  const { resumeData, updateSection } = useResumeData();

  const handlePersonalChange = (field: string, value: string) => {
    updateSection('personalInfo', { ...resumeData.personalInfo, [field]: value });
  };

  return (
    <div className="space-y-8">
      {/* Target Focus Setup Section */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
          <Target className="h-4 w-4" /> Core Optimization Target
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Target Job Title</label>
          <input 
            type="text" value={resumeData.targetRole}
            onChange={(e) => updateSection('targetRole', e.target.value)}
            placeholder="e.g. Full Stack Engineer" 
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-600 transition"
          />
        </div>
      </div>

      {/* Personal Bio-Data Node Section */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
          <User className="h-4 w-4" /> Personal Coordinates
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
            <input 
              type="text" value={resumeData.personalInfo.fullName}
              onChange={(e) => handlePersonalChange('fullName', e.target.value)}
              placeholder="Your Name" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">Email</label>
            <input 
              type="email" value={resumeData.personalInfo.email}
              onChange={(e) => handlePersonalChange('email', e.target.value)}
              placeholder="email@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">Location</label>
            <input 
              type="text" value={resumeData.personalInfo.location}
              onChange={(e) => handlePersonalChange('location', e.target.value)}
              placeholder="City, Country" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>
      </div>

      {/* Forms Assembly Matrix */}
      <SkillsForm />
      <ExperienceForm />
      <ProjectsForm />
      <EducationForm /> {/* <-- 2. Rendered clean at the bottom */}
    </div>
  );
}