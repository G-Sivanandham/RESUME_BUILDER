// src/components/form/ExperienceForm.tsx
'use client';

import React from 'react';
import { useResumeData } from '@/context/ResumeContext';
import { Plus, Trash2, Briefcase, Sparkles } from 'lucide-react';
import { ExperienceItem } from '@/types/resume';

export default function ExperienceForm() {
  const { resumeData, updateSection, isGenerating, setIsGenerating } = useResumeData();

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: ''
    };
    updateSection('experience', [...resumeData.experience, newItem]);
  };

  const updateExperience = (id: string, field: keyof ExperienceItem, value: string) => {
    const updated = resumeData.experience.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateSection('experience', updated);
  };

  const deleteExperience = (id: string) => {
    updateSection('experience', resumeData.experience.filter(item => item.id !== id));
  };

  const handleAIAction = async (id: string, rawText: string) => {
    if (!rawText.trim() || isGenerating) return;
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: rawText, role: resumeData.targetRole })
      });
      const data = await response.json();
      if (data.result) {
        updateExperience(id, 'description', data.result);
      }
    } catch (err) {
      console.error("AI Bullet Optimization Error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
          <Briefcase className="h-4 w-4" /> Professional History
        </div>
        <button 
          onClick={addExperience} 
          className="text-xs bg-slate-900 hover:bg-slate-800 text-indigo-400 border border-slate-800 px-2.5 py-1.5 rounded-lg flex items-center gap-1 font-medium transition cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" /> Add Experience
        </button>
      </div>

      {resumeData.experience.map((item) => (
        <div key={item.id} className="bg-slate-900/40 border border-slate-900 rounded-xl p-4 space-y-3 relative">
          <button 
            onClick={() => deleteExperience(item.id)} 
            className="absolute top-4 right-4 text-slate-600 hover:text-rose-400 transition cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-2 gap-3 pr-6">
            <input 
              type="text" placeholder="Company" value={item.company}
              onChange={(e) => updateExperience(item.id, 'company', e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
            <input 
              type="text" placeholder="Role Position" value={item.position}
              onChange={(e) => updateExperience(item.id, 'position', e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
            <input 
              type="text" placeholder="Start Date (e.g. Jan 2024)" value={item.startDate}
              onChange={(e) => updateExperience(item.id, 'startDate', e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
            <input 
              type="text" placeholder="End Date (or Present)" value={item.endDate}
              onChange={(e) => updateExperience(item.id, 'endDate', e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="relative">
            <textarea 
              placeholder="Paste raw bullet details here. Tap the sparkles button to optimize metrics via local AI..." 
              value={item.description}
              onChange={(e) => updateExperience(item.id, 'description', e.target.value)}
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-3 pr-10 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none layout-input"
            />
            <button
              type="button"
              disabled={isGenerating || !item.description}
              onClick={() => handleAIAction(item.id, item.description)}
              className="absolute bottom-3 right-3 p-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-md transition shadow-md shadow-indigo-600/10 cursor-pointer"
              title="Optimize line with Local AI"
            >
              <Sparkles className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin text-indigo-300' : ''}`} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}