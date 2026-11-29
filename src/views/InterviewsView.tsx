import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { InterviewSession, InterviewTurn } from '../../server/types';
import {
  Mic,
  MessageSquare,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  BookOpen,
  Building2,
  Send,
  Award,
  Zap,
  ArrowRight,
  TrendingUp,
  ShieldAlert
} from 'lucide-react';

export const InterviewsView: React.FC = () => {
  const { student, celebrate } = useStudent();
  const [selectedCompany, setSelectedCompany] = useState<string>('comp_google');
  const [roundType, setRoundType] = useState<string>('technical');
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [userTranscript, setUserTranscript] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const companies = [
    { id: 'comp_google', name: 'Google (Alphabet)', role: 'Software Engineer (SWE Intern / L3)' },
    { id: 'comp_amazon', name: 'Amazon', role: 'Software Development Engineer (SDE I)' },
    { id: 'comp_qualcomm', name: 'Qualcomm', role: 'Embedded Firmware & Systems Engineer' },
    { id: 'comp_startups', name: 'High-Growth Tech Startups', role: 'Full-Stack Systems Engineer' }
  ];

  const handleStartSession = async () => {
    setLoading(true);
    try {
      const activeComp = companies.find(c => c.id === selectedCompany) || companies[0];
      const newSession = await api.startInterview(selectedCompany, activeComp.role, roundType, 'text');
      setSession(newSession);
      setUserTranscript('');
      celebrate(`Started Mock Interview session with ${activeComp.name}!`);
    } catch (err) {
      console.error('Failed to start interview:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendResponse = async () => {
    if (!session || !userTranscript.trim()) return;
    setLoading(true);
    try {
      const result = await api.respondInterview(session.sessionId, userTranscript.trim());
      setSession(result.session);
      setUserTranscript('');

      if (result.session.status === 'completed') {
        celebrate(`Interview Round Completed! Overall Score: ${result.session.finalSummary?.overallScore}/100.`);
      } else {
        celebrate('Response evaluated! Turn progressed to next technical probe.');
      }
    } catch (err) {
      console.error('Failed to process interview response:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#19243a]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <Mic className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-display">
              Turn-by-Turn Conversational AI Interview Simulator
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time back-and-forth technical assessment with instant STAR evaluation, architectural probe follow-ups, and company-specific scoring.
          </p>
        </div>

        {/* Company & Round Config */}
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={selectedCompany}
            onChange={e => setSelectedCompany(e.target.value)}
            disabled={session !== null && session.status === 'in_progress'}
            className="bg-[#0a0f1d] border border-[#233554] rounded-xl px-3 py-1.5 text-xs text-white"
          >
            {companies.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            value={roundType}
            onChange={e => setRoundType(e.target.value)}
            disabled={session !== null && session.status === 'in_progress'}
            className="bg-[#0a0f1d] border border-[#233554] rounded-xl px-3 py-1.5 text-xs text-white"
          >
            <option value="technical">Technical Architecture & Concurrency</option>
            <option value="behavioral">STAR Behavioral & Leadership</option>
            <option value="system_design">System Design & Scale</option>
          </select>

          {(!session || session.status === 'completed') && (
            <button
              onClick={handleStartSession}
              disabled={loading}
              className="ascendr-btn-primary px-4 py-1.5 text-xs font-bold shadow-md flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{loading ? 'Starting...' : session ? 'New Round' : 'Start Simulation'}</span>
            </button>
          )}
        </div>
      </div>

      {!session ? (
        /* Empty State / Briefing */
        <div className="ascendr-card p-8 text-center space-y-4 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-300 mx-auto">
            <Mic className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white font-display">Ready for Your Mock Technical Evaluation?</h3>
          <p className="text-xs text-slate-300 leading-relaxed max-w-lg mx-auto">
            You will participate in a multi-turn conversational interview tailored for {companies.find(c => c.id === selectedCompany)?.name}.
            The AI interviewer listens, evaluates your reasoning on latency, concurrency, and trade-offs, and issues follow-up probes just like a senior engineering manager.
          </p>
          <button
            onClick={handleStartSession}
            disabled={loading}
            className="ascendr-btn-primary px-6 py-2.5 text-xs font-bold shadow-lg"
          >
            {loading ? 'Initializing...' : 'Begin 3-Turn Technical Assessment'}
          </button>
        </div>
      ) : (
        /* Live Turn-by-Turn Studio */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Chat History & Input */}
          <div className="lg:col-span-2 space-y-4">
            {/* Turns Timeline */}
            <div className="space-y-4">
              {session.turns.slice(0, session.currentTurnIndex + 1).map((turn, idx) => {
                return (
                  <div key={idx} className="space-y-3">
                    {/* Interviewer Message */}
                    <div className="p-4 rounded-2xl bg-[#0e1627] border border-cyan-500/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5" /> AI Senior Interviewer • Turn 0{turn.turnIndex}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
                          {session.targetRole}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-100 font-sans leading-relaxed">
                        {turn.question}
                      </p>
                    </div>

                    {/* Student Answer (if given) */}
                    {turn.studentAnswer && (
                      <div className="p-4 rounded-2xl bg-[#111827] border border-slate-700/60 ml-6 space-y-2">
                        <span className="text-[10px] font-mono uppercase font-bold text-amber-400">
                          Candidate Defense:
                        </span>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                          {turn.studentAnswer}
                        </p>

                        {/* Turn Evaluation Diagnostic Pill */}
                        {turn.evaluation && (
                          <div className="mt-3 pt-3 border-t border-[#1c2c47] space-y-2 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-mono font-bold text-emerald-400">
                                Turn Score: {turn.evaluation.score}/100
                              </span>
                            </div>
                            <p className="text-slate-300 font-mono text-[11px]">
                              <strong>Strengths:</strong> {turn.evaluation.strengths.join(' ')}
                            </p>
                            {turn.evaluation.missingConcepts.length > 0 && (
                              <p className="text-amber-300 font-mono text-[11px]">
                                <strong>Consider Next Time:</strong> {turn.evaluation.missingConcepts.join(' ')}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Input Box for Current Turn */}
            {session.status === 'in_progress' && (
              <div className="ascendr-card p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold text-slate-300 uppercase">
                    Your Response to Turn 0{session.currentTurnIndex + 1}:
                  </label>
                  <span className="text-[11px] font-mono text-slate-500">
                    Walk through trade-offs, metrics, and technical justification
                  </span>
                </div>

                <textarea
                  value={userTranscript}
                  onChange={e => setUserTranscript(e.target.value)}
                  placeholder="Explain your architectural decisions, data structures, concurrency handling, and performance metrics..."
                  className="w-full h-36 p-4 rounded-xl bg-[#080d17] border border-[#19243a] text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans resize-none leading-relaxed"
                />

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-mono text-slate-500">
                    Tip: Use STAR framework (Situation → Task → Action → Result)
                  </span>
                  <button
                    onClick={handleSendResponse}
                    disabled={loading || !userTranscript.trim()}
                    className="ascendr-btn-primary px-5 py-2 text-xs font-bold shadow-md flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{loading ? 'Evaluating...' : 'Submit Turn Response'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Col: Session Scorecard & Diagnostics */}
          <div className="space-y-4">
            {/* Final Summary Card (if finished) */}
            {session.status === 'completed' && session.finalSummary && (
              <div className="ascendr-card p-6 space-y-4 border-emerald-500/40">
                <div className="flex items-center justify-between pb-3 border-b border-[#19243a]">
                  <span className="text-xs font-mono uppercase font-bold text-emerald-400">Assessment Complete</span>
                  <Award className="w-5 h-5 text-emerald-400" />
                </div>

                <div className="text-center py-2">
                  <div className="text-4xl font-extrabold text-white font-mono">{session.finalSummary.overallScore}</div>
                  <div className="text-xs font-mono text-slate-400 mt-1">Composite Interview Readiness Index</div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#19243a]">
                  <span className="text-xs font-mono uppercase font-bold text-amber-400 block">Evaluator Recommendations:</span>
                  <div className="space-y-1.5 text-xs text-slate-300">
                    {session.finalSummary.keyRecommendations.map((rec, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400">•</span>
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleStartSession}
                  className="ascendr-btn-primary w-full py-2.5 text-xs font-bold shadow-md mt-3 flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Start Another Round</span>
                </button>
              </div>
            )}

            {/* Preparation Expectations Guide */}
            <div className="ascendr-card p-5 space-y-3">
              <span className="text-xs font-mono uppercase font-bold text-cyan-400 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Hiring Bar Dimensions
              </span>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="p-2.5 rounded-lg bg-[#080d17] border border-[#162238]">
                  <strong className="text-white block font-mono text-[11px]">1. Architectural Depth:</strong>
                  <span>Always mention latency, space complexity, and failure edge-cases.</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#080d17] border border-[#162238]">
                  <strong className="text-white block font-mono text-[11px]">2. Quantified Results:</strong>
                  <span>State numbers: e.g. "Reduced query latency by 45% using composite indexes".</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#080d17] border border-[#162238]">
                  <strong className="text-white block font-mono text-[11px]">3. Verbal Poise:</strong>
                  <span>Eliminate filler words. Take 1 second to think before speaking.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
