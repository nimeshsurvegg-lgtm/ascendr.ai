import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import {
  ShieldCheck,
  Award,
  CheckCircle2,
  Share2,
  ExternalLink,
  Copy,
  Sparkles,
  Lock,
  QrCode,
  FileCheck
} from 'lucide-react';

export const SkillPassportView: React.FC = () => {
  const { student, celebrate } = useStudent();
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<'all' | 'verified_only'>('all');

  if (!student) return null;

  const passportId = `ASCENDR-PASSPORT-2027-${student.id.toUpperCase()}-748A9C`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://ascendr.dev/passport/${student.id}`);
    setCopied(true);
    celebrate('Shareable Skill Passport link copied to clipboard!');
    setTimeout(() => setCopied(false), 3000);
  };

  const displayedSkills = student.skills.filter(s => {
    if (filter === 'verified_only') return s.verified;
    return true;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Verified Cryptographic Skill Passport
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Student-owned cryptographic verifiable record. Distinguishes claimed abilities from tested evidence.
          </p>
        </div>

        <button
          onClick={handleCopyLink}
          className="rpg-btn flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold transition-all shadow-md shadow-emerald-500/20 font-mono"
        >
          <Share2 className="w-3.5 h-3.5" />
          {copied ? 'Link Copied!' : 'Share Public Passport'}
        </button>
      </div>

      {/* Official Cryptographic Passport Card (Ascendr / Cyber Passport style) */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/40 bg-gradient-to-br from-[#0c1322] via-[#090d16] to-[#121c2e] p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <span className="text-[11px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
                OFFICIAL VERIFIED DEVELOPER RECORD
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-mono">{student.name}</h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{student.degree} • {student.college}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0d1117] border border-slate-800 flex items-center gap-3.5 shadow-md">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-right font-mono">
                <span className="text-[10px] text-slate-500 block uppercase font-bold">Passport ID</span>
                <span className="text-xs text-emerald-400 font-bold">{passportId}</span>
              </div>
            </div>
          </div>

          {/* Verification Methodology Legend */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 rounded-2xl bg-[#0d1117] border border-slate-800 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-slate-300">Unit-Test Verified</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0d1117] border border-slate-800 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
              <span className="text-slate-300">Viva Architecture Defended</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0d1117] border border-slate-800 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
              <span className="text-slate-300">Code Audit Passed</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#0d1117] border border-slate-800 flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
              <span className="text-slate-400">Self-Reported</span>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-mono text-slate-300 font-bold">
              Demonstrated Competencies ({displayedSkills.length})
            </span>
            <div className="flex items-center gap-1.5 bg-[#0d1117] p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                  filter === 'all' ? 'bg-slate-800 text-white shadow-sm font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                All Skills
              </button>
              <button
                onClick={() => setFilter('verified_only')}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                  filter === 'verified_only' ? 'bg-emerald-600 text-slate-950 shadow-sm font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Verified Only
              </button>
            </div>
          </div>

          {/* Verified Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedSkills.map((sk, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all ${
                  sk.verified
                    ? 'bg-[#0d1117] border-emerald-500/40 hover:border-emerald-500/70 shadow-md'
                    : 'bg-[#0d1117]/60 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white font-mono">{sk.name}</span>
                    {sk.verified && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    )}
                  </div>
                  <span className="text-[11px] font-mono uppercase px-2.5 py-0.5 rounded-lg bg-[#090d16] text-slate-300 font-semibold border border-slate-800">
                    {sk.level}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mt-2">
                  <span>Category: {sk.category}</span>
                  <span className={sk.verified ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                    Demonstrated Score: {sk.score}/100
                  </span>
                </div>

                {sk.verifiedAt && (
                  <div className="text-[11px] text-slate-500 font-mono mt-1.5 pt-1.5 border-t border-slate-800">
                    Verified on {new Date(sk.verifiedAt).toLocaleDateString()} via Code Challenge
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Unlocked Badges Stamps (Ascendr Collectibles) */}
          <div className="pt-6 border-t border-slate-800">
            <span className="text-xs font-mono uppercase text-slate-400 font-bold block mb-3">
              Official Proof-of-Work Stamps
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {student.badges.map(b => (
                <div key={b.id} className="p-4 rounded-2xl bg-[#0d1117] border border-slate-800 flex items-center gap-3 shadow-md hover:border-amber-500/40 transition-colors">
                  <Award className="w-6 h-6 text-amber-400 flex-shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-white font-mono">{b.title}</h5>
                    <span className="text-[11px] text-amber-400/80 font-mono">{b.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
