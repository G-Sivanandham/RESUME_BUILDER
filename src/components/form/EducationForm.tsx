// src/components/form/EducationForm.tsx
'use client';

import React from 'react';
import { useResumeData } from '@/context/ResumeContext';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { EducationItem } from '@/types/resume';

export default function EducationForm() {
  const { resumeData, updateSection } = useResumeData();

  const addEducation = () => {
    const newItem: EducationItem = {
      id: crypto.randomUUID(),
      institution: '',
      degree: '',
      date: ''
    };
    updateSection('education', [...resumeData.education, newItem]);
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    const updated = resumeData.education.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateSection('education', updated);
  };

  const deleteEducation = (id: string) => {
    updateSection('education', resumeData.education.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
          <GraduationCap className="h-4 w-4" /> Academic History
        </div>
        <button 
          onClick={addEducation} 
          className="text-xs bg-slate-900 hover:bg-slate-800 text-indigo-400 border border-slate-800 px-2.5 py-1.5 rounded-lg flex items-center gap-1 font-medium transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" /> Add Education
        </button>
      </div>

      {resumeData.education.length === 0 && (
        <p className="text-xs text-slate-600 italic pl-1">No education histories added yet.</p>
      )}

      {resumeData.education.map((item) => (
        <div key={item.id} className="bg-slate-900/40 border border-slate-900 rounded-xl p-4 space-y-3 relative">
          <button 
            onClick={() => deleteEducation(item.id)} 
            className="absolute top-4 right-4 text-slate-600 hover:text-rose-400 transition cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pr-6">
            <input 
              type="text" placeholder="University / School" value={item.institution}
              onChange={(e) => updateEducation(item.id, 'institution', e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 col-span-1 sm:col-span-1"
            />
            <input 
              type="text" placeholder="Degree (e.g. B.S. Computer Science)" value={item.degree}
              onChange={(e) => updateEducation(item.id, 'degree', e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 col-span-1 sm:col-span-1"
            />
            <input 
              type="text" placeholder="Graduation Year (e.g. 2025)" value={item.date}
              onChange={(e) => updateEducation(item.id, 'date', e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 col-span-1 sm:col-span-1"
            />
          </div>
        </div>
      ))}
    </div>
  );
}