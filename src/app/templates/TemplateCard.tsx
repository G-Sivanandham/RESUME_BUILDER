'use client';

import React from 'react';
import Link from 'next/link';

interface TemplateCardProps {
  id: string;
  name: string;
  description: string;
}

export default function TemplateCard({ id, name, description }: TemplateCardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/40 transition-all shadow-xl">
      <div className="space-y-2">
        <h3 className="font-bold text-base text-slate-100">{name}</h3>
        <p className="text-xs text-slate-400 leading-relaxed">{description}</p>
      </div>

      <div className="pt-6 mt-6 border-t border-slate-800/60">
        <Link 
          href={`/resume?template=${id}`}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition-all text-center block cursor-pointer"
        >
          Use This Template
        </Link>
      </div>
    </div>
  );
}