// src/app/saved/page.tsx
import React from 'react';
import Sidebar from '@/components/dashboard/Sidebar';

export default function SavedPage() {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      <Sidebar activePage="saved" />
      <div className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-2">Local File Ledger</h1>
        <p className="text-slate-400 text-sm">Review active resume blueprints saved inside tracking cache memory arrays.</p>
        <div className="mt-8 border border-dashed border-slate-800 rounded-2xl p-12 text-center text-slate-600 text-sm">
          Active data caches are synchronized safely inside local storage configurations.
        </div>
      </div>
    </div>
  );
}