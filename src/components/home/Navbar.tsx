// src/components/home/Navbar.tsx
import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        {/* Branding Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
            <FileText className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            ResuMake<span className="text-indigo-600">.AI</span>
          </span>
        </Link>

        {/* Desktop Anchor Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-indigo-600 transition">Features</a>
          <a href="#preview" className="hover:text-indigo-600 transition">Live Showcase</a>
          <Link href="/templates" className="hover:text-indigo-600 transition">Templates</Link>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          <Link href="/signin" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">
            Sign In
          </Link>
          <Link href="/resume">
            <Button size="sm">Launch App</Button>
          </Link>
        </div>
      </Container>
    </nav>
  );
}