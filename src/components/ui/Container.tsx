// components/ui/Container.tsx
import React from 'react';
import { clsx } from 'clsx'; // or use your '@/lib/utils' cn helper if set up

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={clsx('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  );
}