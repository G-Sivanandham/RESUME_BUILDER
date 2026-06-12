import React from 'react';
import { ResumeProvider } from '@/context/ResumeContext';
import './globals.css';

export const metadata = {
  title: 'ResuMake.AI - Privacy-First Resume Builder',
  description: 'Design resumes locally offline',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ResumeProvider>
          {children}
        </ResumeProvider>
      </body>
    </html>
  );
}