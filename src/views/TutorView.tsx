import React, { useState, useEffect, useRef } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import {
  AgentSession,
  AgentTurn,
  AgentCitation,
  AgentActionProposal,
  AgentResearchStage
} from '../../server/types';
import {
  Bot,
  Send,
  Sparkles,
  ExternalLink,
  Plus,
  Trash2,
  Copy,
  Check,
  Download,
  Search,
  BookOpen,
  Building2,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  Key,
  Compass,
  ArrowRight,
  Layers,
  ChevronRight,
  RotateCcw
} from 'lucide-react';

// Lightweight High-Fidelity Markdown Parser
const FormattedMarkdown: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');

  const formatInline = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-white">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="px-1.5 py-0.5 rounded bg-[#070d1a] text-cyan-300 font-mono text-[11px] border border-cyan-500/30">
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={i} className="text-amber-200">{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  return (
    <div className="space-y-2 text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1.5" />;

        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className="font-display font-bold text-base sm:text-lg text-white pt-2 pb-1 border-b border-slate-800/80 flex items-center gap-2">
              <span className="text-cyan-400">✦</span>
              <span>{formatInline(trimmed.slice(4))}</span>
            </h3>
          );
        }

        if (trimmed.startsWith('#### ')) {
          return (
            <h4 key={idx} className="font-display font-bold text-sm sm:text-base text-amber-300 pt-1.5 pb-0.5">
              {formatInline(trimmed.slice(5))}
            </h4>
          );
        }

        if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 sm:pl-2">
              <span className="text-cyan-400 text-xs mt-0.5 flex-shrink-0">◆</span>
              <div className="flex-1">{formatInline(trimmed.slice(2))}</div>
            </div>
          );
        }

        const numMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1 sm:pl-2">
              <span className="font-mono font-bold text-[10px] px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 flex-shrink-0 mt-0.5">
                {numMatch[1]}
              </span>
              <div className="flex-1">{formatInline(numMatch[2])}</div>
            </div>
          );
        }

        return <p key={idx}>{formatInline(trimmed)}</p>;
      })}
    </div>
  );
};

