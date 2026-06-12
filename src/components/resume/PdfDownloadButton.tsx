'use client';

import React from 'react';

export default function PdfDownloadButton() {
  const handleDownload = () => {
    if (typeof window !== 'undefined') {
      // 🚀 Triggers the native system print layer seamlessly
      window.print();
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition-all shadow-md hover:shadow-emerald-950/20 cursor-pointer no-print"
    >
      <svg 
        className="w-4 h-4" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
      EXPORT PDF
    </button>
  );
}