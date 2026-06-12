'use client';

import React from 'react';
import TemplateCard from './TemplateCard';

const availableTemplates = [
  { id: 'classic-ats', name: '1. Classic ATS Minimalist', description: 'Single-column layout with bold section dividers. Optimized to clear automated tracking filters effortlessly.' },
  { id: 'executive', name: '2. Executive Split-Column', description: 'An elegant asymmetrical grid with a dedicated left-hand column for profile details, skills, and academic history.' },
  { id: 'creative', name: '3. Creative Modern Block', description: 'Features a high-contrast dark banner for your name and title block, with rounded accent containers for technologies.' },
  { id: 'academic', name: '4. Academic Ledger (Serif)', description: 'A formal layout utilizing elegant Serif typography with dual horizontal rules, perfect for dense engineering records.' },
  { id: 'compact', name: '5. Tech High-Density', description: 'An ultra-compact developer layout using terminal-inspired dividers (//) to fit maximum project metrics on a single sheet.' }
];

export default function TemplateGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {availableTemplates.map((template) => (
        <TemplateCard 
          key={template.id}
          id={template.id}
          name={template.name}
          description={template.description}
        />
      ))}
    </div>
  );
}