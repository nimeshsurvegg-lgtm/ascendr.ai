import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import {
  GitBranch,
  GitCommit,
  GitMerge,
  GitPullRequest,
  Box,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw
} from 'lucide-react';

export const WorkflowView: React.FC = () => {
  const { celebrate } = useStudent();
  const [gitWorkflow, setGitWorkflow] = useState<'linear_rebase' | 'merge_bubble'>('linear_rebase');
  const [dockerStage, setDockerStage] = useState<'naive' | 'multistage'>('multistage');
  const [pipelineState, setPipelineState] = useState<'idle' | 'running' | 'success'>('idle');

  const handleRunPipeline = () => {
    setPipelineState('running');
    setTimeout(() => {
      setPipelineState('success');
      celebrate('CI/CD Pipeline passed all test gates and security checks!');
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <GitBranch className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Software Engineering Workflow Training
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            How actual engineering teams ship code: Git rebase etiquette, Docker image hardening, and CI/CD gates.
          </p>
        </div>
      </div>

      {/* Grid: Git Rebase Simulator & Docker Optimizer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Module A: Professional Git Branching & Rebase */}
        <div className="bootdev-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase text-indigo-400 flex items-center gap-2">
              <GitCommit className="w-4 h-4 text-indigo-400" /> Git History Architecture
            </h3>
            <span className="text-xs font-mono text-slate-500 font-bold">RFC Workflow</span>
          </div>

          <div className="flex items-center gap-2 bg-[#090d16] p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setGitWorkflow('linear_rebase')}
              className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                gitWorkflow === 'linear_rebase'
                  ? 'bg-emerald-600 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Linear History (git rebase)
            </button>
            <button
              onClick={() => setGitWorkflow('merge_bubble')}
              className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                gitWorkflow === 'merge_bubble'
                  ? 'bg-rose-600 text-white font-bold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Merge Commits (git merge)
            </button>
          </div>

          {/* Interactive Visual Graph */}
          <div className="p-5 rounded-2xl bg-[#090d16] text-slate-200 space-y-3 font-mono text-xs border border-slate-800 shadow-inner">
            {gitWorkflow === 'linear_rebase' ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <span>* [main] c4a12f (HEAD) fix: idempotent webhook lock</span>
                </div>
                <div className="flex items-center gap-2 text-indigo-300 pl-4 border-l-2 border-indigo-500">
                  <span>* 9b882a feat: add token bucket rate limiter</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 pl-4 border-l-2 border-slate-700">
                  <span>* 12d8ef init: core project setup</span>
                </div>
                <p className="text-xs text-slate-400 font-sans pt-2 leading-relaxed">
                  ✓ <strong>Linear commit tree:</strong> Clean Git bisect, zero clutter, easy to revert individual features in production outages.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-bold">
                  <span>* Merge branch 'feature-auth' of github.com (Merge bubble)</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 pl-6 border-l-2 border-dashed border-rose-500">
                  <span>|\ * 8c771b typo fix in readme</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 pl-6 border-l-2 border-dashed border-rose-500">
                  <span>|/ * 9a112c WIP testing</span>
                </div>
                <p className="text-xs text-rose-300 font-sans pt-2 leading-relaxed">
                  ⚠️ <strong>Messy non-linear tree:</strong> Full of generic "merge branch" bubbles that make Git log unreadable.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Module B: Docker Multi-Stage Optimization */}
        <div className="bootdev-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase text-emerald-400 flex items-center gap-2">
              <Box className="w-4 h-4 text-emerald-400" /> Docker Image Hardening
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold">Container Size Audit</span>
          </div>

          <div className="flex items-center gap-2 bg-[#090d16] p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setDockerStage('multistage')}
              className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                dockerStage === 'multistage'
                  ? 'bg-emerald-600 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Multi-Stage Alpine Build
            </button>
            <button
              onClick={() => setDockerStage('naive')}
              className={`flex-1 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                dockerStage === 'naive'
                  ? 'bg-rose-600 text-white font-bold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Naive Single-Stage Build
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#090d16] border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-slate-400 font-bold">Final Image Size:</span>
              <span className={`font-bold text-sm ${dockerStage === 'multistage' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {dockerStage === 'multistage' ? '48.2 MB' : '920.4 MB (19x bloated)'}
              </span>
            </div>

            <div className="text-xs text-slate-300 font-sans leading-relaxed">
              {dockerStage === 'multistage'
                ? 'Multi-stage builds leave compiler tools (gcc, node-gyp, python build-essentials) in the build container and copy only the compiled dist artifacts into a minimal non-root Alpine container.'
                : 'Single-stage images ship development dependencies, compilers, and test artifacts into production, dramatically inflating download latency and exposing security CVEs.'}
            </div>
          </div>
        </div>
      </div>

      {/* CI/CD Pipeline Visual Gate */}
      <div className="bootdev-card p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-xs font-mono font-bold text-white uppercase">
              Automated GitHub Actions CI/CD Pipeline
            </h3>
          </div>

          <button
            onClick={handleRunPipeline}
            disabled={pipelineState === 'running'}
            className="rpg-btn flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all disabled:opacity-40"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            {pipelineState === 'running' ? 'Running Gates...' : 'Trigger Pipeline'}
          </button>
        </div>

        {/* Pipeline Stage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { stage: '1. Lint & Format', desc: 'ESLint & Prettier strict check' },
            { stage: '2. Unit & Integration', desc: 'Jest test suite (94% coverage)' },
            { stage: '3. Security Trivy Scan', desc: 'Zero critical CVE container audit' },
            { stage: '4. Zero-Downtime Deploy', desc: 'Deploy to Cloud container instance' }
          ].map((st, i) => (
            <div
              key={i}
              className={`p-4 rounded-2xl border text-xs font-mono transition-all ${
                pipelineState === 'success'
                  ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                  : pipelineState === 'running'
                  ? 'bg-amber-950/20 border-amber-500/40 text-amber-300 animate-pulse'
                  : 'bg-[#090d16] border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-white">{st.stage}</span>
                {pipelineState === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </div>
              <p className="text-xs font-sans text-slate-400">{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
