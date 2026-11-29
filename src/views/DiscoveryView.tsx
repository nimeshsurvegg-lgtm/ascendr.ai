import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { CareerPath } from '../../server/types';
import {
  Compass,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Briefcase,
  TrendingUp,
  ArrowRight,
  Layers,
  Star,
  Zap,
  Code2,
  Target,
  Scale,
  FileText,
  X,
  BookOpen,
  DollarSign,
  Clock,
  ShieldCheck
} from 'lucide-react';

export const DiscoveryView: React.FC = () => {
  const { student, updateProfile, setActiveTab, celebrate } = useStudent();
  const [careers, setCareers] = useState<CareerPath[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCareer, setSelectedCareer] = useState<CareerPath | null>(null);

  // Modals
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [compareCareerA, setCompareCareerA] = useState<string>('backend_developer');
  const [compareCareerB, setCompareCareerB] = useState<string>('ai_engineer');
  const [comparisonData, setComparisonData] = useState<any[] | null>(null);
  const [comparingLoading, setComparingLoading] = useState(false);

  const [showDecisionReport, setShowDecisionReport] = useState(false);
  const [decisionReport, setDecisionReport] = useState<any | null>(null);
  const [reportLoading, setReportLoading] = useState(false);

  useEffect(() => {
    const loadCareerData = async () => {
      try {
        const [allCareers, recRes] = await Promise.all([
          api.getCareers(),
          api.getCareerRecommendations()
        ]);
        setCareers(allCareers);
        setRecommendations(recRes.rankedCareers || []);
        if (allCareers.length > 0) {
          const current = allCareers.find(c => c.id === student?.targetCareerId) || allCareers[0];
          setSelectedCareer(current);
        }
      } catch (err) {
        console.error('Failed to load career discovery:', err);
      }
    };
    loadCareerData();
  }, [student?.targetCareerId, student?.id]);

  const handleSelectTarget = async (careerId: string) => {
    await updateProfile({ targetCareerId: careerId });
    celebrate(`Target career updated to ${careerId.replace(/_/g, ' ')}!`);
  };

  const handleOpenComparison = async () => {
    setShowComparisonModal(true);
    setComparingLoading(true);
    try {
      const data = await api.compareCareers(compareCareerA, compareCareerB);
      setComparisonData(data);
    } catch (err) {
      console.error('Failed to compare careers:', err);
    } finally {
      setComparingLoading(false);
    }
  };

  const handleRunComparison = async (a: string, b: string) => {
    setCompareCareerA(a);
    setCompareCareerB(b);
    setComparingLoading(true);
    try {
      const data = await api.compareCareers(a, b);
      setComparisonData(data);
    } catch (err) {
      console.error('Failed to compare careers:', err);
    } finally {
      setComparingLoading(false);
    }
  };

  const handleOpenDecisionReport = async () => {
    setShowDecisionReport(true);
    setReportLoading(true);
    try {
      const report = await api.getCareerDecisionReport();
      setDecisionReport(report);
    } catch (err) {
      console.error('Failed to generate career decision report:', err);
    } finally {
      setReportLoading(false);
    }
  };

  const filteredCareers = careers.filter(c => {
    if (selectedCategory === 'all') return true;
    return c.category === selectedCategory;
  });

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#19243a]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <Compass className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              AI Career Discovery & Decision Engine
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Personalized career trajectory analysis grounded in verified skills, branch context, and realistic market requirements.
          </p>
        </div>

        {/* Action Buttons: Decision Report & Comparison */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleOpenDecisionReport}
            className="px-4 py-2 rounded-xl bg-[#121c2e] hover:bg-[#192740] border border-cyan-500/30 text-cyan-300 text-xs font-bold font-mono transition-all flex items-center gap-2 shadow-sm"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Decision Report</span>
          </button>

          <button
            onClick={handleOpenComparison}
            className="ascendr-btn-primary px-4 py-2 text-xs font-bold shadow-md flex items-center gap-2"
          >
            <Scale className="w-4 h-4" />
            <span>Compare Pathways</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 bg-[#0a0f1d] p-1.5 rounded-2xl border border-[#19243a] overflow-x-auto flex-wrap sm:flex-nowrap">
        {[
          { id: 'all', label: 'All Tracks' },
          { id: 'software', label: 'Software Systems' },
          { id: 'ai_data', label: 'AI & Data Intelligence' },
          { id: 'core_engineering', label: 'Hardware, Embedded & Robotics' }
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-[#121b2d]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Conversational AI Assessment Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-[#111a30] via-[#0d1629] to-[#090f1e] border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono font-bold text-amber-300 uppercase">
              1-on-1 Conversational Guide
            </span>
            <span className="text-xs font-mono text-cyan-400">• Astra AI Assessment</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-display">
            Discover Your Ideal Path Through Diagnostic Dialogue
          </h3>
          <p className="text-xs text-slate-300 max-w-2xl font-sans">
            Our AI asks questions one at a time across your education, genuine interests, current skills, and ambitions before recommending a custom blueprint.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('onboarding')}
          className="ascendr-btn-primary px-5 py-2.5 text-xs font-bold whitespace-nowrap shadow-lg flex items-center gap-2 flex-shrink-0"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Launch AI Career Guide</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Top AI Ranked Matches for Student */}
      <div className="ascendr-card p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#19243a]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-white">
              Targeted Recommendations for {student?.name} ({student?.branch})
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/15 px-2.5 py-0.5 rounded-full border border-cyan-500/30">
            Weighted by Skills & Branch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendations.slice(0, 3).map((rec, idx) => {
            const isSelected = selectedCareer?.id === rec.career.id;

            return (
              <div
                key={rec.career.id}
                onClick={() => setSelectedCareer(rec.career)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#101828] border-cyan-500/60 shadow-lg shadow-cyan-950/40 ring-2 ring-cyan-500/20'
                    : 'bg-[#080d17] border-[#162238] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    Rank #{idx + 1} • {rec.matchPercentage}% Alignment
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    ~{rec.estimatedPreparationWeeks} wks prep
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1.5">{rec.career.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {rec.whySuitable}
                </p>

                <div className="mt-4 pt-3 border-t border-[#19243a] flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500">Core Strengths:</span>
                  <span className="text-emerald-400 font-bold truncate max-w-[150px]">
                    {rec.existingStrengths.slice(0, 2).join(', ')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Detail & Exploration Panel */}
      {selectedCareer && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Roles list */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase text-slate-400 px-1">
              Available Pathways ({filteredCareers.length})
            </h3>
            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {filteredCareers.map(c => {
                const isTarget = student?.targetCareerId === c.id;
                const isSelected = selectedCareer.id === c.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setSelectedCareer(c)}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#101828] border-cyan-500/60 shadow-md ring-2 ring-cyan-500/20'
                        : 'bg-[#080d17] border-[#162238] hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">{c.title}</span>
                      {isTarget && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          Active Goal
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{c.tagline}</p>
                    <div className="flex items-center justify-between mt-3 text-xs font-mono">
                      <span className="text-emerald-400 font-bold">{c.approxSalaryRange.fresherMin} - {c.approxSalaryRange.fresherMax}</span>
                      <span className="text-slate-400">Demand: {c.marketDemandRating}/10</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Two Columns: Career Blueprint */}
          <div className="lg:col-span-2 ascendr-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#19243a]">
              <div>
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  {selectedCareer.category.replace('_', ' ')}
                </span>
                <h2 className="text-2xl font-bold text-white mt-1 font-display">{selectedCareer.title}</h2>
                <p className="text-xs text-slate-400 mt-1">{selectedCareer.tagline}</p>
              </div>

              <div className="flex items-center gap-2">
                {student?.targetCareerId === selectedCareer.id ? (
                  <span className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Active Goal
                  </span>
                ) : (
                  <button
                    onClick={() => handleSelectTarget(selectedCareer.id)}
                    className="ascendr-btn-primary px-4 py-2 text-xs font-bold shadow-md"
                  >
                    Set as Target Career
                  </button>
                )}
              </div>
            </div>

            {/* Day in the Life & Industry Reality Check */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#080d17] border border-[#162238] space-y-2">
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" /> What Engineers Actually Do Daily
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedCareer.dailyResponsibilities.join(' • ')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Transparent Market Reality Check
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedCareer.marketRealityCheck}
                </p>
              </div>
            </div>

            {/* Non-Negotiable Skills & Proof-of-Work Projects */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase text-slate-400 mb-2">
                  Non-Negotiable Technical Competencies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.requiredSkills.map((sk, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl bg-[#080d17] border border-[#162238] text-xs font-mono text-slate-300"
                    >
                      {sk.name} ({sk.importance})
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase text-slate-400 mb-2">
                  Proof-of-Work Projects That Get You Hired:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedCareer.exampleProjects.map((proj, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-[#080d17] border border-[#162238] text-xs">
                      <span className="font-bold text-white block mb-1">Project {idx + 1}:</span>
                      <p className="text-slate-400 leading-relaxed">{proj}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {showComparisonModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="ascendr-card max-w-4xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-[#19243a]">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white font-display">Side-by-Side Pathway Comparison</h3>
              </div>
              <button
                onClick={() => setShowComparisonModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#1a253d]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Pathway Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Track A (Primary):</label>
                <select
                  value={compareCareerA}
                  onChange={e => handleRunComparison(e.target.value, compareCareerB)}
                  className="w-full bg-[#0a0f1d] border border-[#233554] rounded-xl px-3 py-2 text-xs text-white"
                >
                  {careers.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Track B (Alternative):</label>
                <select
                  value={compareCareerB}
                  onChange={e => handleRunComparison(compareCareerA, e.target.value)}
                  className="w-full bg-[#0a0f1d] border border-[#233554] rounded-xl px-3 py-2 text-xs text-white"
                >
                  {careers.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Comparison Cards */}
            {comparingLoading ? (
              <div className="py-12 text-center text-xs font-mono text-slate-400">Computing friction matrix...</div>
            ) : comparisonData ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {comparisonData.map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#090e1a] border border-[#1b2b48] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-cyan-400">Option {idx === 0 ? 'A' : 'B'}</span>
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                        {item.studentAlignmentScore}% Alignment
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white font-display">{item.career.title}</h4>
                    <p className="text-xs text-slate-300">{item.career.tagline}</p>

                    <div className="p-3 rounded-xl bg-[#0d1527] border border-[#1e2f4f] space-y-1.5 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Transition Friction:</span>
                        <span className="text-amber-400 font-bold">{item.transitionFriction}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Estimated Prep Time:</span>
                        <span className="text-white font-bold">{item.estimatedPrepMonths} Months</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Starting Compensation:</span>
                        <span className="text-emerald-400 font-bold">{item.career.approxSalaryRange.fresherMin} - {item.career.approxSalaryRange.fresherMax}</span>
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-mono font-bold text-emerald-400 mb-1">Matching Verified Skills:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.matchingSkills.length > 0 ? (
                          item.matchingSkills.map((s: string, i: number) => (
                            <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                              ✓ {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] text-slate-500">None assessed yet</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-mono font-bold text-amber-400 mb-1">Gaps to Bridge:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.missingSkills.slice(0, 4).map((s: string, i: number) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            + {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Career Decision Report Modal */}
      {showDecisionReport && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="ascendr-card max-w-3xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-[#19243a]">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white font-display">Personalized Career Decision Report</h3>
              </div>
              <button
                onClick={() => setShowDecisionReport(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-[#1a253d]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reportLoading ? (
              <div className="py-12 text-center text-xs font-mono text-slate-400">Generating analytical decision report...</div>
            ) : decisionReport ? (
              <div className="space-y-5 text-xs text-slate-300 leading-relaxed">
                {/* Profile Summary */}
                <div className="p-4 rounded-xl bg-[#0b1220] border border-[#1c2c47] space-y-1.5">
                  <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 tracking-wider">Candidate Executive Summary</span>
                  <p className="text-slate-200">{decisionReport.profileSummary}</p>
                </div>

                {/* Primary Recommendation */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/30 to-[#0e1728] border border-cyan-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-300 uppercase">Primary Trajectory</span>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {decisionReport.primaryPath.alignmentScore}% Alignment
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white">{decisionReport.primaryPath.title}</h4>
                  <p>{decisionReport.primaryPath.reasoning}</p>
                  <p className="font-mono text-cyan-400 text-[11px]">Estimated Focused Prep: {decisionReport.primaryPath.estimatedWeeks} Weeks</p>
                </div>

                {/* Academic & Financial Considerations */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#090e1a] border border-[#1b2a45] space-y-1.5">
                    <span className="text-[10px] font-mono uppercase font-bold text-amber-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> Academic Evaluation
                    </span>
                    <p>{decisionReport.academicConsiderations}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#090e1a] border border-[#1b2a45] space-y-1.5">
                    <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5" /> Resource & Budget Strategy
                    </span>
                    <p>{decisionReport.financialConsiderations}</p>
                  </div>
                </div>

                {/* Immediate Next Steps Checklist */}
                <div className="p-4 rounded-xl bg-[#080d17] border border-[#162238] space-y-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-white tracking-wider flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-cyan-400" /> Immediate Tactical Milestones
                  </span>
                  <div className="space-y-1.5 font-mono">
                    {decisionReport.immediateNextSteps.map((step: string, i: number) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-bold">[{i + 1}]</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};
