'use client';

import React, { useState, useEffect } from 'react';
import { useResumeData } from '@/context/ResumeContext';

export default function ResumePreview() {
  const { resumeData } = useResumeData();
  const { personalInfo, experience, projects, skills, education, targetRole } = resumeData;
  
  // Local state to track layout updates instantly across re-renders
  const [activeTemplate, setActiveTemplate] = useState('classic-ats');

  // Hard intercept the URL window state on initial mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const templateParam = params.get('template');
      if (templateParam) {
        setActiveTemplate(templateParam);
      }
    }
  }, []);

  // Updates the visual canvas layout and window state tracking history safely
  const handleTabChange = (templateId: string) => {
    setActiveTemplate(templateId);
    if (typeof window !== 'undefined') {
      const newUrl = `${window.location.pathname}?template=${templateId}`;
      window.history.pushState({ path: newUrl }, '', newUrl);
    }
  };

  const structureTabs = [
    { id: 'classic-ats', keyLabel: '1. Classic ATS' },
    { id: 'executive', keyLabel: '2. Executive Split' },
    { id: 'creative', keyLabel: '3. Creative Banner' },
    { id: 'academic', keyLabel: '4. Academic Serif' },
    { id: 'compact', keyLabel: '5. Tech Compact' },
  ];

  return (
    <div className="w-full text-slate-900 text-left select-text antialiased space-y-6">
        
        {/* =======================================================================
            🛠️ THE WORKSPACE HEADER STRUCTURE MATRIX TOGGLES
           ======================================================================= */}
        <div className="bg-slate-950 text-slate-200 p-3 rounded-xl shadow-inner border border-slate-900 no-print">
          <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase block mb-2 px-1">
            Structure Matrix Controller
          </span>
          <div className="flex flex-wrap gap-1.5">
            {structureTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTemplate === tab.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/40'
                }`}
              >
                {tab.keyLabel}
              </button>
            ))}
          </div>
        </div>

        {/* =======================================================================
            TEMPLATE 1: CLASSIC ATS MINIMALIST (Standard Single Column Architecture)
           ======================================================================= */}
        {activeTemplate === 'classic-ats' && (
          <div className="space-y-5 font-sans p-2">
            <header className="border-b-2 border-slate-800 pb-2 text-center">
              <h1 className="text-2xl font-bold tracking-tight uppercase text-slate-900">{personalInfo?.fullName || 'SIVA KUMAR'}</h1>
              <p className="text-xs font-semibold tracking-widest text-indigo-700 uppercase mt-1">{targetRole || 'FULL STACK ENGINEER'}</p>
              <div className="text-[10px] text-slate-600 space-x-2 mt-1.5 font-medium">
                <span>{personalInfo?.email || 'siva@example.com'}</span>
                {personalInfo?.location && <span>• {personalInfo.location}</span>}
              </div>
            </header>
            
            {skills && skills.length > 0 && (
              <section className="text-xs">
                <h2 className="font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5 mb-1.5">Technical Skills</h2>
                <p className="text-[11px] text-slate-700"><strong className="font-semibold text-slate-900">Core Technologies:</strong> {skills.join(', ')}</p>
              </section>
            )}

            {experience && experience.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5">Professional Experience</h2>
                <div className="space-y-3">
                  {experience.map((item) => (
                    <div key={item.id} className="text-xs">
                      <div className="flex justify-between items-baseline font-semibold text-slate-900">
                        <span>{item.position}</span>
                        <span className="text-[10px] font-medium text-slate-500">{item.startDate} — {item.endDate}</span>
                      </div>
                      <div className="text-[11px] italic text-slate-600 font-medium">{item.company}</div>
                      {item.description && <p className="mt-1 text-[11px] text-slate-700 leading-relaxed pl-3 border-l border-slate-200">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects && projects.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5">Projects & Architectures</h2>
                <div className="space-y-2.5">
                  {projects.map((item) => (
                    <div key={item.id} className="text-xs">
                      <div className="flex justify-between items-baseline font-semibold text-slate-900">
                        <span>{item.name}</span>
                        <span className="text-[10px] font-medium text-indigo-700 italic">{item.technologies}</span>
                      </div>
                      {item.description && <p className="mt-1 text-[11px] text-slate-700 leading-relaxed pl-3 border-l border-slate-200">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {education && education.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-300 pb-0.5">Education</h2>
                <div className="space-y-1.5">
                  {education.map((edu) => (
                    <div key={edu.id} className="text-xs flex justify-between items-baseline">
                      <div>
                        <span className="font-semibold text-slate-900">{edu.institution}</span>
                        {edu.degree && <span className="text-slate-600 text-[11px] italic ml-2">— {edu.degree}</span>}
                      </div>
                      <span className="text-[10px] font-medium text-slate-500">{edu.date}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* =======================================================================
            TEMPLATE 2: EXECUTIVE SPLIT (True Structural Two-Column Grid Setup)
           ======================================================================= */}
        {activeTemplate === 'executive' && (
          <div className="grid grid-cols-3 gap-6 font-sans p-2">
            {/* Left Column Sidebar */}
            <div className="col-span-1 border-r border-slate-200 pr-5 space-y-5">
              <div>
                <h1 className="text-xl font-bold uppercase tracking-tight text-slate-900 leading-tight">{personalInfo?.fullName || 'SIVA KUMAR'}</h1>
                <p className="text-[9px] font-bold text-indigo-600 uppercase mt-1 tracking-wider">{targetRole || 'FULL STACK ENGINEER'}</p>
              </div>
              
              <div className="text-[10px] text-slate-600 space-y-1.5 pt-3 border-t border-slate-200">
                <div className="font-semibold text-slate-800 uppercase tracking-wider text-[8px] text-indigo-700">Contact Details</div>
                <div className="break-all text-[10px]">{personalInfo?.email}</div>
                <div>{personalInfo?.location}</div>
              </div>

              {skills && skills.length > 0 && (
                <div className="pt-3 border-t border-slate-200">
                  <div className="font-semibold text-slate-800 uppercase tracking-wider text-[8px] mb-2 text-indigo-700">Core Expertise</div>
                  <div className="flex flex-wrap gap-1">
                    {skills.map((s, idx) => (
                      <span key={idx} className="bg-slate-100 border border-slate-200 text-slate-800 text-[9px] px-2 py-0.5 rounded font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {education && education.length > 0 && (
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <div className="font-semibold text-slate-800 uppercase tracking-wider text-[8px] text-indigo-700">Education Background</div>
                  {education.map((edu) => (
                    <div key={edu.id} className="text-[10px] space-y-0.5">
                      <div className="font-bold text-slate-800 leading-tight">{edu.institution}</div>
                      <div className="text-slate-500 italic text-[9px]">{edu.degree}</div>
                      <div className="text-slate-400 font-mono text-[8px]">{edu.date}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Right Main Column */}
            <div className="col-span-2 space-y-5">
              {experience && experience.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1">Professional Experience</h2>
                  {experience.map((item) => (
                    <div key={item.id} className="space-y-1">
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="font-bold text-slate-900">{item.position}</span>
                        <span className="text-[9px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{item.startDate} - {item.endDate}</span>
                      </div>
                      <div className="text-[11px] font-medium text-indigo-700">{item.company}</div>
                      {item.description && <p className="text-[11px] text-slate-600 leading-relaxed text-justify">{item.description}</p>}
                    </div>
                  ))}
                </div>
              )}

              {projects && projects.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-800 pb-1">Technical Framework Deploys</h2>
                  {projects.map((item) => (
                    <div key={item.id} className="space-y-1">
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="font-bold text-slate-900">{item.name}</span>
                        <span className="text-[9px] font-mono text-indigo-600 font-bold uppercase">{item.technologies}</span>
                      </div>
                      {item.description && <p className="text-[11px] text-slate-600 leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =======================================================================
            TEMPLATE 3: CREATIVE BANNER (High Contrast Dark Header Framing layout)
           ======================================================================= */}
        {activeTemplate === 'creative' && (
          <div className="space-y-5 font-sans p-2">
            <header className="bg-slate-950 text-white p-5 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-slate-900 shadow-lg">
              <div>
                <h1 className="text-xl font-black uppercase tracking-wide text-white leading-none">{personalInfo?.fullName || 'SIVA KUMAR'}</h1>
                <p className="text-[10px] text-indigo-400 font-semibold tracking-widest uppercase mt-2">{targetRole || 'FULL STACK ENGINEER'}</p>
              </div>
              <div className="text-left sm:text-right text-[10px] text-slate-400 space-y-0.5 font-mono bg-slate-900 p-2 rounded-lg border border-slate-800">
                <div>{personalInfo?.email}</div>
                <div>{personalInfo?.location}</div>
              </div>
            </header>
            
            {skills && skills.length > 0 && (
              <section className="bg-indigo-50/60 p-3 rounded-xl border border-indigo-100 text-xs">
                <span className="font-bold text-indigo-950 uppercase tracking-wider block mb-1 text-[9px]">Active Engine Core Stack</span>
                <p className="text-[11px] text-slate-700 font-medium">{skills.join('  •  ')}</p>
              </section>
            )}

            {experience && experience.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 bg-slate-100 px-2 py-1 rounded border-l-4 border-indigo-600">Employment Logs</h2>
                <div className="space-y-4 pl-1">
                  {experience.map((item) => (
                    <div key={item.id} className="text-xs relative pl-4 border-l border-slate-200">
                      <div className="flex justify-between items-baseline font-bold text-slate-900">
                        <span className="text-sm font-bold text-indigo-950">{item.position}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{item.startDate} — {item.endDate}</span>
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">{item.company}</div>
                      {item.description && <p className="text-slate-600 mt-1 leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects && projects.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 bg-slate-100 px-2 py-1 rounded border-l-4 border-indigo-600">Built Architectures</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((item) => (
                    <div key={item.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200/60 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs">{item.name}</h4>
                        <p className="text-[11px] text-slate-600 mt-1">{item.description}</p>
                      </div>
                      <span className="text-[9px] text-indigo-600 font-mono mt-2 block font-semibold">{item.technologies}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {education && education.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-900 bg-slate-100 px-2 py-1 rounded border-l-4 border-indigo-600">Education</h2>
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs flex justify-between items-center bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                    <div>
                      <div className="font-bold text-slate-900">{edu.institution}</div>
                      <div className="text-slate-500 text-[11px] italic">{edu.degree}</div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{edu.date}</span>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {/* =======================================================================
            TEMPLATE 4: ACADEMIC SERIF (Formal Elegant Layout with Double Horizontal Rules)
           ======================================================================= */}
        {activeTemplate === 'academic' && (
          <div className="space-y-5 font-serif px-2">
            <header className="text-center space-y-1">
              <h1 className="text-2xl font-normal tracking-wide text-slate-900">{personalInfo?.fullName || 'SIVA KUMAR'}</h1>
              <div className="text-[10px] italic text-slate-600 space-x-3 justify-center flex">
                <span>{personalInfo?.email}</span>
                <span>{personalInfo?.location}</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-800 border-y-2 border-double border-slate-800 py-1.5 mt-3">{targetRole || 'FULL STACK ENGINEER'}</p>
            </header>
            
            {skills && skills.length > 0 && (
              <section className="space-y-1 text-xs">
                <h2 className="font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 italic text-[11px]">Field Expertise Core</h2>
                <p className="text-[11px] text-slate-800 font-sans leading-relaxed">{skills.join(', ')}</p>
              </section>
            )}

            {experience && experience.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 italic text-[11px]">Appointments Log</h2>
                <div className="space-y-3.5">
                  {experience.map((item) => (
                    <div key={item.id} className="text-xs space-y-0.5">
                      <div className="flex justify-between font-bold text-slate-950">
                        <span>{item.position} — {item.company}</span>
                        <span className="font-normal italic text-[11px]">{item.startDate} — {item.endDate}</span>
                      </div>
                      {item.description && <p className="text-slate-700 font-sans text-[11px] text-justify mt-1 leading-relaxed">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects && projects.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 italic text-[11px]">Research & Implementations</h2>
                <div className="space-y-3">
                  {projects.map((item) => (
                    <div key={item.id} className="text-xs space-y-0.5">
                      <div className="flex justify-between font-bold text-slate-950">
                        <span>{item.name}</span>
                        <span className="font-mono text-[10px] text-slate-500 font-normal">{item.technologies}</span>
                      </div>
                      <p className="text-slate-700 font-sans text-[11px] mt-1">{item.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {education && education.length > 0 && (
              <section className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 italic text-[11px]">Institutional Education</h2>
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs flex justify-between items-baseline">
                    <div>
                      <span className="font-bold text-slate-950">{edu.institution}</span>
                      <span className="text-slate-600 ml-2 italic">— {edu.degree}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">{edu.date}</span>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        {/* =======================================================================
            TEMPLATE 5: TECH COMPACT (Ultra High Density Terminal Monospace Log)
           ======================================================================= */}
        {activeTemplate === 'compact' && (
          <div className="space-y-4 text-[11px] font-mono tracking-tight text-slate-900 p-2">
            <header className="flex justify-between items-end border-b border-slate-900 pb-2">
              <div>
                <h1 className="text-lg font-black text-slate-900 uppercase leading-none">{personalInfo?.fullName || 'SIVA KUMAR'}</h1>
                <p className="text-[10px] text-indigo-700 font-bold uppercase mt-0.5">&gt; {targetRole || 'FULL STACK ENGINEER'}</p>
              </div>
              <div className="text-right text-[9px] text-slate-500">
                <div>{personalInfo?.email} // {personalInfo?.location}</div>
              </div>
            </header>

            {skills && skills.length > 0 && (
              <div>
                <div className="font-bold text-slate-950 uppercase text-[9px]">// CORE_STACK:</div>
                <p className="text-slate-700 pl-2 mt-0.5">{skills.join(', ')}</p>
              </div>
            )}

            {experience && experience.length > 0 && (
              <div className="space-y-1">
                <div className="font-bold text-slate-950 uppercase text-[9px]">// EXPERIENCE_LOG:</div>
                <div className="space-y-2 mt-1">
                  {experience.map((item) => (
                    <div key={item.id} className="pl-2">
                      <div className="font-bold text-slate-800 flex justify-between">
                        <span>* {item.position} @ {item.company}</span>
                        <span className="text-slate-400 text-[9px]">[{item.startDate} - {item.endDate}]</span>
                      </div>
                      {item.description && <p className="text-[10px] text-slate-600 font-sans pl-2 border-l border-slate-200 mt-0.5">{item.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {projects && projects.length > 0 && (
              <div className="space-y-1">
                <div className="font-bold text-slate-950 uppercase text-[9px]">// DEPLOYED_PROJS:</div>
                <div className="space-y-2 mt-1">
                  {projects.map((item) => (
                    <div key={item.id} className="pl-2">
                      <div className="font-bold text-slate-800 flex justify-between">
                        <span>* {item.name}</span>
                        <span className="text-indigo-600 text-[9px] font-mono">{item.technologies}</span>
                      </div>
                      <p className="text-[10px] text-slate-600 font-sans pl-2 border-l border-slate-200 mt-0.5">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {education && education.length > 0 && (
              <div className="space-y-1">
                <div className="font-bold text-slate-950 uppercase text-[9px]">// ACADEMIC_RECORDS:</div>
                {education.map((edu) => (
                  <div key={edu.id} className="pl-2 flex justify-between items-baseline text-[10px]">
                    <span className="text-slate-800 font-bold">- {edu.institution} ({edu.degree})</span>
                    <span className="text-slate-400 text-[9px]">{edu.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

    </div>
  );
}