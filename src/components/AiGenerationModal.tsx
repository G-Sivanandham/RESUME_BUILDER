'use client';

import React, { useState } from 'react';

interface AiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerationComplete: (aiData: any) => void;
}

export default function AiGenerationModal({ isOpen, onClose, onGenerationComplete }: AiModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    targetRole: '',
    rawExperience: '',
    rawProjects: '',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) throw new Error('Generation failed');
      const optimizedData = await res.json();
      
      onGenerationComplete(optimizedData);
      onClose();
    } catch (err) {
      alert('Could not connect to your local Ollama node. Verify "ollama serve" is actively running on port 11434 in your laptop terminal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        <header className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <span>✨</span> Create Using Local AI Engine
            </h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer">✕</button>
        </header>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Full Name</label>
              <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 text-xs focus:outline-indigo-600" placeholder="e.g. Siva" />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Target Role</label>
              <input type="text" required value={formData.targetRole} onChange={e => setFormData({...formData, targetRole: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 text-xs focus:outline-indigo-600" placeholder="e.g. Software Engineer Intern" />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Specialization Focus</label>
            <input type="text" required value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-900 text-xs focus:outline-indigo-600" placeholder="e.g. Computer Science and Engineering" />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Raw Work History / Experiences</label>
            <textarea rows={3} required value={formData.rawExperience} onChange={e => setFormData({...formData, rawExperience: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-800 font-mono text-[11px] focus:outline-indigo-600" placeholder="Roughly describe your work or training history..." />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Raw Project Records & Stacks Used</label>
            <textarea rows={3} required value={formData.rawProjects} onChange={e => setFormData({...formData, rawProjects: e.target.value})} className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 text-slate-800 font-mono text-[11px] focus:outline-indigo-600" placeholder="Describe projects built (e.g., offline travel planner with python and streamlit)..." />
          </div>

          <footer className="pt-4 border-t border-slate-100 flex justify-end gap-3 bg-white">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-500 hover:bg-slate-50 cursor-pointer">Cancel</button>
            <button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2 rounded-xl transition-all disabled:bg-slate-400 flex items-center gap-2 cursor-pointer">
              {loading ? 'Processing on local hardware...' : 'Generate with Ollama'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}