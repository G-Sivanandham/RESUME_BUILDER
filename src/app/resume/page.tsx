'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ResumeProvider, useResumeData } from '@/context/ResumeContext';

type TemplateId = 'ats' | 'executive' | 'modern' | 'academic' | 'tech';

function ResumeWorkspaceContent() {
  const searchParams = useSearchParams();
  const { resumeData, setResumeData } = useResumeData();
  const [activeTemplate, setActiveTemplate] = useState<TemplateId>('ats');
  const [skillInput, setSkillInput] = useState('');

  // Sync state with incoming template choice from landing page
  useEffect(() => {
    const templateParam = searchParams.get('template') as TemplateId;
    if (templateParam && ['ats', 'executive', 'modern', 'academic', 'tech'].includes(templateParam)) {
      setActiveTemplate(templateParam);
    }
  }, [searchParams]);

  // ==========================================
  // REAL-TIME MUTATION HANDLERS (INPUTS -> STATE)
  // ==========================================
  const updatePersonalInfo = (field: string, value: string) => {
    setResumeData((prev: any) => ({
      ...prev,
      personalInfo: { ...prev?.personalInfo, [field]: value }
    }));
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillInput.trim()) return;
    setResumeData((prev: any) => ({
      ...prev,
      skills: [...(prev?.skills || []), skillInput.trim()]
    }));
    setSkillInput('');
  };

  const handleRemoveSkill = (indexToRemove: number) => {
    setResumeData((prev: any) => ({
      ...prev,
      skills: (prev?.skills || []).filter((_: any, idx: number) => idx !== indexToRemove)
    }));
  };

  const updateExperience = (index: number, field: string, value: string) => {
    setResumeData((prev: any) => {
      const updated = [...(prev?.experience || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, experience: updated };
    });
  };

  const addExperienceNode = () => {
    setResumeData((prev: any) => ({
      ...prev,
      experience: [...(prev?.experience || []), { id: crypto.randomUUID(), company: '', role: '', duration: '', description: '' }]
    }));
  };

  const removeExperienceNode = (index: number) => {
    setResumeData((prev: any) => ({
      ...prev,
      experience: (prev?.experience || []).filter((_: any, idx: number) => idx !== index)
    }));
  };

  const updateProject = (index: number, field: string, value: string) => {
    setResumeData((prev: any) => {
      const updated = [...(prev?.projects || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, projects: updated };
    });
  };

  const addProjectNode = () => {
    setResumeData((prev: any) => ({
      ...prev,
      projects: [...(prev?.projects || []), { id: crypto.randomUUID(), name: '', technologies: '', description: '' }]
    }));
  };

  const removeProjectNode = (index: number) => {
    setResumeData((prev: any) => ({
      ...prev,
      projects: (prev?.projects || []).filter((_: any, idx: number) => idx !== index)
    }));
  };

  // Safe defaults for real-time live preview
  const pName = (resumeData?.personalInfo as any)?.name || 'SIVA KUMAR';
  const pTitle = (resumeData?.personalInfo as any)?.title || (resumeData?.personalInfo as any)?.targetRole || 'FULL STACK ENGINEER';
  const pEmail = (resumeData?.personalInfo as any)?.email || 'siva.kumar@example.com';
  const pLoc = (resumeData?.personalInfo as any)?.location || 'Chennai, India';
  const displaySkills = resumeData?.skills?.length > 0 ? resumeData.skills : ['Java', 'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'SQL'];
  const displayExp = resumeData?.experience?.length > 0 ? resumeData.experience : [
    { company: 'Tech Corp Systems', role: 'Software Engineering Intern', duration: '2025 - Present', description: 'Developed high-performance UI components using React and streamlined client application layouts.\nOptimized front-end data hooks to significantly minimize rendering latency.' }
  ];
  const displayProj = resumeData?.projects?.length > 0 ? resumeData.projects : [
    { name: 'ResuMake Canvas Dashboard', technologies: 'Next.js, TypeScript, Tailwind', description: 'Built an offline-first responsive web workspace for real-time high-density visual content mapping.' }
  ];

  // ==========================================
  // PREMIUM ATTRACTIVE RENDERING BLUEPRINTS
  // ==========================================

  // 1. Classic ATS Minimalist
  const renderAtsTemplate = () => (
    <div className="space-y-5 text-slate-900 font-sans p-2 print:p-0">
      <div className="border-b-2 border-slate-900 pb-3 text-center space-y-1">
        <h1 className="text-3xl font-extrabold uppercase tracking-tight text-slate-950">{pName}</h1>
        <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{pTitle}</p>
        <div className="text-[11px] text-slate-500 font-medium space-x-3">
          <span>✉️ {pEmail}</span>
          <span>•</span>
          <span>📍 {pLoc}</span>
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5">Technical Expertise</h3>
        <p className="text-xs text-slate-700 leading-relaxed font-medium">{displaySkills.join('  •  ')}</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5">Professional Experience</h3>
        {displayExp.map((exp: any, i: number) => (
          <div key={i} className="space-y-1 break-inside-avoid">
            <div className="flex justify-between items-baseline text-xs">
              <span className="font-bold text-slate-900">{exp.role || 'Position Title'}</span>
              <span className="font-semibold text-slate-600">{exp.company || 'Company'}</span>
            </div>
            {exp.duration && <div className="text-[10px] text-slate-400 font-medium italic">{exp.duration}</div>}
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-950 border-b border-slate-300 pb-0.5">Key Technical Projects</h3>
        {displayProj.map((proj: any, i: number) => (
          <div key={i} className="space-y-0.5 break-inside-avoid">
            <div className="flex justify-between items-baseline text-xs">
              <span className="font-bold text-slate-900">{proj.name || 'Project Name'}</span>
              <span className="text-[10px] bg-slate-100 text-slate-700 font-mono px-2 py-0.5 rounded print:border print:border-slate-200">{proj.technologies || 'Stack'}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{proj.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  // 2. Executive Split-Column
  const renderExecutiveTemplate = () => (
    <div className="grid grid-cols-12 gap-6 font-sans text-slate-900 p-1 print:p-0 print:gap-4">
      <div className="col-span-4 bg-slate-950 text-white p-5 rounded-2xl space-y-6 shadow-sm print:rounded-none print:[print-color-adjust:exact]">
        <div className="space-y-1">
          <h2 className="text-xl font-black uppercase tracking-tight leading-tight">{pName.split(' ')[0]}</h2>
          <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">{pTitle}</p>
        </div>
        <div className="text-[10px] text-slate-300 space-y-2 border-t border-slate-800 pt-4 font-medium">
          <div className="truncate">✉️ {pEmail}</div>
          <div>📍 {pLoc}</div>
        </div>
        <div className="space-y-2 border-t border-slate-800 pt-4">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Inventory</h4>
          <div className="flex flex-wrap gap-1">
            {displaySkills.map((s: string, i: number) => (
              <span key={i} className="text-[9px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-medium text-slate-200">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-8 space-y-5 py-2">
        <div>
          <h1 className="text-2xl font-black text-slate-950 uppercase tracking-tight">{pName}</h1>
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mt-0.5">{pTitle}</p>
        </div>
        
        <div className="space-y-3">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Experience Map</h3>
          {displayExp.map((exp: any, i: number) => (
            <div key={i} className="space-y-1 break-inside-avoid">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-900">{exp.role}</span>
                <span className="text-indigo-600">{exp.company}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1">Featured Production Code</h3>
          {displayProj.map((proj: any, i: number) => (
            <div key={i} className="space-y-1 break-inside-avoid">
              <div className="text-xs font-bold text-slate-900">{proj.name}</div>
              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{proj.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 3. Creative Modern Block
  const renderModernTemplate = () => (
    <div className="space-y-5 font-sans text-slate-800">
      <div className="bg-gradient-to-br from-indigo-700 via-indigo-900 to-slate-950 text-white p-6 rounded-2xl shadow-md relative overflow-hidden print:rounded-none print:[print-color-adjust:exact]">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl" />
        <h1 className="text-3xl font-black tracking-tight uppercase">{pName}</h1>
        <p className="text-xs font-bold tracking-widest text-indigo-300 uppercase mt-1">{pTitle}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-indigo-100/80 mt-4 font-medium pt-2 border-t border-indigo-500/30">
          <span>✉️ {pEmail}</span>
          <span>📍 {pLoc}</span>
        </div>
      </div>

      <div className="space-y-2.5">
        <h4 className="text-xs font-black tracking-widest uppercase text-slate-900 flex items-center gap-2">
          <span className="w-1.5 h-3 bg-indigo-600 rounded-sm" /> Tech Infrastructure
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {displaySkills.map((s: string, i: number) => (
            <span key={i} className="text-xs font-bold bg-indigo-50/60 text-indigo-950 px-3 py-1 rounded-xl border border-indigo-100/70 print:[print-color-adjust:exact]">{s}</span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-black tracking-widest uppercase text-slate-900 flex items-center gap-2">
          <span className="w-1.5 h-3 bg-indigo-600 rounded-sm" /> Track Record
        </h4>
        {displayExp.map((exp: any, i: number) => (
          <div key={i} className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl space-y-1.5 break-inside-avoid print:bg-white print:border-slate-300">
            <div className="flex justify-between items-baseline">
              <span className="text-xs font-bold text-slate-900">{exp.role}</span>
              <span className="text-xs font-black text-indigo-600">{exp.company}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  // 4. Academic Ledger
  const renderAcademicTemplate = () => (
    <div className="space-y-5 font-serif text-slate-950 p-2 print:p-0">
      <div className="text-center space-y-1.5">
        <h1 className="text-3xl font-normal tracking-wide uppercase text-slate-900">{pName}</h1>
        <div className="text-xs italic text-slate-600 tracking-wider font-sans font-bold">{pTitle}</div>
        <div className="text-[11px] text-slate-500 space-x-4 border-t border-b border-slate-200 py-1.5 font-sans font-medium uppercase tracking-widest">
          <span>{pEmail}</span>
          <span>•</span>
          <span>{pLoc}</span>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-l-2 border-slate-800 pl-2">I. Technical Assets</h3>
        <div className="text-xs leading-relaxed italic text-slate-800 pl-2">{displaySkills.join(', ')}</div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-l-2 border-slate-800 pl-2">II. Professional Chronology</h3>
        {displayExp.map((exp: any, i: number) => (
          <div key={i} className="pl-2 space-y-1 break-inside-avoid">
            <div className="flex justify-between items-baseline text-xs">
              <span className="font-bold text-slate-950">{exp.role} — <span className="font-normal italic text-slate-700">{exp.company}</span></span>
              <span className="font-sans text-[10px] text-slate-400 font-bold">{exp.duration}</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  // 5. Tech High-Density
  const renderTechTemplate = () => (
    <div className="space-y-4 font-mono text-xs text-slate-900 bg-slate-50/50 p-4 rounded-xl border border-slate-200 print:bg-white print:p-0 print:border-none">
      <div className="border-b border-dashed border-slate-300 pb-3">
        <div className="text-sm font-bold text-slate-900">const developer = {"{"}</div>
        <div className="pl-4 text-slate-600">
          <div>name: <span className="text-emerald-600">"{pName}"</span>,</div>
          <div>target: <span className="text-emerald-600">"{pTitle}"</span>,</div>
          <div>contact: <span className="text-emerald-600">"{pEmail}"</span>,</div>
          <div>origin: <span className="text-emerald-600">"{pLoc}"</span></div>
        </div>
        <div className="text-slate-900">{"};"}</div>
      </div>

      <div className="space-y-1">
        <div className="font-bold text-indigo-600">export const coreTechStack = [</div>
        <div className="pl-4 text-slate-700 font-medium">
          {displaySkills.map((s: string) => `"${s}"`).join(', ')}
        </div>
        <div className="font-bold text-indigo-600">];</div>
      </div>

      <div className="space-y-3">
        <div className="font-bold text-slate-400">// Production Work History</div>
        {displayExp.map((exp: any, i: number) => (
          <div key={i} className="pl-4 border-l border-indigo-200 space-y-0.5 break-inside-avoid">
            <div className="font-bold text-slate-900">{exp.role} @ <span className="text-indigo-600">{exp.company}</span></div>
            <p className="text-slate-600 text-[11px] leading-relaxed whitespace-pre-line">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased print:bg-white print:min-h-0">
      
      {/* HEADER: Hidden on print */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-40 print:hidden">
        <div className="flex items-center gap-2">
          <span className="font-black text-base tracking-tight text-slate-900">ResuMake</span>
          <span className="text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded-md">Instant Live Sync</span>
        </div>
      </header>

      {/* MAIN CONTAINER: Structural mapping adapts during printing */}
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start print:p-0 print:block">
        
        {/* LEFT COLUMN FIELDS: Hidden on print */}
        <div className="lg:col-span-5 space-y-5 print:hidden">
          <h2 className="text-lg font-black tracking-tight text-slate-950 px-1">Interactive Control Sheet</h2>

          {/* Personal Coordinates */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">// Personal Coordinates</h3>
            <div className="space-y-3">
              <input 
                type="text" 
                value={(resumeData?.personalInfo as any)?.name || ''} 
                onChange={(e) => updatePersonalInfo('name', e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 text-xs focus:outline-none"
                placeholder="Full Name (e.g. Siva Kumar)"
              />
              <input 
                type="text" 
                value={(resumeData?.personalInfo as any)?.title || (resumeData?.personalInfo as any)?.targetRole || ''} 
                onChange={(e) => updatePersonalInfo('title', e.target.value)}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 text-xs focus:outline-none"
                placeholder="Target Job Title (e.g. Full Stack Developer)"
              />
              <div className="grid grid-cols-2 gap-3">
                <input 
                  type="email" 
                  value={(resumeData?.personalInfo as any)?.email || ''} 
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 text-xs focus:outline-none"
                  placeholder="Email Address"
                />
                <input 
                  type="text" 
                  value={(resumeData?.personalInfo as any)?.location || ''} 
                  onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 text-xs focus:outline-none"
                  placeholder="Location (e.g. Chennai)"
                />
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">// Core Tech Stacks</h3>
            <form onSubmit={handleAddSkill} className="flex gap-2">
              <input 
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                className="flex-1 px-3.5 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-900 text-xs focus:outline-none"
                placeholder="Add skill tag (e.g. Java)"
              />
              <button type="submit" className="bg-slate-900 text-white font-bold px-3 rounded-xl text-xs cursor-pointer">+</button>
            </form>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(resumeData?.skills || []).map((skill: string, idx: number) => (
                <span key={idx} className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-slate-200">
                  {skill}
                  <button type="button" onClick={() => handleRemoveSkill(idx)} className="text-slate-400 hover:text-red-600 ml-1 font-bold cursor-pointer">✕</button>
                </span>
              ))}
            </div>
          </section>

          {/* Professional History */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">// Work Experience History</h3>
              <button type="button" onClick={addExperienceNode} className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer">+ Add Work</button>
            </div>
            <div className="space-y-3">
              {(resumeData?.experience || []).map((exp: any, idx: number) => (
                <div key={exp.id || idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5 relative">
                  <button type="button" onClick={() => removeExperienceNode(idx)} className="absolute top-2.5 right-2.5 text-[10px] text-slate-400 hover:text-red-600 font-bold cursor-pointer">Remove</button>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Company/Org" value={exp.company || ''} onChange={(e) => updateExperience(idx, 'company', e.target.value)} className="p-2 border bg-white rounded-lg text-xs" />
                    <input type="text" placeholder="Role Title" value={exp.role || ''} onChange={(e) => updateExperience(idx, 'role', e.target.value)} className="p-2 border bg-white rounded-lg text-xs" />
                  </div>
                  <input type="text" placeholder="Duration (e.g. 2025 - Present)" value={exp.duration || ''} onChange={(e) => updateExperience(idx, 'duration', e.target.value)} className="w-full p-2 border bg-white rounded-lg text-xs" />
                  <textarea placeholder="Contributions/Metrics..." rows={2} value={exp.description || ''} onChange={(e) => updateExperience(idx, 'description', e.target.value)} className="w-full p-2 border bg-white rounded-lg text-xs resize-none" />
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">// Engineering Projects</h3>
              <button type="button" onClick={addProjectNode} className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer">+ Add Project</button>
            </div>
            <div className="space-y-3">
              {(resumeData?.projects || []).map((proj: any, idx: number) => (
                <div key={proj.id || idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5 relative">
                  <button type="button" onClick={() => removeProjectNode(idx)} className="absolute top-2.5 right-2.5 text-[10px] text-slate-400 hover:text-red-600 font-bold cursor-pointer">Remove</button>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" placeholder="Project Name" value={proj.name || ''} onChange={(e) => updateProject(idx, 'name', e.target.value)} className="p-2 border bg-white rounded-lg text-xs" />
                    <input type="text" placeholder="Tech Stack Tags" value={proj.technologies || ''} onChange={(e) => updateProject(idx, 'technologies', e.target.value)} className="p-2 border bg-white rounded-lg text-xs" />
                  </div>
                  <textarea placeholder="Architecture description metrics..." rows={2} value={proj.description || ''} onChange={(e) => updateProject(idx, 'description', e.target.value)} className="w-full p-2 border bg-white rounded-lg text-xs resize-none" />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN CANVAS SHEET: Strips down container shadows and borders completely during print */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl shadow-xl p-8 sticky top-24 min-h-[700px] flex flex-col justify-between hover:border-slate-300 transition-all print:static print:border-none print:shadow-none print:p-0 print:min-h-0">
          <div className="space-y-6">
            
            {/* TOOLBAR CONTROLS: Hidden on print */}
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
              <div className="space-y-1">
                <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">// Engine Blueprint Toggle Profile</span>
                <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/50">
                  {(['ats', 'executive', 'modern', 'academic', 'tech'] as const).map((id) => (
                    <button
                      key={id}
                      onClick={() => setActiveTemplate(id)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg capitalize transition-all cursor-pointer ${
                        activeTemplate === id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {id === 'ats' ? 'ATS Clean' : id === 'executive' ? 'Executive' : id === 'modern' ? 'Creative' : id === 'academic' ? 'Academic' : 'Tech'}
                    </button>
                  ))}
                </div>
              </div>

              {/* ACTION: NEW HIGH-FIDELITY DOWNLOAD ACTION BUTTON */}
              <button
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 self-end sm:self-auto bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all cursor-pointer active:scale-95"
              >
                <span>📥</span> Download PDF
              </button>
            </div>

            {/* Visual Canvas Layout */}
            <div className="bg-white min-h-[500px] px-1 transition-all duration-150 print:min-h-0 print:px-0">
              {activeTemplate === 'ats' && renderAtsTemplate()}
              {activeTemplate === 'executive' && renderExecutiveTemplate()}
              {activeTemplate === 'modern' && renderModernTemplate()}
              {activeTemplate === 'academic' && renderAcademicTemplate()}
              {activeTemplate === 'tech' && renderTechTemplate()}
            </div>
          </div>

          {/* CANVAS FOOTER: Hidden on print */}
          <footer className="pt-4 border-t border-slate-100 text-[10px] font-mono text-slate-400 flex justify-between items-center print:hidden">
            <span>Visual Blueprint: <b className="text-slate-700 uppercase tracking-wider">{activeTemplate}</b></span>
            <div className="flex items-center gap-1.5">
              <span className="text-indigo-600 font-bold">Active Sync</span>
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default function ResumeWorkspacePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs font-mono text-slate-500">Configuring Interactive Engine Canvas...</div>}>
      <ResumeProvider>
        <ResumeWorkspaceContent />
      </ResumeProvider>
    </Suspense>
  );
}