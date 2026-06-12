// src/components/dashboard/Topbar.tsx
import React from 'react';
import { Loader2, CloudLightning, Eye } from 'lucide-react';

interface TopbarProps {
  isGenerating: boolean;
}

export default function Topbar({ isGenerating }: TopbarProps) {
  return (
    <div className="h-16 w-full bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between px-6 no-print">
      {/* Processing Status Micro-Indicators */}
      <div className="flex items-center gap-3 text-xs font-medium">
        {isGenerating ? (
          <div className="flex items-center gap-2 text-indigo-400 bg-indigo-950/40 border border-indigo-900/50 px-2.5 py-1 rounded-full animate-pulse">
            <Loader2 className="h-3 w-3 animate-spin" />
            Ollama processing compilation layers...
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-slate-500">
            <CloudLightning className="h-3.5 w-3.5 text-amber-500/80" />
            Sandbox Engine Standby
          </div>
        )}
      </div>

      {/* Interface Preview Mode Modals Trigger layout */}
      <div className="flex items-center gap-3">
        <div className="text-[11px] font-medium text-slate-500 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
          Draft Build Auto-Saved
        </div>
      </div>
    </div>
  );
}