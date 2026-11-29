import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import {
  Compass,
  Map,
  Terminal,
  FolderGit2,
  ShieldCheck,
  Flame,
  Sparkles,
  Bot,
  User,
  LayoutDashboard,
  Menu,
  X
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { student, activeTab, setActiveTab } = useStudent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!student) return null;

  const navLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discovery', label: 'Explore Careers', icon: Compass },
    { id: 'roadmap', label: 'Learning Track', icon: Map },
    { id: 'coding_lab', label: 'Practice Lab', icon: Terminal },
    { id: 'projects', label: 'Projects & Viva', icon: FolderGit2 },
    { id: 'passport', label: 'Skill Passport', icon: ShieldCheck }
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md px-3 sm:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 flex-nowrap">
        {/* Brand */}
        <div className="flex items-center gap-3 xl:gap-6 flex-shrink-0">
          <button
            onClick={() => handleTabClick('dashboard')}
            className="flex items-center gap-2.5 text-left group flex-shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-tight text-lg sm:text-xl text-slate-900 font-sans">
                  Ascendr<span className="text-indigo-600">.ai</span>
                </span>
                <span className="hidden sm:inline text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  STUDENT
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Clean Main Nav Pills (Exercism & Google style) for larger screens */}
        <nav className="hidden lg:flex items-center gap-1 flex-nowrap overflow-x-auto py-0.5">
          {navLinks.map(link => {
            const Icon = link.icon;
            const isActive = activeTab === link.id ||
              (link.id === 'coding_lab' && (activeTab === 'simulators' || activeTab === 'tutor' || activeTab === 'workflow')) ||
              (link.id === 'projects' && (activeTab === 'debugging' || activeTab === 'assessments')) ||
              (link.id === 'passport' && (activeTab === 'resume' || activeTab === 'portfolio' || activeTab === 'interviews' || activeTab === 'opportunities' || activeTab === 'tracker' || activeTab === 'scam_shield' || activeTab === 'twin' || activeTab === 'gaps'));

            return (
              <button
                key={link.id}
                onClick={() => handleTabClick(link.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Stats & Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 flex-nowrap">
          {/* Streak Badge */}
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold shadow-2xs whitespace-nowrap">
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span className="hidden sm:inline">{student.streakDays}d Streak</span>
            <span className="sm:hidden">{student.streakDays}d</span>
          </div>

          {/* XP Badge */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold font-mono shadow-2xs whitespace-nowrap">
            <span>⭐ {student.xp}</span>
          </div>

          {/* Ask Tutor CTA */}
          <button
            onClick={() => handleTabClick('tutor')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs font-bold shadow-sm shadow-indigo-600/20 transition-all hover:scale-102 whitespace-nowrap"
          >
            <Bot className="w-3.5 h-3.5" />
            <span className="hidden md:inline">AI Tutor</span>
          </button>

          {/* Student Profile avatar */}
          <button
            onClick={() => handleTabClick('profile')}
            className="flex items-center gap-1.5 p-1 pl-1 pr-2 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 transition-all whitespace-nowrap flex-shrink-0"
          >
            <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
              {student.name.charAt(0)}
            </div>
            <span className="text-xs font-bold text-slate-800 hidden md:inline max-w-[70px] truncate">
              {student.name.split(' ')[0]}
            </span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200 transition-all"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-2 animate-in slide-in-from-top-2">
          {navLinks.map(link => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;

            return (
              <button
                key={link.id}
                onClick={() => handleTabClick(link.id)}
                className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
