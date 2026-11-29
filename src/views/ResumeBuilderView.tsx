import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { ResumeData } from '../../server/types';
import {
  FileText,
  Sparkles,
  Save,
  Printer,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Download,
  Plus,
  Trash2,
  Search,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';

export const ResumeBuilderView: React.FC = () => {
  const { student, celebrate } = useStudent();
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [atsReport, setAtsReport] = useState<any | null>(null);
  const [sectionDiagnostics, setSectionDiagnostics] = useState<any[] | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [diagnosing, setDiagnosing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResume = async () => {
      try {
        setLoading(true);
        const data = await api.getResume();
        setResume(data);
      } catch (err) {
        console.error('Failed to load resume:', err);
      } finally {
        setLoading(false);
      }
    };
    loadResume();
  }, []);

  const handleSave = async () => {
    if (!resume) return;
    try {
      setSaving(true);
      await api.saveResume(resume);
      celebrate('Resume saved successfully!');
    } catch (err) {
      console.error('Failed to save resume:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleRunDiagnostics = async () => {
    if (!resume) return;
    try {
      setDiagnosing(true);
      const res = await api.analyzeResumeDiagnostics(resume, student?.targetCareerId);
      setSectionDiagnostics(res.diagnostics || []);
      setAtsReport({
        score: res.overallScore,
        summaryCritique: res.verdict,
        keywordMatches: res.keywordMatches,
        missingKeywords: res.missingKeywords
      });
      celebrate('Completed Section-by-Section AI Diagnostic Analysis!');
    } catch (err) {
      console.error('Failed to run diagnostics:', err);
    } finally {
      setDiagnosing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading || !resume) {
    return <div className="p-8 text-slate-500 font-mono">Loading AI Resume Studio...</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#19243a]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <FileText className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-display">
              AI Resume Intelligence & Diagnostic ATS Studio
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Section-by-section rewrite engine: Identifies ATS rejection triggers, passive colloquial verbs, and generates quantifiable engineering rewrites.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleRunDiagnostics}
            disabled={diagnosing}
            className="ascendr-btn-primary px-4 py-2 text-xs font-bold shadow-md flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{diagnosing ? 'Analyzing Sections...' : 'Section Diagnostics'}</span>
          </button>

          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 rounded-xl bg-[#0f1728] hover:bg-[#19253d] border border-[#233554] text-xs font-bold text-slate-200 transition-all flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5 text-emerald-400" />
            <span>{saving ? 'Saving...' : 'Save Draft'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Section-by-Section Diagnostics Panel */}
      {sectionDiagnostics && sectionDiagnostics.length > 0 && (
        <div className="ascendr-card p-6 sm:p-8 space-y-6 animate-in fade-in border-cyan-500/40">
          <div className="flex items-center justify-between pb-4 border-b border-[#19243a]">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                <Sparkles className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base font-bold text-white font-display">Section-by-Section AI Diagnostics & Rewrites</h3>
                <p className="text-xs text-slate-400">Detailed line-by-line feedback with quantifiable metric recommendations</p>
              </div>
            </div>
            {atsReport && (
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Composite Score: {atsReport.score}/100
              </span>
            )}
          </div>

          <div className="space-y-4">
            {sectionDiagnostics.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#080d17] border border-[#162238] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                    Diagnostic 0{idx + 1} • {item.section}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    Needs Improvement
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                  {/* Original Content */}
                  <div className="p-3 rounded-xl bg-[#0e1626] border border-[#1c2c47] space-y-1">
                    <span className="text-slate-400 text-[10px] uppercase block font-bold">Current Draft:</span>
                    <p className="text-rose-300 line-through leading-relaxed">{item.originalContent}</p>
                    <p className="text-[11px] text-slate-400 pt-1 font-sans">
                      <strong className="text-amber-400">Flaw:</strong> {item.whyProblematic}
                    </p>
                  </div>

                  {/* Suggested Rewrite */}
                  <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-1">
                    <span className="text-emerald-400 text-[10px] uppercase block font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Recommended Production Rewrite:
                    </span>
                    <p className="text-emerald-200 font-sans leading-relaxed">{item.exampleRewrite}</p>
                    <p className="text-[11px] text-emerald-400/80 pt-1 font-sans">
                      <strong>Focus:</strong> {item.suggestedImprovement}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Keyword Coverage Grid */}
          {atsReport && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#19243a]">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase block mb-2">
                  Matched High-Impact Keywords ({atsReport.keywordMatches?.length || 0}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {atsReport.keywordMatches?.map((k: string, i: number) => (
                    <span key={i} className="text-[11px] px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
                      ✓ {k}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-mono font-bold text-amber-400 uppercase block mb-2">
                  Recommended Missing Keywords ({atsReport.missingKeywords?.length || 0}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {atsReport.missingKeywords?.map((k: string, i: number) => (
                    <span key={i} className="text-[11px] px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 font-mono">
                      + {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Live Resume Document Canvas */}
      <div className="rounded-3xl border border-slate-700 bg-white text-slate-900 p-8 lg:p-12 shadow-2xl font-sans space-y-6 print:m-0 print:border-none print:shadow-none">
        {/* Document Header */}
        <div className="text-center space-y-2 border-b border-slate-200 pb-5">
          <input
            type="text"
            value={resume.fullName}
            onChange={e => setResume({ ...resume, fullName: e.target.value })}
            className="text-2xl lg:text-3xl font-extrabold text-slate-900 text-center w-full focus:outline-none focus:bg-slate-50 rounded-lg py-1 font-display"
          />
          <div className="flex items-center justify-center gap-3 text-xs sm:text-sm text-slate-600 font-mono flex-wrap">
            <input
              type="email"
              value={resume.email}
              onChange={e => setResume({ ...resume, email: e.target.value })}
              className="text-center focus:outline-none focus:bg-slate-50 rounded px-1"
            />
            <span>•</span>
            <input
              type="text"
              value={resume.phone}
              onChange={e => setResume({ ...resume, phone: e.target.value })}
              className="text-center focus:outline-none focus:bg-slate-50 rounded px-1"
            />
            <span>•</span>
            <span>github.com/student-dev</span>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-900 border-b border-slate-200 pb-1">
            Professional Summary
          </h4>
          <textarea
            value={resume.summary}
            onChange={e => setResume({ ...resume, summary: e.target.value })}
            className="w-full text-xs sm:text-sm text-slate-700 leading-relaxed focus:outline-none focus:bg-slate-50 rounded-lg p-1 resize-none h-16"
          />
        </div>

        {/* Technical Competencies */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-900 border-b border-slate-200 pb-1">
            Verified Technical Skills
          </h4>
          <input
            type="text"
            value={resume.skills.join(', ')}
            onChange={e => setResume({ ...resume, skills: e.target.value.split(',').map(s => s.trim()) })}
            className="w-full text-xs sm:text-sm text-slate-800 font-mono focus:outline-none focus:bg-slate-50 rounded-lg p-1"
          />
        </div>

        {/* Projects */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-900 border-b border-slate-200 pb-1">
            Proof-of-Work Engineering Projects
          </h4>
          {resume.projects.map((proj, pIdx) => (
            <div key={pIdx} className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between font-bold text-slate-900">
                <span>{proj.title}</span>
                <span className="font-mono text-slate-500 font-normal">{proj.tech}</span>
              </div>
              <div className="space-y-1 pl-4">
                {proj.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="text-slate-700 flex items-start gap-2">
                    <span className="text-slate-900 mt-0.5">•</span>
                    <input
                      type="text"
                      value={b}
                      onChange={e => {
                        const updated = [...resume.projects];
                        updated[pIdx].bullets[bIdx] = e.target.value;
                        setResume({ ...resume, projects: updated });
                      }}
                      className="w-full text-xs sm:text-sm focus:outline-none focus:bg-slate-50 rounded px-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-900 border-b border-slate-200 pb-1">
            Education
          </h4>
          {resume.education.map((edu, eIdx) => (
            <div key={eIdx} className="flex items-center justify-between text-xs sm:text-sm">
              <div>
                <span className="font-bold text-slate-900">{edu.college}</span> — <span>{edu.degree}</span>
              </div>
              <div className="font-mono text-slate-500">
                {edu.year} {edu.gpa && `(${edu.gpa})`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
