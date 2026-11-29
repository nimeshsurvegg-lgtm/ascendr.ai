import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import {
  Globe,
  Palette,
  ExternalLink,
  Copy,
  Mail,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Award
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';

export const PortfolioView: React.FC = () => {
  const { student, celebrate } = useStudent();
  const [theme, setTheme] = useState<'developer' | 'indigo' | 'minimal'>('developer');
  const [copied, setCopied] = useState(false);

  if (!student) return null;

  const publicUrl = `https://aaravsharma.ascendr.dev`;

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    celebrate('Personal Portfolio live link copied!');
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <Globe className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Verified Developer Portfolio Generator
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Auto-generated live web portfolio powered by your verified proof-of-work. Zero manual HTML coding required.
          </p>
        </div>

        {/* Theme Picker & Share */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#0d1117] p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setTheme('developer')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                theme === 'developer' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Cyber Dark
            </button>
            <button
              onClick={() => setTheme('indigo')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                theme === 'indigo' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Indigo Glow
            </button>
            <button
              onClick={() => setTheme('minimal')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                theme === 'minimal' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Clean Paper
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="rpg-btn flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold transition-all shadow-md shadow-emerald-500/20 font-mono"
          >
            <Copy className="w-3.5 h-3.5" />
            {copied ? 'Copied Link!' : 'Copy Portfolio URL'}
          </button>
        </div>
      </div>

      {/* Portfolio Preview Shell */}
      <div className={`rounded-3xl border transition-all duration-300 p-8 lg:p-12 shadow-2xl ${
        theme === 'developer'
          ? 'bg-[#0b0f19] border-slate-800 text-slate-100'
          : theme === 'indigo'
          ? 'bg-gradient-to-br from-[#121929] via-[#0b0f19] to-[#1a152e] border-indigo-500/40 text-slate-100'
          : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Top Navbar */}
        <div className={`flex items-center justify-between pb-8 border-b ${
          theme === 'minimal' ? 'border-slate-200' : 'border-slate-800'
        }`}>
          <div className="flex items-center gap-2 font-mono font-bold text-sm">
            <span className={theme === 'minimal' ? 'text-indigo-600' : 'text-emerald-400'}>~/aaravsharma</span>
          </div>

          <div className={`flex items-center gap-6 text-xs sm:text-sm font-semibold ${
            theme === 'minimal' ? 'text-slate-600' : 'text-slate-400'
          }`}>
            <span className="hover:underline cursor-pointer">Projects</span>
            <span className="hover:underline cursor-pointer">Verified Skills</span>
            <span className="hover:underline cursor-pointer">Badges</span>
            <span className="hover:underline cursor-pointer">Contact</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="py-12 space-y-5 max-w-3xl">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold ${
            theme === 'minimal'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
          }`}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Open for Summer 2027 Backend / Systems Internships
          </div>

          <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight">
            Hi, I'm <span className={theme === 'minimal' ? 'text-indigo-600' : 'text-emerald-400'}>{student.name}</span>.
          </h1>
          <p className={`text-base leading-relaxed ${theme === 'minimal' ? 'text-slate-600' : 'text-slate-300'}`}>
            Undergraduate at {student.college}. I build low-latency backend systems, optimize database B-Trees, and design concurrent microservices with verified test coverage.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <a
              href={student.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-colors font-mono ${
                theme === 'minimal'
                  ? 'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200'
                  : 'bg-[#090d16] text-slate-200 border border-slate-800 hover:border-slate-700'
              }`}
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <a
              href={student.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-colors font-mono ${
                theme === 'minimal'
                  ? 'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200'
                  : 'bg-[#090d16] text-slate-200 border border-slate-800 hover:border-slate-700'
              }`}
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Featured Project Showcase */}
        <div className="py-8 space-y-4">
          <h3 className={`text-xs font-bold uppercase tracking-wider font-mono ${
            theme === 'minimal' ? 'text-indigo-600' : 'text-emerald-400'
          }`}>
            Verified Proof-of-Work Projects
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-3xl border transition-all ${
              theme === 'minimal'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-[#090d16] border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
                  VIVA DEFENDED
                </span>
                <span className="text-xs font-mono text-slate-400">Node.js • Redis • Docker</span>
              </div>
              <h4 className={`text-base font-bold mb-2 ${theme === 'minimal' ? 'text-slate-900' : 'text-white'}`}>
                Distributed Rate Limiter & Token Bucket Gateway
              </h4>
              <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${theme === 'minimal' ? 'text-slate-600' : 'text-slate-400'}`}>
                Architected high-throughput reverse proxy handling 10,000+ requests with &lt;2ms latency overhead. Eliminated race conditions with atomic Redis Lua scripts.
              </p>
              <div className="flex items-center gap-3 text-xs font-mono font-bold text-emerald-400">
                <span className="hover:underline cursor-pointer flex items-center gap-1">
                  View Architecture Defence <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <div className={`p-6 rounded-3xl border transition-all ${
              theme === 'minimal'
                ? 'bg-white border-slate-200 shadow-sm'
                : 'bg-[#090d16] border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 font-bold">
                  OPEN SOURCE
                </span>
                <span className="text-xs font-mono text-slate-400">Python • Linux • CNCF</span>
              </div>
              <h4 className={`text-base font-bold mb-2 ${theme === 'minimal' ? 'text-slate-900' : 'text-white'}`}>
                CNCF OpenTelemetry Socket Telemetry Exporter
              </h4>
              <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${theme === 'minimal' ? 'text-slate-600' : 'text-slate-400'}`}>
                Contributed bug fixes to OpenTelemetry Python collector repo. Handled connection dropouts gracefully and wrote comprehensive unit tests.
              </p>
              <div className="flex items-center gap-3 text-xs font-mono font-bold text-purple-400">
                <span className="hover:underline cursor-pointer flex items-center gap-1">
                  Merged PR #412 <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
