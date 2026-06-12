'use client';

import React from 'react';
// 🚀 FIXED: Pointing relatively to the file sitting right next to it in the folder tree
import TemplateGrid from './TemplateGrid';

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <header className="space-y-2">
          <h1 className="text-2xl font-black tracking-tight text-white uppercase">
            Select Your Blueprint Framework
          </h1>
          <p className="text-xs text-slate-400">
            Pick a core layout design framework block to load into your editor canvas workspace environment.
          </p>
        </header>

        <TemplateGrid />
        
      </div>
    </div>
  );
}