import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { CareerPath } from '../../server/types';
import {
  Layers,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Clock,
  Compass,
  CheckCircle2,
  GitCompare,
  TrendingUp
} from 'lucide-react';

export const DigitalTwinView: React.FC = () => {
  const { student, celebrate } = useStudent();
  const [careers, setCareers] = useState<CareerPath[]>([]);
  const [pathA, setPathA] = useState<string>('backend_developer');
  const [pathB, setPathB] = useState<string>('ai_engineer');
  const [simulation, setSimulation] = useState<any | null>(null);
  const [simulating, setSimulating] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadPaths = async () => {
      try {
        setLoading(true);
        const allCareers = await api.getCareers();
        setCareers(allCareers);
        if (student?.targetCareerId) {
          setPathA(student.targetCareerId);
        }
      } catch (err) {
        console.error('Failed to load careers:', err);
      } finally {
        setLoading(false);
      }
    };
    loadPaths();
  }, [student?.targetCareerId]);

  const handleSimulate = async () => {
    try {
      setSimulating(true);
      const res = await api.simulatePathway(pathA, pathB);
      setSimulation(res);
      celebrate('Career Digital Twin simulation executed!');
    } catch (err) {
      console.error('Failed to simulate pathway:', err);
    } finally {
      setSimulating(false);
    }
  };

  useEffect(() => {
    if (careers.length > 0) {
      handleSimulate();
    }
  }, [pathA, pathB, careers.length]);

  if (loading) {
    return <div className="p-8 text-slate-500 font-mono">Loading Career Digital Twin Engine...</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <Layers className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Career Digital Twin & What-If Pathway Simulator
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Simulate strategic career pivots before investing months of effort. Calculate skill bridges, risk, and timeline deltas.
          </p>
        </div>

        <span className="text-xs font-mono text-indigo-300 bg-indigo-500/20 px-3.5 py-1.5 rounded-2xl border border-indigo-500/30 font-bold">
          Decision Support System (No False Guarantees)
        </span>
      </div>

      {/* Simulator Control Panel */}
      <div className="bootdev-card p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2 font-mono">
            Baseline Class Track (Current Focus):
          </label>
          <select
            value={pathA}
            onChange={e => setPathA(e.target.value)}
            className="w-full p-3.5 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
          >
            {careers.map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2 font-mono">
            Alternative Class Track (What-If Pivot):
          </label>
          <select
            value={pathB}
            onChange={e => setPathB(e.target.value)}
            className="w-full p-3.5 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
          >
            {careers.map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Simulation Insights Canvas */}
      {simulation && (
        <div className="space-y-6 animate-in fade-in">
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bootdev-card p-5">
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1 font-semibold">
                Shared Transferable Skills
              </span>
              <div className="text-2xl font-extrabold text-emerald-400 font-mono">
                {simulation.transferableSkills.length} Core Skills
              </div>
              <p className="text-xs text-slate-400 mt-1">Directly reused without starting from zero</p>
            </div>

            <div className="bootdev-card p-5">
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1 font-semibold">
                Estimated Pivot Effort (at {simulation.weeklyHours}h/wk)
              </span>
              <div className="text-2xl font-extrabold text-white font-mono">
                ~{simulation.alternativeEffortWeeks} Weeks
              </div>
              <p className="text-xs text-slate-400 mt-1">To reach intermediate demonstrated bar</p>
            </div>

            <div className="bootdev-card p-5">
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1 font-semibold">
                Transition Friction Index
              </span>
              <div className="text-2xl font-extrabold text-amber-400 font-mono">
                {simulation.riskScore}%
              </div>
              <p className="text-xs text-slate-400 mt-1">Calculated from missing foundational prerequisites</p>
            </div>
          </div>

          {/* Detailed Competency Bridge Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Transferable Skills */}
            <div className="bootdev-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Competencies You Retain (Transferable Assets):</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                These skills directly carry over into {simulation.alternativePath.title}. Zero wasted study time.
              </p>
              <div className="space-y-2 pt-1 font-mono">
                {simulation.transferableSkills.map((sk: string, i: number) => (
                  <div key={i} className="p-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs font-medium text-slate-200 flex items-center justify-between">
                    <span>{sk}</span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/30 font-bold">100% REUSABLE</span>
                  </div>
                ))}
              </div>
            </div>

            {/* New Bridge Skills Needed */}
            <div className="bootdev-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>New Bridge Competencies Required:</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                You will need to construct verified proof-of-work projects covering these specific gaps.
              </p>
              <div className="space-y-2 pt-1 font-mono">
                {simulation.newSkillsNeeded.map((sk: string, i: number) => (
                  <div key={i} className="p-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs font-medium text-slate-200 flex items-center justify-between">
                    <span>{sk}</span>
                    <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-lg border border-indigo-500/30 font-bold">TARGET GAP</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Decision Analysis Summary */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-[#0f172a] to-purple-950/40 border border-indigo-500/40 text-xs sm:text-sm leading-relaxed space-y-1.5 text-slate-200 shadow-xl">
            <span className="font-mono font-bold text-indigo-300 uppercase block text-xs">
              Strategic Career Intelligence Conclusion:
            </span>
            <p className="text-slate-300 leading-relaxed font-sans">{simulation.recommendationSummary}</p>
          </div>
        </div>
      )}
    </div>
  );
};
