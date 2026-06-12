// components/home/Hero.tsx
import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-white to-slate-50">
      <Container className="text-center relative z-10">
        {/* Tiny Feature Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-semibold text-indigo-700 mb-6 animate-fade-in">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Privacy-First Offline AI Processing</span>
        </div>

        {/* Main H1 Hook */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
          Land more interviews with a resume built by{' '}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Local AI
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Stop struggling with layout formatting. Paste your raw work history, provide your target job role, and generate an ATS-optimized PDF instantly.
        </p>

        {/* Core CTA Actions */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link href="/signup" className="w-full sm:w-auto">
            <Button size="lg" className="w-full gap-2 shadow-lg shadow-indigo-100">
              <span>Create Resume Free</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/templates" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full">
              Explore Templates
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}