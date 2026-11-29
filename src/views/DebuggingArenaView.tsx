import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { DebuggingChallenge } from '../../server/types';
import {
  Bug,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Code2,
  ArrowRight,
  ShieldCheck,
  Eye,
  Terminal
} from 'lucide-react';

export const DebuggingArenaView: React.FC = () => {
  const { student, refreshStudent, celebrate } = useStudent();
  const [challenges, setChallenges] = useState<DebuggingChallenge[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<DebuggingChallenge | null>(null);
  const [proposedExplanation, setProposedExplanation] = useState<string>('');
  const [verificationResult, setVerificationResult] = useState<any | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadChallenges = async () => {
      try {
        setLoading(true);
        const data = await api.getDebuggingChallenges();
        setChallenges(data);
        if (data.length > 0) {
          setSelectedChallenge(data[0]);
        }
      } catch (err) {
        console.error('Failed to load debugging challenges:', err);
      } finally {
        setLoading(false);
      }
    };
    loadChallenges();
  }, []);

  const handleSelectChallenge = (c: DebuggingChallenge) => {
    setSelectedChallenge(c);
    setProposedExplanation('');
    setVerificationResult(null);
  };

  const handleVerify = async () => {
    if (!selectedChallenge) return;
    try {
      setVerifying(true);
      const res = await api.verifyDebuggingBug(selectedChallenge.id, proposedExplanation);
      setVerificationResult(res);
      celebrate(`Bug verified! Earned +${res.xpAwarded} XP!`);
      await refreshStudent();
    } catch (err) {
      console.error('Failed to verify bug:', err);
    } finally {
      setVerifying(false);
    }
  };

  if (loading || !selectedChallenge) {
    return <div className="p-8 text-slate-500 font-mono">Loading AI Code Audit Arena...</div>;
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-rose-500/15 text-rose-400 border border-rose-500/30">
              <Bug className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr AI Code Audit & Hallucination Defense Arena
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Learn to audit AI-generated code. Catch subtle hallucinations, race conditions, memory leaks, and injection vulnerabilities.
          </p>
        </div>

        {/* Challenge Badges */}
        <div className="flex items-center gap-2 overflow-x-auto bg-[#0d1117] p-1.5 rounded-2xl border border-slate-800">
          {challenges.map(c => (
            <button
              key={c.id}
              onClick={() => handleSelectChallenge(c)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
                selectedChallenge.id === c.id
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Column Audit Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Flawed Code & Scenario */}
        <div className="bootdev-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-rose-300 bg-rose-500/20 px-2.5 py-1 rounded-xl border border-rose-500/30">
              BUG CLASS: {selectedChallenge.bugType.replace('_', ' ')}
            </span>
            <span className="text-xs font-mono font-bold text-amber-400">+{selectedChallenge.xpReward} XP</span>
          </div>

          <h2 className="text-lg font-bold text-white font-mono">{selectedChallenge.title}</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#090d16] p-4 rounded-2xl border border-slate-800 font-sans">
            <strong className="text-rose-400 font-mono">Incident Scenario:</strong> {selectedChallenge.scenario}
          </p>

          <div className="space-y-1.5">
            <span className="text-xs font-mono text-slate-400 uppercase font-semibold block">
              Suspect Flawed Code ({selectedChallenge.language}):
            </span>
            <div className="p-4 rounded-2xl bg-[#090d16] text-rose-300 font-mono text-xs overflow-x-auto border border-rose-900/40 shadow-inner">
              <pre>{selectedChallenge.flawedCode}</pre>
            </div>
          </div>
        </div>

        {/* Right: Diagnosis & Verified Remedy */}
        <div className="bootdev-card p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase text-slate-300 pb-2 border-b border-slate-800">
              Your Diagnostic Audit
            </h3>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1.5">
                Explain the root failure: Why is this dangerous in production?
              </label>
              <textarea
                value={proposedExplanation}
                onChange={e => setProposedExplanation(e.target.value)}
                placeholder="e.g. Python list does not have .distinct() or concurrent withdrawal reads stale balance before committing update..."
                className="w-full h-28 p-3.5 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 font-sans"
              />
            </div>

            <button
              onClick={handleVerify}
              disabled={verifying || !proposedExplanation.trim()}
              className="rpg-btn w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all disabled:opacity-40"
            >
              {verifying ? 'Auditing with AI Reviewer...' : 'Verify Audit & Reveal Production Fix'}
            </button>
          </div>

          {/* Revealed Remedy and Explanation */}
          {verificationResult && (
            <div className="space-y-3 pt-4 border-t border-slate-800 animate-in fade-in">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Production-Harden Fix Verified (+{verificationResult.xpAwarded} XP)</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#090d16] text-emerald-300 font-mono text-xs overflow-x-auto border border-emerald-500/30 shadow-inner">
                <pre>{verificationResult.remedyCode}</pre>
              </div>

              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-emerald-950/20 p-4 rounded-2xl border border-emerald-500/30 font-sans">
                <strong className="text-emerald-400 font-mono">Why this fix works:</strong> {verificationResult.officialExplanation}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
