import React from 'react';
import { useStudent } from '../context/StudentContext';
import { BrandLogo } from './BrandLogo';
import {
  LayoutDashboard,
  Compass,
  Map,
  Target,
  Terminal,
  Cpu,
  Bot,
  Box,
  FolderGit2,
  Bug,
  Award,
  ShieldCheck,
  FileText,
  Globe,
  Mic,
  Radar,
  KanbanSquare,
  ShieldAlert,
  Layers,
  Sparkles,
  Flame,
  ChevronLeft,
  ChevronRight,
  User,
  Settings
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen
}) => {
  const { student, activeTab, setActiveTab } = useStudent();

  if (!student) return null;

  const xpProgress = Math.min(100, Math.round(((student.xp % 1000) / 1000) * 100));
  const currentLevel = student.level || Math.floor(student.xp / 1000) + 1;

  const navGroups = [
    {
      groupTitle: 'ODYSSEY & MAPS',
      items: [
        { id: 'landing', label: 'Ecosystem Portal', icon: Globe, badge: 'Home' },
        { id: 'onboarding', label: 'AI Career Guide', icon: Bot, badge: 'Astra' },
        { id: 'dashboard', label: 'Student Workspace', icon: LayoutDashboard, badge: 'Active' },
        { id: 'discovery', label: 'Career Explorer', icon: Compass, badge: 'AI' },
        { id: 'roadmap', label: 'Learning Paths', icon: Map },
        { id: 'gaps', label: 'Skill Gap Matrix', icon: Target }
      ]
    },
    {
      groupTitle: 'PRACTICE & LABS',
      items: [
        { id: 'tutor', label: 'AI Career Research Agent', icon: Bot, badge: 'Gemini' },
        { id: 'coding_lab', label: 'V8 Sandbox Arena', icon: Terminal, badge: 'Code' },
        { id: 'simulators', label: 'Core CS Simulators', icon: Cpu, badge: 'Interactive' },
        { id: 'workflow', label: 'Git & Docker Ops', icon: Box }
      ]
    },
    {
      groupTitle: 'PROJECTS & DEFENSE',
      items: [
        { id: 'projects', label: 'Project Studio & Viva', icon: FolderGit2, badge: 'Viva' },
        { id: 'debugging', label: 'Code Audit Arena', icon: Bug },
        { id: 'assessments', label: 'Skill Assessments', icon: Award }
      ]
    },
    {
      groupTitle: 'CAREER VAULT & GUILD',
      items: [
        { id: 'passport', label: 'Verified Skill Passport', icon: ShieldCheck, badge: 'Evidence' },
        { id: 'resume', label: 'AI Resume & ATS', icon: FileText },
        { id: 'portfolio', label: 'Developer Portfolio', icon: Globe },
        { id: 'interviews', label: 'Mock Interview Coach', icon: Mic },
        { id: 'opportunities', label: 'Opportunity Radar', icon: Radar },
        { id: 'tracker', label: 'Application Kanban', icon: KanbanSquare },
        { id: 'scam_shield', label: 'ScamShield™ Guard', icon: ShieldAlert, badge: 'Safety' },
        { id: 'twin', label: 'Digital Twin What-If', icon: Layers }
      ]
    }
  ];

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Sidebar Element */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#080d17] text-slate-100 border-r border-[#19243a] transition-all duration-300 ease-in-out ${
          collapsed ? 'w-20' : 'w-72'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Top Brand Banner */}
        <div className={`flex items-center ${collapsed ? 'flex-col gap-2.5 p-3' : 'justify-between p-4'} border-b border-[#19243a] flex-shrink-0`}>
          <button
            onClick={() => handleSelectTab('dashboard')}
            className="flex items-center gap-3 text-left overflow-hidden group"
          >
            <BrandLogo size={collapsed ? 'sm' : 'sm'} showSubtitle={!collapsed} />
          </button>

          {/* Collapse Toggle Button (Desktop only) */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-xl bg-[#0f1728] hover:bg-[#1a253d] text-slate-400 hover:text-white border border-[#1e2d48] transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Student Status Card (Ascendr Player Sheet) */}
        {!collapsed ? (
          <div className="p-3.5 mx-3 my-3 rounded-2xl bg-[#0d1424] border border-[#1e2d48] space-y-3 flex-shrink-0 shadow-sm animate-in fade-in">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="relative flex-shrink-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-amber-500 flex items-center justify-center font-bold text-sm text-white shadow-md">
                    {student.name.charAt(0)}
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#0d1424] flex items-center justify-center text-[7px] font-bold text-white">
                    ✓
                  </span>
                </div>

                <div className="min-w-0 flex-1 overflow-hidden">
                  <h4 className="text-xs font-bold text-white truncate">{student.name}</h4>
                  <span className="font-pixel text-[11px] text-cyan-400 font-bold block truncate">
                    ⚔️ LVL {currentLevel} • Apprentice
                  </span>
                </div>
              </div>

              {/* Flame Streak Chip */}
              <div className="flex items-center gap-1 px-2 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold font-mono flex-shrink-0">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{student.streakDays}d</span>
              </div>
            </div>

            {/* XP Progress Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-400">Progress</span>
                <span className="font-pixel text-amber-300 font-bold text-[11px]">⭐ {student.xp} XP</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#162136] overflow-hidden border border-[#1e2d48]">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-amber-400 rounded-full transition-all duration-500"
                  style={{ width: `${Math.max(15, xpProgress)}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          /* Collapsed Mini Character Avatar */
          <div className="p-3 flex flex-col items-center gap-2 border-b border-[#19243a] flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-600 to-indigo-600 flex items-center justify-center font-bold text-xs text-white">
              {student.name.charAt(0)}
            </div>
            <div className="flex items-center gap-0.5 text-[10px] font-mono font-bold text-amber-400">
              <Flame className="w-3 h-3 fill-amber-400" />
              <span>{student.streakDays}d</span>
            </div>
          </div>
        )}

        {/* Scrollable Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-2.5 py-2 space-y-4">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              {!collapsed && (
                <div className="px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  {group.groupTitle}
                </div>
              )}

              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    className={`ascendr-nav-item w-full ${isActive ? 'active' : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />

                    {!collapsed && (
                      <div className="flex-1 flex items-center justify-between text-left truncate">
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span
                            className={`text-[9px] font-mono uppercase font-bold px-1.5 py-0.2 rounded ${
                              isActive
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                                : 'bg-[#141d30] text-slate-400 border border-[#1f2b45]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer Profile Shortcut */}
        <div className="p-3 border-t border-[#19243a] flex-shrink-0 bg-[#060a12]">
          <button
            onClick={() => handleSelectTab('profile')}
            className={`w-full flex items-center ${
              collapsed ? 'justify-center p-2' : 'justify-between p-2'
            } rounded-xl hover:bg-[#0f1728] transition-colors group`}
            title="Student Settings"
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-lg bg-[#141d30] border border-[#1e2d48] flex items-center justify-center text-slate-300 group-hover:text-cyan-300 transition-colors">
                <User className="w-4 h-4" />
              </div>
              {!collapsed && (
                <div className="text-left overflow-hidden">
                  <p className="text-xs font-bold text-white truncate">{student.college}</p>
                  <p className="text-[10px] font-mono text-slate-400 truncate">Sem {student.semester} • {student.branch}</p>
                </div>
              )}
            </div>
            {!collapsed && <Settings className="w-3.5 h-3.5 text-slate-400 group-hover:text-white" />}
          </button>
        </div>
      </aside>
    </>
  );
};