export const TutorView: React.FC = () => {
  const { student, celebrate, setActiveTab } = useStudent();

  // State: Sessions & Active Chat
  const [sessions, setSessions] = useState<AgentSession[]>([]);
  const [activeSession, setActiveSession] = useState<AgentSession | null>(null);
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [telemetryStages, setTelemetryStages] = useState<AgentResearchStage[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showConfigModal, setShowConfigModal] = useState(false);

  // Provider Status
  const [providerStatus, setProviderStatus] = useState<{
    geminiConfigured: boolean;
    geminiModel: string;
    tavilyConfigured: boolean;
    cachedSearchesCount: number;
    budgetStatus: string;
  }>({
    geminiConfigured: false,
    geminiModel: 'gemini-2.0-flash',
    tavilyConfigured: false,
    cachedSearchesCount: 0,
    budgetStatus: 'Free-Tier Optimized (₹0 Budget)'
  });

  // Research Modes
  const [mode, setMode] = useState<string>('unified');

  const modes = [
    { id: 'unified', label: 'Unified Career Guide', icon: Sparkles, color: 'text-amber-400' },
    { id: 'deep_research', label: 'Deep Web Research', icon: Search, color: 'text-cyan-400' },
    { id: 'company', label: 'Company & Roles Intel', icon: Building2, color: 'text-indigo-400' },
    { id: 'jobs', label: 'Internships & Fresher Jobs', icon: Briefcase, color: 'text-emerald-400' },
    { id: 'planner', label: 'Learning Roadmap Planner', icon: BookOpen, color: 'text-purple-400' },
    { id: 'higher_ed', label: 'Higher Ed (MS / GATE)', icon: GraduationCap, color: 'text-rose-400' }
  ];

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load Provider Status & Sessions on Mount
  useEffect(() => {
    loadStatus();
    loadSessions();
  }, []);

  const loadStatus = async () => {
    try {
      const status = await api.getAgentStatus();
      setProviderStatus(status);
    } catch (e) {
      console.error('Failed to load agent provider status', e);
    }
  };

  const loadSessions = async () => {
    try {
      const sessList = await api.getAgentSessions();
      setSessions(sessList);
      if (sessList.length > 0) {
        selectSession(sessList[0].id);
      } else {
        createNewSession();
      }
    } catch (e) {
      console.error('Failed to load agent sessions', e);
    }
  };

  const selectSession = async (id: string) => {
    setActiveSessionId(id);
    try {
      const sess = await api.getAgentSession(id);
      setActiveSession(sess);
      setMode(sess.mode || 'unified');
    } catch (e) {
      console.error('Failed to load session details', e);
    }
  };

  const createNewSession = async (customMode?: string) => {
    try {
      const newSess = await api.createAgentSession({
        mode: customMode || mode,
        initialTitle: 'New Career Research Odyssey'
      });
      setSessions(prev => [newSess, ...prev]);
      setActiveSessionId(newSess.id);
      setActiveSession(newSess);
    } catch (e) {
      console.error('Failed to create new session', e);
    }
  };

  const deleteSession = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await api.deleteAgentSession(id);
      const remaining = sessions.filter(s => s.id !== id);
      setSessions(remaining);
      if (activeSessionId === id) {
        if (remaining.length > 0) {
          selectSession(remaining[0].id);
        } else {
          createNewSession();
        }
      }
    } catch (e) {
      console.error('Failed to delete session', e);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeSession?.turns, loading, telemetryStages]);

  // Handle Send Query
  const handleSend = async (queryText?: string) => {
    const q = (queryText || input).trim();
    if (!q || !activeSessionId || loading) return;

    setInput('');
    setLoading(true);

    // Initial Telemetry Stages
    setTelemetryStages([
      { stage: 'Analyzing query intent & injecting student profile', timestamp: new Date().toISOString(), status: 'active' },
      { stage: 'Tavily web retrieval & source verification', timestamp: '', status: 'pending' },
      { stage: 'Cross-referencing branch & skills matrix', timestamp: '', status: 'pending' },
      { stage: 'Synthesizing evidence & platform action proposals', timestamp: '', status: 'pending' }
    ]);

    try {
      // Simulate telemetry step transition for UI feedback
      setTimeout(() => {
        setTelemetryStages(prev => [
          { ...prev[0], status: 'done' },
          { ...prev[1], status: 'active' },
          prev[2],
          prev[3]
        ]);
      }, 700);

      const res = await api.sendAgentChat({
        sessionId: activeSessionId,
        userQuery: q,
        mode: mode
      });

      setTelemetryStages([
        { stage: 'Analyzing query intent & injecting student profile', timestamp: '', status: 'done' },
        { stage: 'Tavily web retrieval & source verification', timestamp: '', status: 'done' },
        { stage: 'Cross-referencing branch & skills matrix', timestamp: '', status: 'done' },
        { stage: 'Synthesizing evidence & platform action proposals', timestamp: '', status: 'done' }
      ]);

      setActiveSession(res.session);

      // Update sessions list title if it was first turn
      setSessions(prev =>
        prev.map(s => (s.id === res.session.id ? res.session : s))
      );

      celebrate('AI Career Research synthesized with verified evidence!');
    } catch (err: any) {
      console.error('Agent chat error:', err);
    } finally {
      setLoading(false);
      setTimeout(() => setTelemetryStages([]), 2500);
    }
  };

  // Handle Platform Action Execution (1-click tool execution)
  const handleExecuteAction = async (action: AgentActionProposal) => {
    try {
      const res = await api.executeAgentAction(action);
      if (res.success) {
        celebrate(res.message);
        // Mark action as executed locally in the current view
        if (activeSession) {
          const updatedTurns = activeSession.turns.map(turn => {
            if (turn.actionProposals) {
              const updatedActions = turn.actionProposals.map(act =>
                act.id === action.id ? { ...act, status: 'executed' as const } : act
              );
              return { ...turn, actionProposals: updatedActions };
            }
            return turn;
          });
          setActiveSession({ ...activeSession, turns: updatedTurns });
        }
      } else {
        alert(res.message);
      }
    } catch (e: any) {
      console.error('Failed to execute action', e);
    }
  };

  // Copy turn text to clipboard
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Export report to Markdown
  const handleExportMarkdown = (turn: AgentTurn) => {
    let md = `# Ascendr Career Intelligence Report\n`;
    md += `**Date:** ${new Date(turn.timestamp).toLocaleString()}\n`;
    md += `**Mode:** ${turn.mode || 'Career Research'}\n\n`;
    md += turn.text + `\n\n`;

    if (turn.citations && turn.citations.length > 0) {
      md += `## Verified Research Citations\n`;
      turn.citations.forEach((c, idx) => {
        md += `${idx + 1}. [${c.title}](${c.url}) — *${c.sourceReliability.toUpperCase()}* (${c.retrievalDate})\n`;
      });
    }

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ascendr-Research-Report-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-20 animate-in fade-in">
      {/* ========================================================================= */}
      {/* 1. MASTER HEADER & PROVIDER STATUS BAR                                    */}
      {/* ========================================================================= */}
      <div className="ascendr-card p-6 sm:p-7 relative overflow-hidden bg-gradient-to-r from-[#0c1322] via-[#080d19] to-[#121929] border-cyan-500/30">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="p-2.5 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-amber-500/20 text-cyan-400 border border-cyan-500/40 shadow-lg">
                <Bot className="w-6 h-6" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
                    AI Career Research Agent
                  </h1>
                  <span className="font-pixel text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
                    ✦ ZERO BUDGET ENGINE
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Combines ChatGPT reasoning, Perplexity live citations, and a professional career advisor tailored to your college degree.
                </p>
              </div>
            </div>
          </div>

          {/* Provider Telemetry Status & Free-Tier Setup Button */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="px-3.5 py-2 rounded-xl bg-[#080e1b] border border-slate-800 text-xs font-mono space-y-1">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${providerStatus.geminiConfigured ? 'bg-emerald-400 animate-ping' : 'bg-cyan-400'}`} />
                <span className="text-slate-300 font-bold">
                  Gemini API: {providerStatus.geminiConfigured ? 'Connected (Free)' : 'Built-in Intel Active'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className={`w-2 h-2 rounded-full ${providerStatus.tavilyConfigured ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                <span>
                  Tavily Research: {providerStatus.tavilyConfigured ? 'Live Web Active' : 'Curated Citations Active'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowConfigModal(true)}
              className="ascendr-btn-dark px-3.5 py-2.5 text-xs font-bold flex items-center gap-1.5 text-cyan-300"
              title="Configure free Gemini and Tavily API keys"
            >
              <Key className="w-3.5 h-3.5 text-cyan-400" />
              <span>API Config (₹0)</span>
            </button>
          </div>
        </div>

        {/* Specialized Research Modes Switcher */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto pb-1">
          {modes.map(m => {
            const Icon = m.icon;
            const isSelected = mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 shadow-md shadow-cyan-950/40'
                    : 'bg-[#090f1d] text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${m.color}`} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. TWO-COLUMN WORKSPACE: SESSION DRAWER + INTERACTIVE RESEARCH CHAT        */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Column: Session History Drawer */}
        <div className="lg:col-span-1 ascendr-card p-4 space-y-4 bg-[#0a0f1d] border-slate-800">
          <div className="flex items-center justify-between">
            <span className="font-pixel text-xs text-amber-400 uppercase font-bold tracking-wider">
              Research Sessions
            </span>
            <button
              onClick={() => createNewSession()}
              className="p-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition-colors"
              title="Start a new research chat"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
            {sessions.map(s => {
              const isActive = s.id === activeSessionId;
              return (
                <div
                  key={s.id}
                  onClick={() => selectSession(s.id)}
                  className={`group p-2.5 rounded-xl text-xs cursor-pointer transition-all flex items-center justify-between border ${
                    isActive
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200 font-bold'
                      : 'bg-[#0d1424] hover:bg-[#131d33] border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="min-w-0 flex-1 truncate pr-2">
                    <div className="truncate">{s.title || 'Career Research'}</div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {new Date(s.updatedAt || s.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <button
                    onClick={e => deleteSession(s.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 transition-opacity"
                    title="Delete session"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Quick Prompts Box */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <span className="font-pixel text-[10px] text-slate-400 uppercase font-bold">
              Suggested Odysseys
            </span>
            <div className="space-y-1 text-xs">
              {[
                'Top 3 skills for Backend SWE at Google?',
                '6-month study roadmap for Distributed Systems',
                'Internship hiring trends in India for CSE',
                'What capstone will impress tech recruiters?'
              ].map((suggestion, sIdx) => (
                <button
                  key={sIdx}
                  onClick={() => handleSend(suggestion)}
                  className="w-full text-left p-2 rounded-lg bg-[#0d1424] hover:bg-[#162138] border border-slate-800 text-[11px] text-slate-300 hover:text-cyan-300 transition-colors truncate block"
                >
                  ✦ {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Research Chat Conversation */}
        <div className="lg:col-span-3 ascendr-card p-5 sm:p-6 bg-[#080d17] border-cyan-500/30 flex flex-col min-h-[650px] justify-between">
          {/* Conversation Stream */}
          <div className="space-y-6 flex-1 overflow-y-auto pr-1">
            {(!activeSession || activeSession.turns.length === 0) && (
              <div className="text-center py-16 space-y-4 max-w-md mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto animate-float">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Welcome to Your AI Career Intelligence Studio
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Ask any question about software engineering trajectories, interview expectations, company hiring benchmarks, or skill gap remediation.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <button
                    onClick={() => handleSend('What skills should I learn this semester to become a high-demand Backend Systems Engineer?')}
                    className="ascendr-btn-gold px-4 py-2 text-xs font-bold"
                  >
                    <span>Launch Trajectory Audit</span>
                  </button>
                </div>
              </div>
            )}

            {/* Render Turns */}
            {activeSession?.turns.map(turn => {
              const isAgent = turn.sender === 'agent';
              return (
                <div
                  key={turn.id}
                  className={`flex gap-3 sm:gap-4 ${isAgent ? 'items-start' : 'items-start justify-end'}`}
                >
                  {isAgent && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 border border-cyan-400/40 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`rounded-2xl p-4 sm:p-5 max-w-3xl space-y-4 text-xs sm:text-sm leading-relaxed ${
                      isAgent
                        ? 'bg-[#0d1424] border border-cyan-500/25 text-slate-200 shadow-xl'
                        : 'bg-gradient-to-r from-cyan-900/60 to-indigo-900/60 border border-cyan-500/40 text-white ml-auto'
                    }`}
                  >
                    {/* Turn Content */}
                    <FormattedMarkdown content={turn.text} />

                    {/* Verified Citations List (Perplexity-style) */}
                    {isAgent && turn.citations && turn.citations.length > 0 && (
                      <div className="pt-3 border-t border-slate-800 space-y-2">
                        <div className="flex items-center gap-1.5 font-pixel text-xs text-amber-400 uppercase font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                          <span>Verified Research Sources & Citations</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {turn.citations.map((cite, cIdx) => (
                            <a
                              key={cIdx}
                              href={cite.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2.5 rounded-xl bg-[#090f1d] hover:bg-[#121a2f] border border-slate-800 hover:border-cyan-500/40 transition-colors flex items-start justify-between gap-2 group"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold text-white group-hover:text-cyan-300 truncate">
                                  {cite.title}
                                </div>
                                <div className="text-[10px] font-mono text-slate-400 truncate">
                                  {cite.url}
                                </div>
                              </div>
                              <span className="font-pixel text-[9px] px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 flex-shrink-0">
                                {cite.sourceReliability.toUpperCase()}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Platform Action Proposals (1-Click Tool Execution) */}
                    {isAgent && turn.actionProposals && turn.actionProposals.length > 0 && (
                      <div className="pt-3 border-t border-slate-800 space-y-2.5">
                        <div className="flex items-center gap-1.5 font-pixel text-xs text-cyan-300 uppercase font-bold">
                          <Layers className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Actionable Platform Proposals (1-Click)</span>
                        </div>
                        <div className="space-y-2">
                          {turn.actionProposals.map(action => {
                            const isExecuted = action.status === 'executed';
                            return (
                              <div
                                key={action.id}
                                className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                                  isExecuted
                                    ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200'
                                    : 'bg-[#0f172a] border-amber-500/30 text-white'
                                }`}
                              >
                                <div>
                                  <div className="font-bold text-xs flex items-center gap-1.5">
                                    <span>✦ {action.title}</span>
                                    {isExecuted && (
                                      <span className="font-pixel text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-500/30">
                                        EXECUTED ✓
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[11px] text-slate-400 mt-0.5">
                                    {action.description}
                                  </div>
                                </div>

                                {!isExecuted && (
                                  <button
                                    onClick={() => handleExecuteAction(action)}
                                    className="ascendr-btn-gold px-3.5 py-1.5 text-xs font-bold whitespace-nowrap flex-shrink-0"
                                  >
                                    Execute Action
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Suggested Follow-ups */}
                    {isAgent && turn.suggestedFollowUps && turn.suggestedFollowUps.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {turn.suggestedFollowUps.map((followUp, fIdx) => (
                          <button
                            key={fIdx}
                            onClick={() => handleSend(followUp)}
                            className="px-2.5 py-1 rounded-lg bg-[#090f1d] hover:bg-[#121c33] border border-slate-800 text-[11px] font-mono text-cyan-300 hover:text-white transition-colors"
                          >
                            ↳ {followUp}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Bottom Utility Bar (Copy / Export / Timestamp) */}
                    {isAgent && (
                      <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleCopyText(turn.text, turn.id)}
                            className="hover:text-cyan-400 flex items-center gap-1 transition-colors"
                          >
                            {copiedId === turn.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === turn.id ? 'Copied' : 'Copy'}</span>
                          </button>
                          <button
                            onClick={() => handleExportMarkdown(turn)}
                            className="hover:text-amber-400 flex items-center gap-1 transition-colors"
                          >
                            <Download className="w-3 h-3" />
                            <span>Export .md</span>
                          </button>
                        </div>
                        <span>{new Date(turn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Real-time Research Telemetry Stages Bar */}
            {loading && (
              <div className="p-4 rounded-2xl bg-[#0c1424] border border-cyan-500/40 space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                    <span className="font-pixel text-xs font-bold text-cyan-300 uppercase tracking-wider">
                      Research Telemetry in Progress...
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-amber-400">
                    Engine: {providerStatus.geminiModel}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {telemetryStages.map((stg, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-2 text-xs font-mono"
                    >
                      {stg.status === 'done' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      ) : stg.status === 'active' ? (
                        <div className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-slate-700 flex-shrink-0" />
                      )}
                      <span className={stg.status === 'done' ? 'text-slate-400' : stg.status === 'active' ? 'text-cyan-200 font-bold' : 'text-slate-600'}>
                        {stg.stage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Query Input Box */}
          <div className="pt-4 border-t border-slate-800 mt-4 space-y-2">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder={`Ask anything in ${modes.find(m => m.id === mode)?.label || 'Career Research'} mode...`}
                disabled={loading}
                className="w-full pl-4 pr-14 py-3.5 rounded-2xl bg-[#0d1424] border border-cyan-500/30 focus:border-cyan-400 text-sm text-white placeholder-slate-500 focus:outline-none shadow-inner"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || loading}
                className="absolute right-2 px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 text-white font-bold transition-all shadow-md"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
              <span>Enter to submit • Grounded in student profile ({student?.branch || 'Engineering'})</span>
              <span className="text-amber-400 font-pixel">✦ 100% Free Tier</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. FREE-TIER API CONFIGURATION MODAL (Zero Budget Setup Instructions)     */}
      {/* ========================================================================= */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="ascendr-card p-6 sm:p-8 max-w-xl w-full bg-[#0a101d] border-cyan-500/40 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-400" />
                <h3 className="font-display text-lg font-bold text-white">
                  Zero-Budget API Provider Configuration
                </h3>
              </div>
              <button
                onClick={() => setShowConfigModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
              <p>
                Ascendr is engineered with a strict <strong>₹0 API budget</strong>. The platform works out of the box with high-fidelity local career intelligence. You can seamlessly connect official free-tier API keys:
              </p>

              <div className="p-3.5 rounded-xl bg-[#0d1628] border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-cyan-300">1. Google Gemini API (Primary AI)</span>
                  <span className="font-pixel text-[10px] text-emerald-400">FREE TIER</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Provides reasoning and multi-turn career planning. Get a free API key at{' '}
                  <a
                    href="https://aistudio.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 underline"
                  >
                    Google AI Studio
                  </a>.
                </p>
                <div className="p-2 rounded bg-[#060a12] font-mono text-[11px] text-amber-300">
                  GEMINI_API_KEY=your_gemini_api_key_here
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0d1628] border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-cyan-300">2. Tavily API (Live Web Search)</span>
                  <span className="font-pixel text-[10px] text-emerald-400">1,000 FREE / MO</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Powers live source retrieval, official company openings, and citations. Get a free key at{' '}
                  <a
                    href="https://app.tavily.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 underline"
                  >
                    app.tavily.com
                  </a>.
                </p>
                <div className="p-2 rounded bg-[#060a12] font-mono text-[11px] text-amber-300">
                  TAVILY_API_KEY=your_tavily_api_key_here
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#141b2a] border border-slate-700 text-[11px] text-slate-300">
                <strong>Where to set:</strong> Place your keys inside the server's <code>.env</code> file in your Ascendr directory. The server reloads them automatically without touching client code.
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowConfigModal(false)}
                className="ascendr-btn-gold px-6 py-2 text-xs font-bold"
              >
                Close & Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
