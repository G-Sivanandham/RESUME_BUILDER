// src/components/ui/Button.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md', 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold transition focus:outline-none disabled:opacity-50 active:scale-[0.98]",
        // Variant Styles mappings
        variant === 'primary' && "bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm",
        variant === 'outline' && "bg-transparent border border-slate-300 text-slate-700 hover:bg-slate-50",
        variant === 'ghost' && "bg-transparent text-slate-400 hover:bg-slate-800 hover:text-white",
        // Sizes scales mapping
        size === 'sm' && "px-3 py-1.5 text-xs",
        size === 'md' && "px-4.5 py-2 text-sm",
        size === 'lg' && "px-6 py-3 text-base",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}