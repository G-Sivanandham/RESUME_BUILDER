// src/components/home/CTA.tsx
import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export default function CTA() {
  return (
    <section className="bg-white py-20 text-center">
      <Container className="max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Ready to design an outstanding resume?
        </h2>
        <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto">
          Take control of your job search data. Build a highly clean resume template completely offline.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/resume">
            <Button size="lg" className="px-8 shadow-xl shadow-indigo-100">
              Open Builder Workspace
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}