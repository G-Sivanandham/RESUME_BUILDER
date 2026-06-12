import React from 'react';
import Link from 'next/link';

const TEMPLATES_LIST = [
  {
    id: 'ats',
    name: 'Classic ATS Minimalist',
    desc: 'Single-column layout with bold section dividers. Optimized to clear automated tracking filters effortlessly.',
  },
  {
    id: 'executive',
    name: 'Executive Split-Column',
    desc: 'An elegant asymmetrical grid with a dedicated left-hand column for profile details and skills.',
  },
  {
    id: 'modern',
    name: 'Creative Modern Block',
    desc: 'Features a high-contrast dark banner for your name and title block, with rounded accent containers.',
  },
  {
    id: 'academic',
    name: 'Academic Ledger (Serif)',
    desc: 'A formal layout utilizing elegant Serif typography with dual horizontal rules, perfect for dense records.',
  },
  {
    id: 'tech',
    name: 'Tech High-Density',
    desc: 'An ultra-compact developer layout using terminal-inspired dividers (//) to fit maximum project metrics.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      
      {/* Hero Header Section */}
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-12 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-wider">
          🚀 Instant Resume Builder
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-950 max-w-2xl mx-auto leading-tight">
          Build a Standout Resume in <span className="text-indigo-600">Real Time</span>
        </h1>
        <p className="text-sm md:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
          Free, open-source, and highly interactive. Your personal data stays safely on your device with our instant client-side rendering engines.
        </p>
        <div className="pt-4">
          <Link 
            href="/resume?template=ats"
            className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer transform active:scale-95"
          >
            Open Live Workspace Canvas
          </Link>
        </div>
      </header>

      {/* TEMPLATE SELECTION GRID */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-t border-slate-200/60">
        <div className="text-xs font-bold font-mono tracking-widest text-indigo-600 uppercase mb-6">
          // Select a Baseline Template Layout
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES_LIST.map((tpl) => (
            <div 
              key={tpl.id} 
              className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group hover:border-slate-300"
            >
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {tpl.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {tpl.desc}
                </p>
              </div>
              
              <div className="pt-6 border-t border-slate-50 mt-4">
                <Link 
                  href={`/resume?template=${tpl.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  Use layout blueprint <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}