import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { CodingProblem } from '../../server/types';
import {
  Terminal,
  Play,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  RotateCcw,
  RefreshCw,
  Code2,
  Clock,
  Layers,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const CodingLabView: React.FC = () => {
  const { student, celebrate, refreshStudent } = useStudent();
  const [problems, setProblems] = useState<CodingProblem[]>([]);
  const [selectedProblem, setSelectedProblem] = useState<CodingProblem | null>(null);
  const [code, setCode] = useState<string>('');
  const [activeTab, setActiveTabLocal] = useState<'editor' | 'tests' | 'explanation'>('editor');
  const [running, setRunning] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [allPassed, setAllPassed] = useState(false);

  useEffect(() => {
    const loadProblems = async () => {
      try {
        const data = await api.getCodingProblems();
        setProblems(data);
        if (data.length > 0) {
          setSelectedProblem(data[0]);
          setCode(data[0].starterCode.javascript || '');
        }
      } catch (err) {
        console.error('Failed to load coding problems:', err);
      }
    };
    loadProblems();
  }, []);

  const handleSelectProblem = (problem: CodingProblem) => {
    setSelectedProblem(problem);
    setCode(problem.starterCode.javascript || '');
    setTestResults([]);
    setAllPassed(false);
    setShowHint(false);
  };

  const handleResetStarter = () => {
    if (selectedProblem) {
      setCode(selectedProblem.starterCode.javascript || '');
      setTestResults([]);
      setAllPassed(false);
    }
  };

  const handleRunCode = async () => {
    if (!selectedProblem) return;
    setRunning(true);
    try {
      const match = code.match(/function\s+([a-zA-Z0-9_]+)/);
      const fnName = match ? match[1] : null;

      const evalScript = `
        ${code};
        if (typeof ${fnName} !== 'function') {
          throw new Error('Function ${fnName} not defined in solution');
        }
        return ${fnName}(...args);
      `;

      const runner = new Function('args', evalScript);
      const results = [];
      let passedCount = 0;

      for (const [tcIdx, tc] of selectedProblem.testCases.entries()) {
        const start = performance.now();
        let actual;
        let pass = false;
        let errorMsg = null;

        try {
          actual = runner(tc.input);
          pass = JSON.stringify(actual) === JSON.stringify(tc.expectedOutput);
        } catch (err: any) {
          errorMsg = err.message || String(err);
        }
        const timeMs = Math.round((performance.now() - start) * 100) / 100;

        if (pass) passedCount++;
        results.push({
          id: `case-${tcIdx}`,
          input: tc.input,
          expected: tc.expectedOutput,
          actual: actual !== undefined ? actual : 'Execution Failed',
          passed: pass,
          error: errorMsg,
          timeMs
        });
      }

      setTestResults(results);
      const isWinner = passedCount === selectedProblem.testCases.length;
      setAllPassed(isWinner);

      if (isWinner) {
        await api.runCodingChallenge(selectedProblem.id, code, 'javascript');
        celebrate(`All test gates passed! Earned +${selectedProblem.xpReward || 150} XP!`);
        await refreshStudent();
      }
    } catch (err: any) {
      setTestResults([{
        id: 'runtime-err',
        input: 'Syntax / Parse',
        expected: 'Valid JS',
        actual: err.message,
        passed: false,
        error: err.message,
        timeMs: 0
      }]);
    } finally {
      setRunning(false);
      setActiveTabLocal('tests');
    }
  };

  if (!selectedProblem) {
    return <div className="p-8 text-slate-400 font-mono">Loading developer coding arena...</div>;
  }

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <Terminal className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Coding & DSA Arena
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Understanding-first problem solving. Real algorithmic verification with time & space complexity constraints.
          </p>
        </div>

        {/* Problem Selector Bar */}
        <div className="flex items-center gap-2 overflow-x-auto bg-[#0d1117] p-1.5 rounded-2xl border border-slate-800">
          {problems.map(p => (
            <button
              key={p.id}
              onClick={() => handleSelectProblem(p)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
                selectedProblem.id === p.id
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>
      </div>

      {/* Ascendr Split-Screen Workspace (Prompt Left, Editor Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Problem Statement & Constraints */}
        <div className="bootdev-card p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-indigo-300 uppercase bg-indigo-500/15 px-2.5 py-0.5 rounded-full border border-indigo-500/30">
                  {selectedProblem.category}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase ${
                  selectedProblem.difficulty === 'hard'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {selectedProblem.difficulty}
                </span>
              </div>

              <div className="text-xs font-mono text-slate-400">
                Target: <span className="text-emerald-400 font-bold">{selectedProblem.complexityTarget.time}</span>
              </div>
            </div>

            <h2 className="text-xl font-bold text-white font-mono">{selectedProblem.title}</h2>

            <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans bg-[#090d16] p-4 rounded-2xl border border-slate-800">
              {selectedProblem.prompt}
            </div>

            {/* Hint Accordion */}
            <div>
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-xs font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 font-bold transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Hide Algorithmic Invariant Hint' : 'Show Algorithmic Invariant Hint'}
              </button>
              {showHint && (
                <div className="mt-2 p-3.5 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 text-xs text-indigo-200 animate-in fade-in leading-relaxed font-sans">
                  💡 {selectedProblem.hint}
                </div>
              )}
            </div>

            {/* Time & Space Complexity Card */}
            <div className="p-4 rounded-2xl bg-[#090d16] border border-slate-800 space-y-2">
              <span className="text-xs font-mono uppercase font-bold text-slate-400 block">
                Production Complexity Budget:
              </span>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">TIME TARGET</span>
                  <span className="text-emerald-400 font-bold text-sm">{selectedProblem.complexityTarget.time}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">SPACE TARGET</span>
                  <span className="text-emerald-400 font-bold text-sm">{selectedProblem.complexityTarget.space}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs font-mono text-amber-400 font-bold">
              Reward: +{selectedProblem.xpReward || 150} XP
            </span>
            <button
              onClick={() => setActiveTabLocal('explanation')}
              className="text-xs font-mono text-indigo-400 hover:underline flex items-center gap-1"
            >
              Why this problem matters in production →
            </button>
          </div>
        </div>

        {/* Right: Code Editor & Sandboxed Terminal Runner */}
        <div className="rounded-2xl border border-slate-800 bg-[#090d16] flex flex-col justify-between overflow-hidden shadow-2xl">
          {/* Editor Header Bar */}
          <div className="px-4 py-3 bg-[#0d1117] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="text-xs font-mono text-slate-400 ml-2">solution.js (JavaScript V8)</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleResetStarter}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Reset starter template"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleRunCode}
                disabled={running}
                className="rpg-btn flex items-center gap-1.5 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs shadow-md transition-all disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {running ? 'Executing...' : 'Run Tests'}
              </button>
            </div>
          </div>

          {/* Code Textarea Area */}
          <div className="p-4 flex-1 font-mono text-xs text-emerald-400 leading-relaxed min-h-[300px]">
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              className="w-full h-full min-h-[280px] bg-transparent text-emerald-300 font-mono text-xs focus:outline-none resize-none leading-relaxed selection:bg-indigo-500/40"
              spellCheck={false}
              placeholder="// Write your algorithmic solution here..."
            />
          </div>

          {/* Test Results Output Drawer (Ascendr Terminal style) */}
          <div className="border-t border-slate-800 bg-[#0c1017] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase text-slate-300">
                  Test Suite Verification
                </span>
                {allPassed && (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                    ALL GATES PASSED ✓
                  </span>
                )}
              </div>

              <span className="text-[11px] font-mono text-slate-500">
                {testResults.filter(t => t.passed).length}/{selectedProblem.testCases.length} Passed
              </span>
            </div>

            {testResults.length > 0 ? (
              <div className="space-y-2 max-h-40 overflow-y-auto font-mono text-xs">
                {testResults.map((tr, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border flex items-center justify-between ${
                      tr.passed
                        ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-950/20 border-rose-500/40 text-rose-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {tr.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                      )}
                      <span className="truncate max-w-[200px]">
                        Input: {JSON.stringify(tr.input)}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-[11px]">
                      <span>Exp: {JSON.stringify(tr.expected)}</span>
                      <span>Got: {JSON.stringify(tr.actual)}</span>
                      <span className="text-slate-500">{tr.timeMs}ms</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center font-mono text-xs text-slate-500">
                Click "Run Tests" to execute your solution against our V8 unit test gates.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
