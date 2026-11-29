import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { SkillGapItem, CareerPath } from '../../server/types';
import {
  Crosshair,
  AlertCircle,
  Clock,
  ExternalLink,
  BookOpen,
  ArrowRight,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

export const SkillGapView: React.FC = () => {
  const { student, setActiveTab, celebrate } = useStudent();
  const [gaps, setGaps] = useState<SkillGapItem[]>([]);
  const [career, setCareer] = useState<CareerPath | null>(null);

  const loadGapData = async () => {
    try {
      const careerId = student?.targetCareerId || 'backend_developer';
      const [gapRes, careerRes] = await Promise.all([
        api.getSkillGaps(careerId),
        api.getCareerById(careerId)
      ]);
      setGaps(gapRes.gaps);
      setCareer(careerRes);
    } catch (err) {
      console.error('Failed to load skill gaps:', err);
    }
  };

  useEffect(() => {
    loadGapData();
  }, [student?.targetCareerId]);

  const handleRecalculate = async () => {
    await loadGapData();
    celebrate('Skill gap matrix recalculated with latest assessment evidence!');
  };

  const criticalGaps = gaps.filter(g => g.gapPriority === 'critical');

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <Crosshair className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Skill Gap Matrix & Action Strategy
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Algorithmic comparison of your verified competencies vs <strong className="text-indigo-400 font-mono">{career?.title || 'Target Role'}</strong> requirements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRecalculate}
            className="rpg-btn flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
            Recalculate Gaps
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className="rpg-btn flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30"
          >
            Generate Phased Roadmap
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Target Role & Estimated Effort Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bootdev-card p-5">
          <span className="text-xs font-mono font-bold uppercase text-slate-400 block mb-1">Target Class</span>
          <h3 className="text-base font-bold text-white">{career?.title}</h3>
          <p className="text-xs text-emerald-400 font-mono mt-1">{career?.approxSalaryRange.fresherMin} - {career?.approxSalaryRange.fresherMax} fresher comp</p>
        </div>

        <div className="bootdev-card p-5">
          <span className="text-xs font-mono font-bold uppercase text-slate-400 block mb-1">Critical Deficits</span>
          <div className="text-3xl font-extrabold text-rose-400 font-mono">
            {criticalGaps.length} <span className="text-xs font-normal text-slate-500">blocking prerequisites</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Focus on these to clear technical screenings</p>
        </div>

        <div className="bootdev-card p-5">
          <span className="text-xs font-mono font-bold uppercase text-slate-400 block mb-1">Est. Effort at {student?.learningHoursPerWeek} hrs/week</span>
          <div className="text-3xl font-extrabold text-indigo-300 font-mono">
            ~{Math.round(gaps.reduce((acc, g) => acc + g.estimatedHours, 0) / (student?.learningHoursPerWeek || 10))} Weeks
          </div>
          <p className="text-xs text-slate-400 mt-1">Calculated without burning out</p>
        </div>
      </div>

      {/* Gap Table & Breakdown */}
      <div className="bootdev-card overflow-hidden">
        <div className="p-4 bg-[#090d16] border-b border-slate-800 flex items-center justify-between">
          <span className="text-xs font-mono font-bold uppercase text-slate-200">
            Competency Gap Breakdown ({gaps.length} Skills Evaluated)
          </span>
          <span className="text-xs font-mono text-slate-400">
            Levels: Beginner → Basic → Intermediate → Advanced → Demonstrated
          </span>
        </div>

        <div className="divide-y divide-slate-800">
          {gaps.map((item, idx) => {
            const isCritical = item.gapPriority === 'critical';
            const isHigh = item.gapPriority === 'high';

            return (
              <div key={idx} className="p-5 hover:bg-slate-850/50 transition-colors space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase ${
                      isCritical
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : isHigh
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {item.gapPriority}
                    </span>
                    <h4 className="text-sm font-bold text-white font-mono">{item.skill}</h4>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                    <span>
                      Current: <strong className="text-rose-400 font-bold">{item.currentLevel}</strong>
                    </span>
                    <span>→</span>
                    <span>
                      Target: <strong className="text-emerald-400 font-bold">{item.targetLevel}</strong>
                    </span>
                    <span className="text-slate-500 hidden sm:inline">
                      ({item.estimatedHours}h est.)
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {item.reasoning}
                </p>

                {/* Practical Recommended Task & Free Resources */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-300 font-mono">
                    <span className="text-indigo-400 font-bold text-[11px] uppercase">Recommended Action:</span>
                    <span className="text-white">{item.recommendedTask}</span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {item.freeResources.map((res, rIdx) => (
                      <a
                        key={rIdx}
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#090d16] border border-slate-800 hover:border-slate-700 text-xs text-slate-300 hover:text-white transition-colors font-mono"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{res.platform}</span>
                        <ExternalLink className="w-3 h-3 text-slate-500" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
