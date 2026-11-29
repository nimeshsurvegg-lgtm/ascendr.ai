import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import {
  Menu,
  Sparkles,
  Flame,
  Bot,
  Search,
  Target,
  ExternalLink,
  ShieldCheck,
  Globe,
  Users,
  ChevronDown,
  GraduationCap
} from 'lucide-react';

interface TopHeaderProps {
  onOpenMobileSidebar: () => void;
  collapsed: boolean;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onOpenMobileSidebar,
  collapsed
}) => {
  const { student, activeTab, setActiveTab, switchPersona } = useStudent();
  const [showPersonaMenu, setShowPersonaMenu] = useState(false);

  if (!student) return null;

  const personas = [
    { id: 'persona_a', name: 'Aarav Patel', label: 'Persona A: 1st-Yr Mech (Tier-2 / Exploration)' },
    { id: 'persona_b', name: 'Priya Sundaram', label: 'Persona B: 3rd-Yr CS (AI / ML Track)' },
    { id: 'persona_c', name: 'Rohan Deshmukh', label: 'Persona C: 2nd-Yr ECE (Embedded & IoT)' },
    { id: 'persona_d', name: 'Sneha Kulkarni', label: 'Persona D: Final-Yr CS (Top SWE Target)' },
    { id: 'persona_e', name: 'Vikram Sengupta', label: 'Persona E: Final-Yr IT (MS Abroad / Germany)' }
  ];

  const currentPersona = personas.find(p => p.id === student.id) || {
    id: student.id,
    name: student.name || 'You',
    label: `${student.branch || 'Engineering'} (Personalized)`
  };

  const getModeBadge = (mode?: string) => {
    switch (mode) {
      case 'higher_ed':
        return { label: 'HIGHER ED / MS', color: 'bg-purple-500/15 text-purple-300 border-purple-500/30' };
      case 'research':
        return { label: 'RESEARCH LABS', color: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' };
      case 'exploration':
        return { label: 'EXPLORATION', color: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
      default:
        return { label: 'INDUSTRY TECH', color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' };
    }
  };

  const modeBadge = getModeBadge(student.careerMode);

  const tabTitles: { [key: string]: { title: string; category: string } } = {
    landing: { title: 'Career Ecosystem Overview', category: 'Public Portal' },
    onboarding: { title: 'AI Career Guide & Diagnostic Odyssey', category: 'Discovery' },
    dashboard: { title: 'Mission Control & Student Workspace', category: 'Overview' },
    discovery: { title: 'AI Career Discovery & Market Explorer', category: 'Exploration' },
    roadmap: { title: 'Personalized Syllabus Roadmap Track', category: 'Curriculum' },
    gaps: { title: 'Verified Skill Gap Matrix', category: 'Analytics' },
    coding_lab: { title: 'V8 Sandboxed DSA & Coding Lab', category: 'Practice Arena' },
    simulators: { title: 'Core CS Visual Simulators (OS, DB, Net)', category: 'Systems Eng' },
    tutor: { title: 'AI Career Research Agent (Gemini + Tavily)', category: 'AI Intelligence' },
    workflow: { title: 'Git Rebase & Docker Multi-Stage Ops', category: 'Production Tooling' },
    projects: { title: 'Project Studio & Architecture Defence Viva', category: 'Proof of Work' },
    debugging: { title: 'AI Code Audit & Hallucination Defense', category: 'Security' },
    assessments: { title: 'Adaptive AI Skill Assessment', category: 'Evaluation' },
    passport: { title: 'Cryptographic Verified Skill Passport', category: 'Credentials' },
    resume: { title: 'AI Resume Builder & ATS Score Scanner', category: 'Career Tools' },
    portfolio: { title: 'Instant Live Web Portfolio', category: 'Personal Brand' },
    interviews: { title: 'Mock Interview & Communication Coach', category: 'Preparation' },
    opportunities: { title: 'Opportunity Radar (Zero Ghost Jobs)', category: 'Marketplace' },
    tracker: { title: 'Application Tracker & Feedback Loop', category: 'Pipeline' },
    scam_shield: { title: 'ScamShield™ Student Fraud Guard', category: 'Protection' },
    twin: { title: 'Career Digital Twin What-If Simulator', category: 'Strategic Simulation' },
    profile: { title: 'Student Career Profile & Academics', category: 'Settings' }
  };

  const currentInfo = tabTitles[activeTab] || { title: 'Mission Control', category: 'Overview' };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#19243a] bg-[#080d17]/95 backdrop-blur-md px-4 sm:px-8 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Toggle & Breadcrumbs */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileSidebar}
            className="lg:hidden p-2 rounded-xl bg-[#0f1728] hover:bg-[#1a253d] border border-[#1e2d48] text-slate-300 transition-colors"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {currentInfo.category}
              </span>
              {activeTab !== 'landing' && activeTab !== 'onboarding' && (
                <>
                  <span className={`text-[10px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border ${modeBadge.color}`}>
                    {modeBadge.label}
                  </span>
                  <span className="hidden sm:inline text-xs text-slate-500">•</span>
                  <span className="hidden sm:inline text-xs font-mono text-slate-400 whitespace-nowrap">
                    🎯 Target: <span className="text-emerald-400 font-bold">{student.targetCareerId.replace(/_/g, ' ').toUpperCase()}</span>
                  </span>
                </>
              )}
            </div>
            <h1 className="text-sm sm:text-base md:text-lg font-extrabold text-white tracking-tight leading-snug truncate max-w-[260px] sm:max-w-md lg:max-w-xl">
              {activeTab === 'landing'
                ? 'Autonomous Student Career Operating System'
                : activeTab === 'onboarding'
                  ? 'AI Career Guide & Diagnostic Odyssey'
                  : currentInfo.title}
            </h1>
          </div>
        </div>

        {/* Right: Quick Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {activeTab === 'landing' && (
            <button
              onClick={() => setActiveTab('onboarding')}
              className="ascendr-btn-primary px-4 py-1.5 text-xs font-bold shadow-md flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Start Your Journey</span>
            </button>
          )}

          {activeTab === 'onboarding' && (
            <button
              onClick={() => setActiveTab('landing')}
              className="ascendr-btn-dark px-3 py-1.5 text-xs font-bold text-slate-300"
            >
              Exit to Portal
            </button>
          )}

          {activeTab !== 'landing' && activeTab !== 'onboarding' && (
            <>
              {/* Persona Switcher Dropdown (Staff / Testing Sandbox) */}
              <div className="relative">
                <button
                  onClick={() => setShowPersonaMenu(!showPersonaMenu)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0f1728] hover:bg-[#1a253d] border border-[#233554] text-xs text-slate-200 transition-all shadow-sm"
                  title="Switch between test personas to audit dynamic curriculum adaptability"
                >
                  <Users className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="font-semibold text-slate-100 hidden md:inline">{currentPersona.name.split(' ')[0]}</span>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hidden lg:inline">
                    {student.branch.includes('Computer') ? 'CSE' : student.branch.includes('Mechanical') ? 'MECH' : student.branch.includes('Electronics') ? 'ECE' : 'ENG'}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {showPersonaMenu && (
                  <div className="absolute right-0 mt-2 w-72 rounded-xl bg-[#0c121e] border border-[#233554] shadow-2xl z-50 p-2 animate-in fade-in zoom-in-95">
                    <div className="px-2 py-1.5 border-b border-[#1a253d] mb-1.5">
                      <div className="text-[10px] font-mono uppercase font-bold text-slate-400 tracking-wider">Demo Persona Sandbox</div>
                      <div className="text-[11px] text-slate-500">Test platform adaptability across branches & goals</div>
                    </div>
                    <div className="space-y-1">
                      {personas.map(p => (
                        <button
                          key={p.id}
                          onClick={() => {
                            switchPersona(p.id);
                            setShowPersonaMenu(false);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
                            student.id === p.id
                              ? 'bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-bold'
                              : 'text-slate-300 hover:bg-[#152038]'
                          }`}
                        >
                          <div>
                            <div className="font-semibold">{p.name}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{p.label}</div>
                          </div>
                          {student.id === p.id && <span className="text-cyan-400 text-xs">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Flame Streak Chip */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold font-mono shadow-sm">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="hidden sm:inline">{student.streakDays} Day Streak</span>
                <span className="sm:hidden">{student.streakDays}d</span>
              </div>

              {/* XP Chip */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold font-mono shadow-sm">
                <span>⭐ {student.xp} XP</span>
              </div>

              {/* Socratic AI Mentor Trigger */}
              <button
                onClick={() => setActiveTab('tutor')}
                className="ascendr-btn-primary px-3.5 py-1.5 text-xs font-bold shadow-md flex items-center gap-1.5"
              >
                <Bot className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Ask AI Mentor</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
