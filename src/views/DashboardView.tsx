import React, { useEffect, useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { AstraMascot } from '../components/AstraMascot';
import {
  Sparkles,
  Flame,
  Target,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Clock,
  Trophy,
  Cpu,
  Terminal,
  FileCheck,
  CheckCircle2,
  Compass,
  Map,
  BookOpen,
  Award,
  Zap,
  Sword,
  Bot,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { RoadmapTask, SkillGapItem, CareerPath } from '../../server/types';

export const DashboardView: React.FC = () => {
  const { student, setActiveTab } = useStudent();
  const [tasks, setTasks] = useState<RoadmapTask[]>([]);
  const [gaps, setGaps] = useState<SkillGapItem[]>([]);
  const [career, setCareer] = useState<CareerPath | null>(null);
  const [focusPlaying, setFocusPlaying] = useState<boolean>(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [taskRes, gapRes, careerRes] = await Promise.all([
          api.getRoadmap(),
          api.getSkillGaps(student?.targetCareerId),
          api.getCareerById(student?.targetCareerId || 'backend_developer')
        ]);
        setTasks(taskRes);
        setGaps(gapRes.gaps);
        setCareer(careerRes);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      }
    };
    if (student) {
      loadDashboardData();
    }
  }, [student?.targetCareerId]);

  if (!student) return null;

  const currentTask = tasks.find(t => t.status === 'in_progress') || tasks[0];
  const criticalGap = gaps.find(g => g.gapPriority === 'critical') || gaps[0];
  const verifiedSkillsCount = student.skills.filter(s => s.verified).length;

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-300">
      {/* ========================================================================= */}
      {/* 1. CINEMATIC MISSION CONTROL HERO BANNER                                   */}
      {/* ========================================================================= */}
      <div className="ascendr-card p-6 sm:p-10 relative overflow-hidden bg-gradient-to-br from-[#0c1322] via-[#090d18] to-[#141b2e] border-cyan-500/30 shadow-2xl">
        {/* 16-Bit Pixel Tech Campus Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-25"
          style={{
            backgroundImage: "url('/tech_campus_pixel.jpg')",
            imageRendering: 'pixelated'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1322] via-[#090d18]/90 to-[#141b2e]/95 pointer-events-none" />

        {/* Subtle Ambient Cosmic Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -top-12 left-12 w-48 h-48 bg-amber-500/05 rounded-full blur-[70px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Left: Mission Briefing */}
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                ⚔️ LEVEL {student.level} APPRENTICE
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {student.college} • Sem {student.semester}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                🎯 Class: {career?.title || 'Backend Systems'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Welcome back, <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">{student.name}</span>!
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
              Your active quest is mastering <strong>{career?.title || 'Backend Systems'}</strong>.
              Progress through hands-on V8 algorithmic test gates, interact with live operating systems simulators, and build verifiable architectural proof of work.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setActiveTab('roadmap')}
                className="ascendr-btn-primary px-6 py-3.5 text-xs font-extrabold flex items-center gap-2 shadow-lg"
              >
                <Sword className="w-4 h-4" />
                <span>Resume Learning Quest</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('coding_lab')}
                className="ascendr-btn-dark px-5 py-3.5 text-xs font-bold flex items-center gap-2"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Launch V8 Sandbox</span>
              </button>

              <button
                onClick={() => setActiveTab('tutor')}
                className="ascendr-btn-dark px-4 py-3.5 text-xs font-bold text-amber-300 hover:text-amber-200 flex items-center gap-2 border-amber-500/40"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>AI Career Agent</span>
                <span className="font-pixel text-[9px] bg-amber-500/20 text-amber-300 px-1 py-0.2 rounded border border-amber-500/30">
                  LIVE
                </span>
              </button>
            </div>
          </div>

          {/* Right: Astra Celestial Companion Card */}
          <div className="p-6 rounded-2xl bg-[#080d17]/90 border border-[#1e2d48] space-y-4 text-left lg:w-80 shadow-xl flex-shrink-0">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Celestial Guide
                </span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/30">
                ACTIVE
              </span>
            </div>

            <AstraMascot mood="happy" size="md" />

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Target Role:</span>
              <span className="text-white font-bold">{career?.title || 'Backend Engineer'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FOUR PLAYER TELEMETRY HUD CARDS                                        */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Verified Skills */}
        <div className="ascendr-card p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Verified Skills</span>
            <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">
            {verifiedSkillsCount} <span className="text-sm font-semibold text-slate-500">/ {student.skills.length}</span>
          </div>
          <p className="text-xs text-cyan-300 font-medium mt-1">✓ Tested with V8 unit suites</p>
        </div>

        {/* Player Rank & XP */}
        <div className="ascendr-card p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Player Rank</span>
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">
            Level {student.level}
          </div>
          <p className="text-xs text-amber-300 font-medium mt-1 font-mono">⭐ {student.xp} Total XP earned</p>
        </div>

        {/* Streak Flame */}
        <div className="ascendr-card p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Streak Flame</span>
            <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <Flame className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-400 font-mono">
            {student.streakDays} Days
          </div>
          <p className="text-xs text-slate-400 mt-1">Daily proof-of-work streak</p>
        </div>

        {/* Readiness Score */}
        <div className="ascendr-card p-5">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Readiness Score</span>
            <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono">
            {student.onboardingSummary?.careerReadinessScore?.score || 68}%
          </div>
          <p className="text-xs text-slate-400 mt-1">Industry rubric benchmark</p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. VISUAL QUEST MILESTONE TRAIL                                           */}
      {/* ========================================================================= */}
      <div className="ascendr-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Map className="w-5 h-5 text-cyan-400" />
              Active Quest Trail: {career?.title || 'Backend Systems'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Clear practical algorithmic milestones and simulator labs to unlock the next level.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('roadmap')}
            className="text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            Full Journey Map →
          </button>
        </div>

        {/* Visual Node Trail */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {tasks.slice(0, 4).map((task, idx) => {
            const isDone = task.status === 'completed';
            const isInProgress = task.status === 'in_progress';

            return (
              <div
                key={task.id}
                onClick={() => setActiveTab(idx === 1 ? 'simulators' : 'roadmap')}
                className={`quest-step-node p-5 rounded-2xl border transition-all cursor-pointer ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/40 shadow-md shadow-emerald-950/30'
                    : isInProgress
                    ? 'bg-cyan-950/30 border-cyan-500 shadow-lg shadow-cyan-950/50 ring-2 ring-cyan-500/30'
                    : 'bg-[#0b101c]/90 border-slate-800 opacity-60 hover:opacity-100 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs font-mono ${
                    isDone
                      ? 'bg-emerald-500 text-slate-950'
                      : isInProgress
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isDone ? '✓' : idx + 1}
                  </div>

                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    isDone
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : isInProgress
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}>
                    {isDone ? 'COMPLETED' : isInProgress ? 'ACTIVE QUEST' : 'UPCOMING'}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white leading-snug line-clamp-2">
                  {task.title}
                </h4>

                <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-amber-400 font-bold">+{task.xpReward} XP</span>
                  <span>{task.estimatedHours}h est.</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. TODAY'S ACTIVE MISSION & CRITICAL VULNERABILITY                        */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Mission Card */}
        {currentTask && (
          <div className="ascendr-card p-6 sm:p-7 space-y-5 border-cyan-500/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
                    Today's Active Mission
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-400 font-bold">
                  +{currentTask.xpReward} XP Reward
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">{currentTask.title}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed font-sans">
                  {currentTask.objective}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#070b14] border border-[#1b263b] space-y-2">
                <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase block">
                  Practical Activity:
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {currentTask.practicalActivity}
                </p>
              </div>
            </div>

            <div className="pt-3 flex items-center gap-3">
              <button
                onClick={() => setActiveTab('simulators')}
                className="ascendr-btn-primary px-5 py-2.5 text-xs font-bold flex items-center gap-2"
              >
                <Cpu className="w-4 h-4" />
                <span>Launch Interactive Simulator</span>
              </button>

              <button
                onClick={() => setActiveTab('roadmap')}
                className="ascendr-btn-dark px-4 py-2.5 text-xs font-bold"
              >
                View Full Briefing
              </button>
            </div>
          </div>
        )}

        {/* Critical Vulnerability / Gap Card */}
        {criticalGap && (
          <div className="ascendr-card p-6 sm:p-7 space-y-5 border-amber-500/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                    Priority Skill Gap Detected
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-rose-400 uppercase bg-rose-950/30 px-2 py-0.5 rounded border border-rose-500/30">
                  {criticalGap.gapPriority}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">{criticalGap.skill}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed font-sans">
                  {criticalGap.reasoning}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Current vs Required Level:</span>
                  <span className="text-amber-400 font-bold">{criticalGap.currentLevel} → {criticalGap.targetLevel}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#1b263b] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-amber-400 rounded-full"
                    style={{ width: `${criticalGap.gapScore}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 flex items-center gap-3">
              <button
                onClick={() => setActiveTab('assessments')}
                className="ascendr-btn-gold px-5 py-2.5 text-xs font-bold flex items-center gap-2"
              >
                <Award className="w-4 h-4" />
                <span>Take Adaptive Assessment</span>
              </button>

              <button
                onClick={() => setActiveTab('gaps')}
                className="ascendr-btn-dark px-4 py-2.5 text-xs font-bold"
              >
                Inspect Gap Matrix
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 5. UNLOCKED PROOF-OF-WORK BADGES                                          */}
      {/* ========================================================================= */}
      <div className="ascendr-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Unlocked Proof-of-Work Stamps & Badges
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              These badges represent verified technical milestones backed by automated test suites and viva defense.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('passport')}
            className="text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            Open Skill Passport →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#080d17] border border-slate-800 flex items-center gap-3.5 group hover:border-amber-500/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xl font-bold flex-shrink-0">
              ⚔️
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">First Bug Exorcist</h4>
              <p className="text-[11px] text-slate-400 truncate">AI Code Audit Verified</p>
              <span className="text-[10px] font-mono text-emerald-400 font-bold block mt-0.5">SHA-256 Validated</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#080d17] border border-slate-800 flex items-center gap-3.5 group hover:border-cyan-500/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-xl font-bold flex-shrink-0">
              ⚡
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">Terminal Pioneer</h4>
              <p className="text-[11px] text-slate-400 truncate">V8 Sandbox O(N) Proof</p>
              <span className="text-[10px] font-mono text-emerald-400 font-bold block mt-0.5">SHA-256 Validated</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#080d17] border border-slate-800 flex items-center gap-3.5 group hover:border-emerald-500/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xl font-bold flex-shrink-0">
              🛡️
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">ScamShield Sentinel</h4>
              <p className="text-[11px] text-slate-400 truncate">Threat Auditor Defense</p>
              <span className="text-[10px] font-mono text-emerald-400 font-bold block mt-0.5">SHA-256 Validated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Astra Focus Soundscape Widget */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex animate-in slide-in-from-bottom-5">
        <div className="px-4 py-3 rounded-2xl bg-[#0c1424]/95 backdrop-blur-md border border-cyan-500/30 flex items-center gap-3 shadow-2xl">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
            🎧
          </div>

          <div className="space-y-0.5 pr-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                Astra Focus Stream
              </span>
            </div>
            <p className="text-xs font-bold text-white max-w-[170px] truncate font-sans">
              Celestial Deep Work Radio
            </p>
          </div>

          <button
            onClick={() => setFocusPlaying(!focusPlaying)}
            className="p-2 rounded-xl bg-[#141d30] hover:bg-[#1a253d] text-slate-300 hover:text-white transition-colors text-xs font-mono"
            title={focusPlaying ? 'Pause Focus Radio' : 'Play Focus Radio'}
          >
            {focusPlaying ? '⏸' : '▶'}
          </button>
        </div>
      </div>
    </div>
  );
};
