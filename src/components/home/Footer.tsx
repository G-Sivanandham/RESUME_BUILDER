// src/components/home/Footer.tsx
import React from 'react';
import Container from '@/components/ui/Container';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8 text-slate-500 text-sm">
      <Container className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>© 2026 ResuMake.AI. Secured Offline Processing Node.</div>
        <div className="flex gap-6 text-xs text-slate-400">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
        </div>
      </Container>
    </footer>
  );
}