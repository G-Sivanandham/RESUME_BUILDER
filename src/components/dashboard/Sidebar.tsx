// src/components/dashboard/Sidebar.tsx
import React from 'react';
import Link from 'next/link';
import { FileText, Layers, Bookmark, Settings, ShieldCheck } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  activePage: 'resume' | 'templates' | 'saved' | 'settings';
}

export default function Sidebar({ activePage }: SidebarProps) {
  const menuItems = [
    { id: 'resume', label: 'AI Builder', icon: FileText, path: '/resume' },
    { id: 'templates', label: 'Templates', icon: Layers, path: '/templates' },
    { id: 'saved', label: 'Saved Drafts', icon: Bookmark, path: '/saved' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-full bg-slate-900 border-r border-slate-800 text-slate-400 p-4">
      {/* Platform Branding Title block */}
      <div className="flex items-center gap-2.5 px-2 py-4 mb-6 border-b border-slate-800/60">
        <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
          <FileText className="h-5 w-5" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white">
          ResuMake<span className="text-indigo-500">.AI</span>
        </span>
      </div>

      {/* Main Internal Navigation Grid */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <Link 
              key={item.id} 
              href={item.path}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition group",
                isActive ? "bg-indigo-600 text-white" : "hover:bg-slate-800 hover:text-slate-200"
              )}
            >
              <Icon className={clsx("h-4 w-4", isActive ? "text-white" : "text-slate-500 group-hover:text-indigo-400")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Privacy Infrastructure Health Tracker */}
      <div className="mt-auto bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 text-xs space-y-2">
        <div className="flex items-center gap-2 font-semibold text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
          Local Node Secure
        </div>
        <p className="text-slate-500 leading-normal">
          Data loop contained offline. Sync operations bypass remote analytic listeners.
        </p>
      </div>
    </aside>
  );
}