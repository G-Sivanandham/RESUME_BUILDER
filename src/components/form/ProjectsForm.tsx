'use client';

import React from 'react';
import { useResumeData } from '@/context/ResumeContext';

export default function ProjectsForm() {
  const { resumeData, setResumeData } = useResumeData();

  const updateProject = (index: number, field: string, value: string) => {
    setResumeData((prev: any) => {
      const updatedProjects = [...(prev?.projects || [])];
      updatedProjects[index] = { ...updatedProjects[index], [field]: value };
      return { ...prev, projects: updatedProjects };
    });
  };

  const deleteProject = (indexToRemove: number) => {
    setResumeData((prev: any) => ({
      ...prev,
      projects: (prev?.projects || []).filter((_: any, idx: number) => idx !== indexToRemove)
    }));
  };

  const addProject = () => {
    setResumeData((prev: any) => ({
      ...prev,
      projects: [
        ...(prev?.projects || []),
        { id: crypto.randomUUID(), name: '', role: '', description: '' }
      ]
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center border-b border-slate-100 pb-2">
        <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1.5">
          🚀 Projects & Applications
        </h3>
        <button
          type="button"
          onClick={addProject}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
        >
          + Add Project
        </button>
      </div>

      <div className="space-y-4">
        {(resumeData?.projects || []).map((item: any, index: number) => (
          /* FIX: Using item.id with a fallback to the loop index guarantees a unique key identifier */
          <div 
            key={item.id || `project-node-${index}`} 
            className="bg-slate-50/60 border border-slate-200 rounded-xl p-5 space-y-4 relative group transition-all hover:border-slate-300"
          >
            {/* Delete Trigger Action */}
            <button 
              type="button"
              onClick={() => deleteProject(index)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-red-600 transition-colors cursor-pointer text-xs font-bold"
            >
              Remove
            </button>

            {/* Inputs Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 tracking-wide">Project Name</label>
                <input 
                  type="text" 
                  value={item.name || ''} 
                  onChange={(e) => updateProject(index, 'name', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all"
                  placeholder="e.g. ResuMake.AI" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 tracking-wide">Technologies Used</label>
                <input 
                  type="text" 
                  value={item.role || item.technologies || ''} 
                  onChange={(e) => updateProject(index, 'role', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all"
                  placeholder="e.g. Next.js, TypeScript, Ollama" 
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 tracking-wide">Description / Key Contributions</label>
              <textarea 
                rows={3}
                value={item.description || ''} 
                onChange={(e) => updateProject(index, 'description', e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all resize-none"
                placeholder="Describe your architecture performance metrics and execution workflow..." 
              />
            </div>
          </div>
        ))}

        {(resumeData?.projects || []).length === 0 && (
          <p className="text-xs text-slate-400 text-center py-4 italic bg-slate-50/40 rounded-xl border border-dashed border-slate-200">
            No projects added yet. Click Add Project or use local AI to populate records.
          </p>
        )}
      </div>
    </div>
  );
}