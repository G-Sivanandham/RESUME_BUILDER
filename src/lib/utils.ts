// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Resolves and collapses redundant or overlapping Tailwind class combinations safely
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}