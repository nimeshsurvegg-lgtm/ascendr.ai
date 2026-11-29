import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { ProjectWorkspace } from '../../server/types';
import {
  FolderGit2,
  CheckCircle2,
  Circle,
  ExternalLink,
  Award,
  Sparkles,
  ShieldCheck,
  MessageSquare,
  HelpCircle,
  Send,
  Plus,
  Sword
} from 'lucide-react';
import { GithubIcon } from '../components/Icons';

export const ProjectStudioView: React.FC = () => {
  const { student, refreshStudent, celebrate } = useStudent();
  const [projects, setProjects] = useState<ProjectWorkspace[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectWorkspace | null>(null);
  const [vivaMode, setVivaMode] = useState(false);
  const [vivaAnswers, setVivaAnswers] = useState<{ [q: string]: string }>({
    'Why did you select Redis token bucket instead of PostgreSQL for rate limiting?': '',
    'How does your service prevent double-spending if the client retries in a network timeout storm?': '',
    'What happens if the Redis instance crashes or connection pool is exhausted?': ''
  });
  const [evaluatingViva, setEvaluatingViva] = useState(false);
  const [vivaResult, setVivaResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        const data = await api.getProjects();
        setProjects(data);
        if (data.length > 0) {
          setSelectedProject(data[0]);
          if (data[0].vivaEvaluation) {
            setVivaResult(data[0].vivaEvaluation);
          }
        }
      } catch (err) {
        console.error('Failed to load projects:', err);
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  const handleToggleMilestone = async (mId: string) => {
    if (!selectedProject) return;
    const updatedMilestones = selectedProject.milestones.map(m =>
      m.id === mId ? { ...m, completed: !m.completed } : m
    );
    try {
      const updated = await api.updateProject(selectedProject.id, { milestones: updatedMilestones });
      setSelectedProject(updated);
      setProjects(prev => prev.map(p => (p.id === updated.id ? updated : p)));
      celebrate('Milestone updated in proof-of-work project!');
    } catch (err) {
      console.error('Failed to update milestone:', err);
    }
  };

  const handleSubmitViva = async () => {
    if (!selectedProject) return;
    const qaPairs = Object.entries(vivaAnswers).map(([question, studentAnswer]) => ({
      question,
      studentAnswer: studentAnswer || 'No answer provided'
    }));

    try {
      setEvaluatingViva(true);
      const res = await api.conductViva(selectedProject.id, qaPairs);
      setVivaResult(res.vivaResult);
      setSelectedProject(res.project);
      setProjects(prev => prev.map(p => (p.id === res.project.id ? res.project : p)));
      await refreshStudent();
      celebrate(`Architecture Viva Complete! Score: ${res.vivaResult.score}/100.`);
    } catch (err) {
      console.error('Failed to evaluate viva:', err);
    } finally {
      setEvaluatingViva(false);
    }
  };

  if (loading || !selectedProject) {
    return <div className="p-8 text-slate-500 font-mono">Loading Boss Projects & Studio...</div>;
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <FolderGit2 className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Boss Chamber: Project Studio & Architecture Viva
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Build un-clonable, production-grade applications and defend your architectural decisions in an AI Viva.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto bg-[#0d1117] p-1.5 rounded-2xl border border-slate-800">
          {projects.map(p => (
            <button
              key={p.id}
              onClick={() => {
                setSelectedProject(p);
                setVivaResult(p.vivaEvaluation || null);
                setVivaMode(false);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all ${
                selectedProject.id === p.id
                  ? 'bg-indigo-600 text-white font-bold shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Project Details & Architecture Defense View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Project Blueprint */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bootdev-card p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase text-indigo-300 bg-indigo-500/20 px-2.5 py-1 rounded-xl border border-indigo-500/30">
                  {selectedProject.difficulty} BOSS PROJECT
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Status: <strong className="text-emerald-400 uppercase">{selectedProject.status.replace('_', ' ')}</strong>
                </span>
              </div>

              {selectedProject.vivaEvaluation?.verifiedBadge && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-bold font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> VIVA DEFENDED & VERIFIED
                </span>
              )}
            </div>

            <h2 className="text-2xl font-bold text-white font-mono">{selectedProject.title}</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{selectedProject.tagline}</p>

            <div className="p-4 rounded-2xl bg-[#090d16] border border-slate-800 space-y-1.5 text-xs sm:text-sm font-sans">
              <span className="font-bold text-indigo-300 font-mono uppercase block text-xs">Real Problem Statement:</span>
              <p className="text-slate-300 leading-relaxed">{selectedProject.problemStatement}</p>
            </div>

            {/* Architecture & Tech Stack */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 space-y-1.5 text-xs">
                <span className="font-bold text-indigo-300 font-mono uppercase block text-[11px]">Suggested Architecture</span>
                <p className="text-slate-300 font-mono text-xs leading-relaxed">{selectedProject.suggestedArchitecture}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-1.5 text-xs">
                <span className="font-bold text-emerald-300 font-mono uppercase block text-[11px]">Tech Stack</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedProject.techStack.map((tech, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-lg bg-[#090d16] border border-emerald-500/30 text-xs font-mono text-emerald-300 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Milestones Checkpoints */}
            <div className="pt-2">
              <h4 className="text-xs font-mono font-bold uppercase text-slate-400 mb-3">
                Milestones & Proof-of-Work Verification
              </h4>
              <div className="space-y-2.5">
                {selectedProject.milestones.map(m => (
                  <div
                    key={m.id}
                    onClick={() => handleToggleMilestone(m.id)}
                    className="p-3.5 rounded-2xl bg-[#090d16] border border-slate-800 hover:border-slate-700 cursor-pointer flex items-center gap-3 transition-colors text-xs sm:text-sm"
                  >
                    {m.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-600 flex-shrink-0" />
                    )}
                    <span className={m.completed ? 'line-through text-slate-500' : 'text-slate-200 font-medium'}>
                      {m.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              {selectedProject.githubRepo && (
                <a
                  href={selectedProject.githubRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#090d16] border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-300 hover:text-white transition-colors font-mono"
                >
                  <GithubIcon className="w-4 h-4" /> GitHub Repository
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              )}
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-950/20 border border-emerald-500/30 hover:bg-emerald-950/40 text-xs font-bold text-emerald-400 transition-colors font-mono"
                >
                  <ExternalLink className="w-4 h-4 text-emerald-400" /> Live Deployment Health
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Col: AI Architecture Defense Viva */}
        <div className="bootdev-card p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sword className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs font-mono font-bold text-white uppercase">
                  Architecture Defence Chamber
                </h3>
              </div>
              <span className="text-[10px] font-mono text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-lg border border-purple-500/30 font-bold">
                BOSS GATE
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Employers reject candidates who cannot defend their tech choices. Answer these 3 probing architecture questions to earn your Verified Skill Passport stamp.
            </p>

            {/* Questions to defend */}
            <div className="space-y-4 pt-1">
              {Object.keys(vivaAnswers).map((q, idx) => (
                <div key={idx} className="space-y-1.5 text-xs">
                  <label className="text-slate-200 font-semibold block leading-tight font-sans">
                    Q{idx + 1}: {q}
                  </label>
                  <textarea
                    value={vivaAnswers[q]}
                    onChange={e => setVivaAnswers({ ...vivaAnswers, [q]: e.target.value })}
                    placeholder="Defend your decision: mention latency trade-offs, concurrency locks, and fallback handling..."
                    className="w-full h-20 p-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 font-sans resize-none"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmitViva}
              disabled={evaluatingViva}
              className="rpg-btn w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all disabled:opacity-40"
            >
              {evaluatingViva ? 'Grading Architectural Defense...' : 'Submit Viva for AI Evaluation'}
            </button>
          </div>

          {/* Viva Evaluation Results */}
          {vivaResult && (
            <div className={`p-4 rounded-2xl border space-y-2 mt-4 animate-in fade-in ${
              vivaResult.verifiedBadge
                ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-950/20 border-amber-500/40 text-amber-300'
            }`}>
              <div className="flex items-center justify-between font-mono text-xs font-bold">
                <span>Defence Score: {vivaResult.score}/100</span>
                <span>{vivaResult.verifiedBadge ? '✓ PASSED & VERIFIED' : 'REVISION NEEDED'}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {vivaResult.feedback}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
