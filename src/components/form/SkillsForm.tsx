
'use client';

import React, { useState } from 'react';
import { useResumeData } from '@/context/ResumeContext';
import { Plus, X, Award } from 'lucide-react';

export default function SkillsForm() {
  const { resumeData, updateSection } = useResumeData();
  const [newSkill, setNewSkill] = useState('');

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim() || resumeData.skills.includes(newSkill.trim())) return;
    updateSection('skills', [...resumeData.skills, newSkill.trim()]);
    setNewSkill('');
  };

  const removeSkill = (skillToRemove: string) => {
    updateSection('skills', resumeData.skills.filter(s => s !== skillToRemove));
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
        <Award className="h-4 w-4" /> Core Technologies & Skills
      </div>
      
      <form onSubmit={addSkill} className="flex gap-2">
        <input 
          type="text" 
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="e.g. Next.js, Python, Docker" 
          className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
        />
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {resumeData.skills.length === 0 && (
          <p className="text-xs text-slate-600 italic">No skills cataloged yet.</p>
        )}
        {resumeData.skills.map((skill) => (
          <span key={skill} className="inline-flex items-center gap-1 bg-slate-800 text-slate-200 border border-slate-700/60 text-xs px-2.5 py-1 rounded-md">
            {skill}
            <button type="button" onClick={() => removeSkill(skill)} className="text-slate-500 hover:text-rose-400 transition">
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}