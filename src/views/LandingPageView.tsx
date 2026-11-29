import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { BrandLogo } from '../components/BrandLogo';
import { AstraMascot } from '../components/AstraMascot';
import {
  Compass,
  Map,
  Terminal,
  Cpu,
  FolderGit2,
  FileText,
  Mic,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Bot,
  Zap,
  Flame,
  Award,
  Search,
  Moon,
  Star,
  Play,
  Lock,
  Flag,
  Gamepad2,
  Crown
} from 'lucide-react';

export const LandingPageView: React.FC = () => {
  const { student, setActiveTab, celebrate } = useStudent();
  const [selectedWorldNode, setSelectedWorldNode] = useState<number>(0);

  // Adventure World Map Progression (Codédex / RPG Level Map)
  const questWorldNodes = [
    {
      id: 1,
      title: 'The Awakening',
      subtitle: '1-on-1 Conversational AI Discovery with Astra',
      tab: 'onboarding',
      icon: Compass,
      levelReq: 'LVL 1',
      xpReward: '+150 XP',
      status: 'unlocked',
      description: 'Astra interviews you privately about your college year, branch, and coding ambitions to forge your custom 15-point career blueprint.',
      accent: 'from-amber-400 to-yellow-500 border-yellow-400'
    },
    {
      id: 2,
      title: 'The Logic Forge',
      subtitle: 'V8 Sandboxed DSA Arena & Complexity Budgets',
      tab: 'coding_lab',
      icon: Terminal,
      levelReq: 'LVL 2',
      xpReward: '+200 XP',
      status: 'active',
      description: 'Code real algorithms with live test runners enforcing strict O(N) runtime and memory complexity limits.',
      accent: 'from-emerald-400 to-teal-500 border-emerald-400'
    },
    {
      id: 3,
      title: 'The Systems Engine',
      subtitle: 'Core CS Visual Simulators (OS, DB, Net)',
      tab: 'simulators',
      icon: Cpu,
      levelReq: 'LVL 3',
      xpReward: '+250 XP',
      status: 'unlocked',
      description: 'Interact with visual models of OS CPU scheduling, database B-Tree index lookups, and TCP 3-way handshakes.',
      accent: 'from-cyan-400 to-blue-500 border-cyan-400'
    },
    {
      id: 4,
      title: 'The Architecture Citadel',
      subtitle: 'Project Studio & Oral AI Viva Defense',
      tab: 'projects',
      icon: FolderGit2,
      levelReq: 'LVL 4 BOSS',
      xpReward: '+500 XP',
      status: 'boss',
      description: 'Build un-clonable production capstones and defend your design decisions in an AI oral viva voce to prove genuine authorship.',
      accent: 'from-purple-400 to-indigo-500 border-purple-400'
    },
    {
      id: 5,
      title: 'The Guild Vault',
      subtitle: 'Verified Skill Passport & Opportunity Radar',
      tab: 'passport',
      icon: ShieldCheck,
      levelReq: 'LEGENDARY',
      xpReward: '+400 XP',
      status: 'legendary',
      description: 'Receive cryptographically stamped badges and share your verifiable proof of work with recruiters and mentors.',
      accent: 'from-amber-400 to-rose-500 border-amber-400'
    }
  ];

  const careerTracks = [
    {
      title: 'Backend Systems Engineer',
      tagline: 'High-throughput APIs, distributed concurrency & microservices',
      demand: 'High Demand',
      startingSalary: '$12k – $28k / yr (India: ₹8L – ₹22L)',
      skills: ['Go / Node.js', 'PostgreSQL', 'Docker', 'Redis', 'Kafka'],
      difficulty: 'HARD',
      accent: 'border-yellow-500/40 hover:border-yellow-400 bg-[#0d1424]'
    },
    {
      title: 'Full-Stack Developer',
      tagline: 'End-to-end cloud applications with reactive modern frontends',
      demand: 'Very High',
      startingSalary: '$10k – $24k / yr (India: ₹7L – ₹18L)',
      skills: ['React / Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind'],
      difficulty: 'MEDIUM',
      accent: 'border-cyan-500/40 hover:border-cyan-400 bg-[#0c1628]'
    },
    {
      title: 'AI & Data Systems Engineer',
      tagline: 'ML pipelines, vector databases, RAG agents & LLM orchestration',
      demand: 'Rapid Growth',
      startingSalary: '$14k – $32k / yr (India: ₹10L – ₹26L)',
      skills: ['Python', 'PyTorch', 'Vector DBs', 'FastAPI', 'LangChain'],
      difficulty: 'BOSS',
      accent: 'border-purple-500/40 hover:border-purple-400 bg-[#140f28]'
    },
    {
      title: 'DevOps & Cloud Engineer',
      tagline: 'Kubernetes orchestration, CI/CD pipelines & infrastructure as code',
      demand: 'High Demand',
      startingSalary: '$13k – $30k / yr (India: ₹9L – ₹24L)',
      skills: ['Docker', 'Kubernetes', 'AWS/GCP', 'Terraform', 'Linux'],
      difficulty: 'HARD',
      accent: 'border-emerald-500/40 hover:border-emerald-400 bg-[#0a1816]'
    }
  ];

  return (
    <div className="w-full text-slate-100 selection:bg-yellow-400/30 selection:text-white">
      {/* ========================================================================= */}
      {/* 1. CODÉDEX STARRY NIGHT SKY PROMO BANNER                                  */}
      {/* ========================================================================= */}
      <div className="w-full starry-night-sky border-b border-[#141d2f] py-2 px-4 text-center text-xs font-mono">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
          <span className="font-pixel text-yellow-300 font-bold tracking-wider text-xs flex items-center gap-1">
            ✦ FREE ADVENTURE UNLOCKED
          </span>
          <span className="text-slate-300 text-[11px] hidden sm:inline">
            100% Free Autonomous Career Adventure for Engineering Students
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="text-cyan-300 font-bold text-[11px]">Zero Paywalls • No CC Required</span>
          <button
            onClick={() => setActiveTab('onboarding')}
            className="font-pixel text-[11px] text-yellow-400 hover:text-white underline underline-offset-2 ml-1"
          >
            Claim Free Access &gt;
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. CODÉDEX-STYLE STARRY NAVBAR (Gold Coin Logo + Chunky Arcade Button)    */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-40 w-full border-b border-[#141d2f] starry-night-sky bg-[#060911]/95 backdrop-blur-md px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Golden Coin Logo */}
          <div className="flex items-center gap-3">
            <BrandLogo size="md" variant="coin" showSubtitle={false} />
          </div>

          {/* Center: Codédex Gaming Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-pixel text-slate-200 font-bold tracking-wide">
            <button
              onClick={() => setActiveTab('roadmap')}
              className="hover:text-yellow-400 transition-colors flex items-center gap-1"
            >
              <span>Quests ⌄</span>
            </button>
            <button
              onClick={() => setActiveTab('coding_lab')}
              className="hover:text-cyan-400 transition-colors flex items-center gap-1"
            >
              <span>Practice ⌄</span>
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className="hover:text-emerald-400 transition-colors flex items-center gap-1"
            >
              <span>Build ⌄</span>
            </button>
            <button
              onClick={() => setActiveTab('tutor')}
              className="flex items-center gap-1.5 text-yellow-300 hover:text-yellow-200 transition-colors"
            >
              <span>AI Intel Agent</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-yellow-400/20 text-yellow-300 border border-yellow-400/40">
                LIVE
              </span>
            </button>
            <button
              onClick={() => setActiveTab('passport')}
              className="hover:text-purple-400 transition-colors"
            >
              Skill Vault
            </button>
          </div>

          {/* Right: Search, Moon & Chunky Yellow Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('discovery')}
              className="hidden sm:flex p-2 rounded-lg text-slate-400 hover:text-white transition-colors"
              title="Search Tracks"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => celebrate('Pixel night stars active!')}
              className="hidden sm:flex p-2 rounded-lg text-slate-400 hover:text-yellow-400 transition-colors"
              title="Toggle Theme"
            >
              <Moon className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('onboarding')}
              className="btn-codedex-sm flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1e1b4b]" />
              <span className="whitespace-nowrap">Start Odyssey</span>
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. AUTHENTIC CODÉDEX 16-BIT PIXEL ART ADVENTURE HERO                      */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden w-full min-h-[580px] sm:min-h-[640px] flex flex-col justify-between items-center text-center pt-10 pb-8 sm:pb-12">
        {/* Real 16-Bit Pixel Art Landscape Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: "url('/codedex_landscape.jpg')",
            imageRendering: 'pixelated'
          }}
        />

        {/* Subtle Sunny Vignette Overlay (preserves full pixel art vibrant colors) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060911]/30 via-transparent to-[#060911]/80 pointer-events-none" />

        {/* Hero Content (Floating over Pixel Sky and Mountains) */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 space-y-4 pt-4 sm:pt-8">
          {/* Small Pixel Tracking Header: START YOUR */}
          <div className="inline-block">
            <span className="font-arcade-sub text-xs sm:text-sm font-black text-slate-900 tracking-[0.25em] bg-white/70 backdrop-blur-xs px-4 py-1 rounded-full border border-slate-700/40 shadow-sm uppercase">
              ✦ START YOUR ✦
            </span>
          </div>

          {/* Massive 3D Block Isometric Arcade Headline: Coding Adventure */}
          <div className="space-y-1">
            <h1 className="font-arcade-3d text-5xl sm:text-7xl md:text-8xl font-black tracking-wide leading-[1.05] select-none">
              Career Adventure
            </h1>
          </div>

          {/* Subtitle with Pixel Sparkles */}
          <p className="font-pixel text-sm sm:text-base md:text-lg text-slate-900 font-bold max-w-2xl mx-auto drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] bg-white/60 backdrop-blur-xs py-1 px-4 rounded-xl">
            The most fun, gamified way to build verified engineering proof of work. ✧*
          </p>

          {/* Chunky Arcade Yellow Master Button: Get started */}
          <div className="pt-4 flex flex-col items-center justify-center gap-2">
            <button
              onClick={() => setActiveTab('onboarding')}
              className="btn-codedex-yellow group"
            >
              <span>Get started</span>
              <ArrowRight className="w-5 h-5 text-[#1e1b4b] group-hover:translate-x-1 transition-transform" />
            </button>
            <span className="font-pixel text-xs text-slate-900 font-bold bg-white/80 px-2 py-0.5 rounded shadow-sm">
              (Takes ~3 minutes • 1-on-1 AI Interview with Astra)
            </span>
          </div>
        </div>

        {/* Foreground Meadow: Astra CRT Mascot Sitting on Grass with Flower */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="bg-[#0b1322]/85 backdrop-blur-md p-4 sm:p-5 rounded-2xl border-2 border-yellow-400/50 shadow-2xl flex items-center gap-4">
            <AstraMascot mood="encouraging" size="md" />
            <div className="text-left space-y-1">
              <span className="font-pixel text-xs text-yellow-400 font-bold uppercase tracking-wider">
                ASTRA COMPANION • LVL 1 GUIDE
              </span>
              <p className="text-xs text-slate-200 font-sans max-w-md">
                "Welcome adventurer! I'll guide you through algorithmic dungeons, operating system simulators, and viva defenses!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CODÉDEX ADVENTURE WORLD MAP PROGRESSION PATH                           */}
      {/* ========================================================================= */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-12 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-400 border border-yellow-400/30 text-xs font-pixel font-bold uppercase">
            <Gamepad2 className="w-4 h-4" />
            <span>WORLD 1: THE ODYSSEY MAP</span>
          </div>
          <h2 className="font-arcade-3d text-3xl sm:text-4xl text-white tracking-wide">
            Your Quest Progression Path
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-sans">
            Follow the interactive quest map from student awakening to verified legendary engineer.
          </p>
        </div>

        {/* Interactive World Map Nodes (Connected Path) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {questWorldNodes.map((node, nIdx) => {
            const Icon = node.icon;
            const isSelected = selectedWorldNode === nIdx;
            return (
              <div
                key={node.id}
                onClick={() => {
                  setSelectedWorldNode(nIdx);
                  setActiveTab(node.tab);
                }}
                className={`relative p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between space-y-4 group ${
                  isSelected
                    ? 'bg-[#121c33] border-yellow-400 shadow-xl shadow-yellow-500/20 scale-102'
                    : 'bg-[#0a101d] border-slate-800 hover:border-slate-600'
                }`}
              >
                {/* Node Level Badge */}
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <span className="font-pixel text-[10px] font-bold px-2 py-0.5 rounded bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 whitespace-nowrap">
                    {node.levelReq}
                  </span>
                  <span className="font-pixel text-[10px] text-amber-400 font-bold whitespace-nowrap">
                    {node.xpReward}
                  </span>
                </div>

                {/* Node Center Icon */}
                <div className="flex flex-col items-center text-center space-y-2 py-2">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${node.accent} p-0.5 shadow-lg flex items-center justify-center text-slate-950 group-hover:scale-110 transition-transform`}
                  >
                    <div className="w-full h-full bg-[#090e1a] rounded-xl flex items-center justify-center text-yellow-400">
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>
                  <h3 className="font-pixel text-sm font-bold text-white group-hover:text-yellow-300 transition-colors">
                    {node.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 font-sans leading-snug">
                    {node.subtitle}
                  </p>
                </div>

                {/* Node Action Footer */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-pixel text-yellow-400 font-bold">
                  <span>Enter Quest</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. GAMIFIED HERO ROLES & QUEST GUILDS                                     */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-pixel font-bold uppercase">
            <Crown className="w-4 h-4" />
            <span>SELECT YOUR CLASS</span>
          </div>
          <h2 className="font-arcade-3d text-3xl sm:text-4xl text-white tracking-wide">
            Choose Your Engineering Discipline
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Transparent insights into what each role actually does, starting salaries, and verified skill criteria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {careerTracks.map((trk, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-7 rounded-2xl border-2 space-y-5 flex flex-col justify-between group transition-all ${trk.accent}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-yellow-400/20 text-yellow-300 border border-yellow-400/40">
                    DIFFICULTY: {trk.difficulty}
                  </span>
                  <span className="font-pixel text-xs text-amber-300 font-bold">
                    {trk.startingSalary}
                  </span>
                </div>

                <h3 className="font-pixel text-xl font-bold text-white group-hover:text-yellow-300 transition-colors">
                  {trk.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {trk.tagline}
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {trk.skills.map((sk, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg bg-[#070b14] border border-slate-800 text-[11px] font-mono text-cyan-300 font-bold"
                    >
                      {sk}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveTab('discovery')}
                  className="text-xs font-pixel font-bold text-yellow-400 hover:text-white flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Explore Class Skill Tree →</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. GAMIFIED BADGES & COLLECTIBLE PROOF-OF-WORK LOOT                      */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0a101d] border-2 border-yellow-400/40 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="font-pixel text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/40">
                AUTHENTIC PROOF LOOT
              </span>

              <h2 className="font-arcade-3d text-3xl sm:text-4xl text-white tracking-wide">
                Collect Real Engineering Badges
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                No certificate mills. Every badge in your Skill Passport is backed by real code passes, oral defense scores, and cryptographically verified hashes.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setActiveTab('passport')}
                  className="btn-codedex-yellow"
                >
                  <span>View Sample Passport</span>
                </button>
              </div>
            </div>

            {/* Collectible Badge Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#0d1424] border border-yellow-400/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-yellow-400/20 border border-yellow-400/50 flex items-center justify-center text-yellow-400 font-bold text-xl">
                    ⚔️
                  </div>
                  <div>
                    <h4 className="font-pixel text-sm font-bold text-white">First Bug Exorcist</h4>
                    <p className="text-[11px] text-slate-400">Fixed concurrency race condition in AI code audit</p>
                  </div>
                </div>
                <span className="font-pixel text-xs text-yellow-400 font-bold">+150 XP</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d1424] border border-cyan-400/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-400/20 border border-cyan-400/50 flex items-center justify-center text-cyan-400 font-bold text-xl">
                    ⚡
                  </div>
                  <div>
                    <h4 className="font-pixel text-sm font-bold text-white">Terminal Pioneer</h4>
                    <p className="text-[11px] text-slate-400">Passed strict O(N) complexity budget in V8 sandbox</p>
                  </div>
                </div>
                <span className="font-pixel text-xs text-cyan-400 font-bold">+200 XP</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d1424] border border-purple-400/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-400/20 border border-purple-400/50 flex items-center justify-center text-purple-400 font-bold text-xl">
                    🏰
                  </div>
                  <div>
                    <h4 className="font-pixel text-sm font-bold text-white">Architecture Defender</h4>
                    <p className="text-[11px] text-slate-400">Defended capstone in 1-on-1 AI oral viva voce</p>
                  </div>
                </div>
                <span className="font-pixel text-xs text-purple-400 font-bold">+350 XP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. BOTTOM CALL TO ADVENTURE BANNER                                        */}
      {/* ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-6">
        <h2 className="font-arcade-3d text-4xl sm:text-5xl text-white tracking-wide">
          Ready to Start Your Adventure?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto font-sans leading-relaxed">
          Join engineering students building verifiable proof of work, leveling up their skills, and landing roles independently.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setActiveTab('onboarding')}
            className="btn-codedex-yellow text-lg py-4 px-10 shadow-2xl"
          >
            <span>Start Your Adventure</span>
            <ArrowRight className="w-5 h-5 text-[#1e1b4b]" />
          </button>
          <span className="font-pixel text-xs text-yellow-400 font-bold">
            ✦ 100% Free Forever • Zero Paywalls • No Credit Card Required ✦
          </span>
        </div>
      </section>
    </div>
  );
};
