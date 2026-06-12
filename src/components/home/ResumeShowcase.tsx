// Example setup for your template selection file
'use client';

import React from 'react';
import Link from 'next/link';


import { useRouter } from 'next/navigation';

// Inside your component function...
const router = useRouter();

const handleSelectTemplate = (templateId: string) => {
  // Pass the target route and append the parameterized query data manually
  router.push(`/resume?template=${templateId}`);
};

// Make sure your array configurations contain the explicit string IDs matching our switch statements
const availableTemplates = [
  { id: 'classic-ats', name: 'Classic ATS Minimalist' },
  { id: 'executive', name: 'Executive Split-Column' },
  { id: 'creative', name: 'Creative Modern Accent' },
  { id: 'academic', name: 'Academic Ledger (Serif)' },
  { id: 'compact', name: 'Tech High-Density Log' }
];

export default function ResumeShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
      {availableTemplates.map((tpl) => (
        <div key={tpl.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-100 mb-2">{tpl.name}</h3>
            <p className="text-xs text-slate-400">Click below to load this specific design system layout framework layer.</p>
          </div>
          
          <div className="mt-6 pt-4 border-t border-slate-800/60">
            {/* 🚀 CRITICAL ROUTER FIX: Force standard string interpolation inside your href */}
            <Link href={`/resume?template=${tpl.id}`}>
              <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition-all cursor-pointer">
                Use This Template
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}