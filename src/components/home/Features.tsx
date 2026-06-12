// src/components/home/Features.tsx
import React from 'react';
import Container from '@/components/ui/Container';
import { Sparkles, Shield, Cpu, Zap } from 'lucide-react';

export default function Features() {
  const highlights = [
    {
      icon: Sparkles,
      title: "AI Bullet Optimization",
      desc: "Instantly rewrite vague action entries into metrics-driven professional career descriptions."
    },
    {
      icon: Shield,
      title: "100% Privacy-Contained",
      desc: "Processes everything locally on device. Your career records, text history, and metrics never touch external clouds."
    },
    {
      icon: Cpu,
      title: "ATS-Scannable Architecture",
      desc: "Clean structural layouts built exactly to match parse patterns used by high-volume corporate tracking tools."
    },
    {
      icon: Zap,
      title: "Zero Formatting Hassle",
      desc: "Switch styles or update positions with single clicks. The engine realigns spacing metrics flawlessly."
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 border-y border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Engineered to overcome application barriers
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            Stop fighting with word processor margins. Let local hardware models compute high-impact text.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-xl w-fit mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}