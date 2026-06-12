// src/app/signin/page.tsx
import React from 'react';
import Link from 'next/link';

export default function SignIn() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-md text-center">
        <h2 className="text-xl font-bold mb-2">Access Secure Matrix</h2>
        <p className="text-sm text-slate-400 mb-6">Initialize local operational access tokens</p>
        <Link href="/resume" className="block w-full bg-indigo-600 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-500 transition">
          Bypass Authentication (Sandbox Mode)
        </Link>
      </div>
    </div>
  );
}