// src/app/signup/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';

export default function SignUpPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handles authentication routing setups
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 selection:bg-indigo-500/30">
      
      {/* Upper Brand Branding Indicator */}
      <Link href="/" className="mb-8 flex items-center gap-2 text-white font-bold text-xl tracking-tight hover:opacity-90 transition">
        <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-600/20">
          <span className="text-white text-sm font-extrabold">R</span>
        </div>
        ResuMake.<span className="text-indigo-400">AI</span>
      </Link>

      {/* Main Authentication Core Node */}
      <div className="w-full max-w-md bg-slate-900/40 border border-slate-900 rounded-2xl p-8 backdrop-blur-md shadow-2xl relative overflow-hidden before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-gradient-to-r before:from-transparent before:via-indigo-500/40 before:to-transparent">
        
        <div className="space-y-2 mb-6">
          <h2 className="text-2xl font-bold text-white tracking-tight">Create your account</h2>
          <p className="text-slate-400 text-xs">
            Start optimizing your master metrics completely offline.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-600" />
              <input 
                type="email" 
                placeholder="you@example.com" 
                required
                className="w-full bg-slate-950 border border-slate-800/80 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-600" />
              <input 
                type="password" 
                placeholder="••••••••" 
                required
                className="w-full bg-slate-950 border border-slate-800/80 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/10 cursor-pointer group mt-2"
          >
            Create Free Account 
            <ArrowRight className="h-3.5 w-3.5 text-indigo-200 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-900 text-center">
          <p className="text-xs text-slate-500">
            Already have an account?{' '}
            <Link href="/signup" className="text-indigo-400 hover:text-indigo-300 font-medium transition ml-0.5">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Local Node Infrastructure Badge */}
      <div className="mt-6 flex items-center gap-1.5 text-[11px] text-slate-600 bg-slate-900/20 px-3 py-1 rounded-full border border-slate-900/40">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500/70" /> Secured Local Cryptographic Node
      </div>
    </div>
  );
}