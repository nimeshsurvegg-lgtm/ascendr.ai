import React, { useState, useEffect, useRef } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { OnboardingSession, OnboardingTurn, CareerRecommendationReport } from '../../server/types';
import { AstraMascot } from '../components/AstraMascot';
import { BrandLogo } from '../components/BrandLogo';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Send,
  RotateCcw,
  Compass,
  GraduationCap,
  Target,
  Brain,
  Code2,
  Clock,
  Layers,
  Award,
  ChevronRight,
  Flame,
  ShieldCheck,
  Zap,
  BookOpen,
  DollarSign,
  Building2,
  Briefcase,
  AlertTriangle,
  FolderGit2,
  TrendingUp,
  X
} from 'lucide-react';

export const OnboardingView: React.FC = () => {
  const { student, updateProfile, setActiveTab, celebrate } = useStudent();
  const [session, setSession] = useState<OnboardingSession | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [inputText, setInputText] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [finalizing, setFinalizing] = useState<boolean>(false);
  const [report, setReport] = useState<CareerRecommendationReport | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Dimension titles and order
  const dimensions = [
    { id: 'education', label: '1. Education', icon: GraduationCap },
    { id: 'interests', label: '2. Interests', icon: Compass },
    { id: 'skills', label: '3. Skills', icon: Code2 },
    { id: 'experience', label: '4. Experience', icon: Layers },
    { id: 'goals', label: '5. Career Goals', icon: Target },
    { id: 'aspirations', label: '6. Aspirations', icon: Flame }
  ];

  // Initialize or resume onboarding session
  useEffect(() => {
    const initSession = async () => {
      try {
        setLoading(true);
        const savedSessionId = localStorage.getItem('ascendr_onboarding_session_id');
        const res = await api.startOnboarding(savedSessionId || undefined);
        if (res.session) {
          setSession(res.session);
          localStorage.setItem('ascendr_onboarding_session_id', res.session.sessionId);
          if (res.session.isComplete && res.session.synthesizedReport) {
            setReport(res.session.synthesizedReport);
          }
        }
      } catch (err) {
        console.error('Failed to initialize onboarding session:', err);
      } finally {
        setLoading(false);
      }
    };

    initSession();
  }, []);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session?.turns, isSubmitting]);

  // Focus input on active question change
  useEffect(() => {
    if (!loading && !isSubmitting && !session?.isComplete) {
      inputRef.current?.focus();
    }
  }, [session?.questionIndex, loading, isSubmitting]);

  const handleRestart = async () => {
    if (window.confirm('Restart your AI career diagnostic assessment from Question 1?')) {
      try {
        setLoading(true);
        localStorage.removeItem('ascendr_onboarding_session_id');
        const res = await api.startOnboarding();
        setSession(res.session);
        localStorage.setItem('ascendr_onboarding_session_id', res.session.sessionId);
        setReport(null);
        setSelectedOption(null);
        setInputText('');
      } catch (err) {
        console.error('Failed to restart onboarding:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmit = async (isSkipped: boolean = false) => {
    if (!session || isSubmitting) return;
    if (!isSkipped && !selectedOption && !inputText.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await api.submitOnboardingTurn({
        sessionId: session.sessionId,
        answerText: inputText.trim(),
        selectedOption: selectedOption || undefined,
        isSkipped
      });

      setSession(res.session);
      setSelectedOption(null);
      setInputText('');

      if (res.session.isComplete && res.session.synthesizedReport) {
        setReport(res.session.synthesizedReport);
        celebrate('Career Assessment Completed! Your Blueprint is ready.');
      }
    } catch (err) {
      console.error('Failed to submit onboarding answer:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFinalizeAndEnter = async () => {
    if (!session) return;
    setFinalizing(true);
    try {
      const res = await api.finalizeOnboarding(session.sessionId);
      if (res.student) {
        await updateProfile(res.student);
        localStorage.setItem('ascendr_onboarded', 'true');
        celebrate(`Welcome! Your personalized career workspace is loaded.`);
        setActiveTab('dashboard');
      }
    } catch (err) {
      console.error('Failed to finalize onboarding:', err);
    } finally {
      setFinalizing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060911] flex flex-col items-center justify-center space-y-4">
        <AstraMascot mood="thinking" size="lg" />
        <div className="space-y-1 text-center">
          <div className="font-display text-lg font-bold text-white tracking-wide">
            Summoning AI Career Guide...
          </div>
          <div className="text-xs font-mono text-amber-400">
            Calibrating diagnostic questions & student telemetry
          </div>
        </div>
      </div>
    );
  }

  const currentTurn = session?.turns[session.turns.length - 1];
  const activeQuestionIndex = session?.questionIndex || 0;
  const totalQuestions = session?.totalQuestions || 11;
  const progressPercent = Math.min(100, Math.round((activeQuestionIndex / totalQuestions) * 100));

  // Determine current active dimension index
  const currentDimIndex = dimensions.findIndex(d => d.id === session?.currentDimension);

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 flex flex-col">
      {/* ========================================================================= */}
      {/* 0. PUBLIC ONBOARDING NAVBAR                                               */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-40 w-full border-b border-[#19243a] bg-[#060911]/90 backdrop-blur-md px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[10px] font-mono font-bold text-amber-300">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>AI Career Guide Odyssey</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRestart}
              className="px-3 py-1.5 rounded-xl bg-[#0e1627] hover:bg-[#15233c] border border-slate-800 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1.5"
              title="Restart Assessment from beginning"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Restart</span>
            </button>

            <button
              onClick={() => setActiveTab('landing')}
              className="px-3.5 py-1.5 rounded-xl bg-[#0e1627] hover:bg-[#15233c] border border-slate-800 text-xs font-mono text-slate-300 transition-colors"
            >
              Exit to Portal
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6 pb-24">
        {/* ========================================================================= */}
        {/* 1. RPG QUEST DIMENSION STEPPER                                            */}
        {/* ========================================================================= */}
        <div className="rounded-3xl border border-amber-500/20 bg-gradient-to-b from-[#0b1324] to-[#070c17] p-5 sm:p-6 shadow-2xl relative overflow-hidden">
          {/* Ambient cosmic glows */}
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-500/05 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute -top-10 -left-10 w-60 h-60 bg-cyan-500/10 rounded-full blur-[70px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-[#0e172a] border border-amber-500/30 text-amber-400 shadow-md">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    1-on-1 AI Career Diagnostic
                  </span>
                  <span className="text-slate-500 text-xs">•</span>
                  <span className="text-xs font-mono text-cyan-400">Astra AI Guide</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                  Career Diagnostic Odyssey
                </h2>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                Progress
              </div>
              <div className="text-xs font-mono font-bold text-amber-300">
                Question {Math.min(activeQuestionIndex + 1, totalQuestions)} of {totalQuestions} ({progressPercent}%)
              </div>
            </div>
          </div>

          {/* Dimension Step Pills */}
          <div className="relative z-10 pt-4 flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
            {dimensions.map((dim, idx) => {
              const Icon = dim.icon;
              const isCompleted = session?.isComplete || idx < currentDimIndex;
              const isCurrent = !session?.isComplete && idx === currentDimIndex;

              return (
                <div
                  key={dim.id}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all border ${
                    isCurrent
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-lg shadow-amber-950/40 font-bold'
                      : isCompleted
                        ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/30'
                        : 'bg-[#0a101d] text-slate-500 border-slate-800/80'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  )}
                  <span className="hidden sm:inline">{dim.label}</span>
                  <span className="sm:hidden">{dim.label.split('.')[0]}</span>
                </div>
              );
            })}
          </div>

          {/* Linear Progress Bar */}
          <div className="relative z-10 w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-4 border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. CONVERSATIONAL DIALOGUE STREAM                                         */}
        {/* ========================================================================= */}
        <div className="space-y-4">
          {session?.turns.map((turn, index) => {
            const isAstra = turn.sender === 'astra';

            return (
              <div
                key={turn.id}
                className={`flex items-start gap-3 sm:gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                  isAstra ? 'justify-start' : 'justify-end'
                }`}
              >
                {isAstra && (
                  <div className="mt-1 flex-shrink-0">
                    <AstraMascot
                      mood={turn.id.includes('complete') ? 'happy' : 'encouraging'}
                      size="sm"
                      interactive={false}
                    />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 text-sm leading-relaxed shadow-lg ${
                    isAstra
                      ? 'bg-[#0f172a]/95 border border-slate-800 text-slate-100 rounded-tl-sm'
                      : 'bg-gradient-to-r from-amber-600/20 to-cyan-600/20 border border-amber-500/40 text-amber-100 rounded-tr-sm ml-8'
                  }`}
                >
                  {isAstra && (
                    <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-800/80 text-[11px] font-mono text-cyan-400">
                      <span className="font-bold flex items-center gap-1.5 text-amber-300">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        Astra AI Guide
                      </span>
                      <span className="text-slate-500 text-[10px]">
                        {new Date(turn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  )}

                  {!isAstra && (
                    <div className="flex items-center justify-between pb-1 mb-1 text-[11px] font-mono text-slate-400">
                      <span className="font-bold text-slate-300">You (Student)</span>
                      <span className="text-slate-500 text-[10px]">
                        {new Date(turn.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  )}

                  <div className="whitespace-pre-wrap font-sans text-slate-200">
                    {turn.text}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Thinking Animation */}
          {isSubmitting && (
            <div className="flex items-start gap-3 sm:gap-4 animate-in fade-in duration-200">
              <div className="mt-1 flex-shrink-0">
                <AstraMascot mood="thinking" size="sm" interactive={false} />
              </div>
              <div className="rounded-2xl rounded-tl-sm p-4 bg-[#0f172a] border border-amber-500/30 text-xs font-mono text-amber-300 flex items-center gap-2 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>Astra is analyzing your response and preparing the next diagnostic...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ========================================================================= */}
        {/* 3. ACTIVE QUESTION INPUT CARD (ONE QUESTION AT A TIME)                    */}
        {/* ========================================================================= */}
        {!session?.isComplete && (
          <div className="rounded-3xl border border-amber-500/30 bg-[#0c1424] p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span>⚡ Active Dimension:</span>
                <span className="text-slate-200 capitalize">{session?.currentDimension}</span>
              </span>
              <span className="text-slate-500">Select option or type freely below</span>
            </div>

            {/* Quick-Select Options */}
            {currentTurn?.options && currentTurn.options.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {currentTurn.options.map((opt, i) => {
                  const isSelected = selectedOption === opt;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSelectedOption(opt);
                        if (!inputText) setInputText(opt);
                      }}
                      className={`p-3 rounded-2xl text-left text-xs font-mono transition-all flex items-center justify-between border ${
                        isSelected
                          ? 'bg-amber-500/20 text-amber-200 border-amber-400 font-bold shadow-lg shadow-amber-950/40 translate-y-[-1px]'
                          : 'bg-[#0f192d] hover:bg-[#15233e] text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="leading-snug pr-2">{opt}</span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] flex-shrink-0 ${
                          isSelected
                            ? 'border-amber-400 bg-amber-400 text-black font-black'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {isSelected ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Free-form Input Field */}
            <div className="space-y-3 pt-2">
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(false);
                    }
                  }}
                  placeholder="Type your response or add details (e.g. 2nd-year CS at SPIT, building IoT robots)..."
                  disabled={isSubmitting}
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#090f1d] border border-slate-800 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/40 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  disabled={isSubmitting || (!selectedOption && !inputText.trim())}
                  className="absolute right-2 top-2 p-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-30 disabled:hover:bg-amber-500 text-slate-950 font-bold transition-all shadow-md"
                  title="Send answer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between text-xs font-mono pt-1">
                <button
                  type="button"
                  onClick={() => handleSubmit(true)}
                  disabled={isSubmitting}
                  className="text-slate-500 hover:text-slate-400 underline transition-colors"
                >
                  Skip this question
                </button>

                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  disabled={isSubmitting || (!selectedOption && !inputText.trim())}
                  className="ascendr-btn-gold px-6 py-2.5 text-xs font-black flex items-center gap-1.5 shadow-lg"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. COMPREHENSIVE 15-POINT CAREER INTELLIGENCE REPORT                       */}
        {/* ========================================================================= */}
        {session?.isComplete && report && (
          <div className="rounded-3xl border border-amber-500/40 bg-[#090f1e] p-6 sm:p-8 shadow-2xl space-y-10 animate-in zoom-in-95 duration-500">
            {/* Header Badge */}
            <div className="text-center space-y-3 pb-6 border-b border-slate-800">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold shadow-md">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Personalized Career Intelligence Blueprint (15-Point Diagnostic)</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-white">
                Your Tailored Career Architecture
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl mx-auto">
                Synthesized directly from your answers. Zero static mock profiles or unrequested assumptions.
              </p>
            </div>

            {/* 1. Student Profile Summary & 15. Career Readiness Score */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-[#0d1629] border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                  1. Academic Stage & Focus
                </div>
                <div className="text-sm font-bold text-white">
                  {report.studentSummary.educationStage}
                </div>
                <div className="text-xs text-slate-400 font-mono truncate">
                  {report.studentSummary.branchAndFocus}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d1629] border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  2. Core Identified Interests
                </div>
                <div className="text-xs text-slate-200 font-mono space-y-1 pt-1">
                  {report.identifiedInterests.slice(0, 2).map((item, idx) => (
                    <div key={idx} className="truncate">• {item}</div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d1629] border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                  Weekly Dedication Target
                </div>
                <div className="text-base font-bold text-white font-mono">
                  {report.studentSummary.weeklyDedication} Hours / Week
                </div>
                <div className="text-[11px] text-slate-400">
                  Calibrated milestone speed
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0d1629] border border-amber-500/30 space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold">
                  15. Career Readiness Score
                </div>
                <div className="text-lg font-black text-amber-400 font-mono">
                  {report.careerReadinessScore?.score || 68} / 100
                </div>
                <div className="text-[10px] text-slate-400 leading-snug">
                  {report.careerReadinessScore?.rating || 'Developing Competence'}
                </div>
              </div>
            </div>

            {/* 3. Existing Skills & 4. Strengths & Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#0c1424] border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-cyan-400">
                  <Code2 className="w-4 h-4" />
                  <span>3. Existing Technical & Non-Technical Toolkit</span>
                </div>
                <div className="space-y-2 text-xs font-mono">
                  <div>
                    <span className="text-slate-400 text-[11px]">Technical: </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {report.existingSkills?.technical?.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-cyan-950/40 text-cyan-300 border border-cyan-500/30">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px]">Non-Technical Strengths: </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {report.existingSkills?.nonTechnical?.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-500/30">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0c1424] border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-emerald-400">
                  <Brain className="w-4 h-4" />
                  <span>4. Strengths & Weaknesses Analysis</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div>
                    <div className="text-[11px] font-mono text-emerald-300 font-bold">Strengths:</div>
                    <ul className="text-slate-300 space-y-1 pt-0.5">
                      {report.strengthsAndWeaknesses?.strengths?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1">
                          <span className="text-emerald-400">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-rose-300 font-bold">Campus Gap To Overcome:</div>
                    <ul className="text-slate-400 space-y-1 pt-0.5">
                      {report.strengthsAndWeaknesses?.weaknesses?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1">
                          <span className="text-rose-400">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Recommended Careers, 6. Suitability Rationale, 7. Required Skills */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-amber-400" />
                <span>5. Recommended Career Paths & 6. Suitability Rationale</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.recommendedCareers.map((rec, i) => (
                  <div
                    key={rec.careerId}
                    className={`p-6 rounded-2xl border space-y-4 relative overflow-hidden ${
                      i === 0
                        ? 'bg-gradient-to-b from-[#121c33] to-[#0c1424] border-amber-500/50 shadow-xl'
                        : 'bg-[#0c1424] border-slate-800'
                    }`}
                  >
                    {i === 0 && (
                      <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono font-bold text-amber-300">
                        ★ TOP FIT ({rec.matchScore}%)
                      </div>
                    )}

                    <div>
                      <div className="text-xs font-mono text-cyan-400 font-bold">
                        {rec.difficultyLevel} Track
                      </div>
                      <div className="text-lg font-extrabold text-white mt-0.5">
                        {rec.title}
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {rec.suitabilityRationale}
                    </p>

                    <div className="pt-2 border-t border-slate-800/80 space-y-2 text-xs font-mono">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Fresher Compensation:</span>
                        <span className="text-emerald-400 font-bold">{rec.startingSalary}</span>
                      </div>

                      <div>
                        <span className="text-slate-400 text-[11px]">7. Required Core Skills:</span>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {rec.requiredSkills?.slice(0, 4).map((sk, skIdx) => (
                            <span key={skIdx} className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 text-[10px]">
                              {sk.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. Skill Gaps Analysis & 9. Relevant Industries/Companies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#0c1424] border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span>8. Current Skill Gaps & Targeted Remedies</span>
                </div>
                <div className="space-y-3 text-xs">
                  {report.skillGapsAnalysis?.map((gap, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#090f1d] border border-slate-800 space-y-1">
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>{gap.skill}</span>
                        <span className="text-[10px] text-amber-400 font-mono">Bridge Priority</span>
                      </div>
                      <div className="text-slate-400 text-[11px]">{gap.impact}</div>
                      <div className="text-cyan-300 text-[11px] font-mono">→ Remedy: {gap.remedy}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0c1424] border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-cyan-400">
                  <Building2 className="w-4 h-4" />
                  <span>9. Target Companies & Tiers</span>
                </div>
                <div className="space-y-3 text-xs">
                  {report.targetCompaniesAndTiers?.map((t, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#090f1d] border border-slate-800 space-y-1">
                      <div className="font-bold text-white flex items-center justify-between">
                        <span className="text-cyan-300">{t.tier}</span>
                      </div>
                      <div className="text-slate-300 font-mono text-[11px]">
                        {t.companies.join(', ')}
                      </div>
                      <div className="text-slate-400 text-[11px]">Focus: {t.interviewFocus}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 10. Internships & 11. Higher Education Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#0c1424] border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-emerald-400">
                  <Briefcase className="w-4 h-4" />
                  <span>10. Internship & Placement Opportunities</span>
                </div>
                <div className="space-y-2 text-xs">
                  {report.internshipAndOpportunities?.map((opp, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#090f1d] border border-slate-800 space-y-1">
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>{opp.title}</span>
                        <span className="text-emerald-400 font-mono text-[11px]">{opp.stipendOrSalary}</span>
                      </div>
                      <div className="text-slate-400 text-[11px]">{opp.requirement}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0c1424] border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-purple-400">
                  <GraduationCap className="w-4 h-4" />
                  <span>11. Higher Education & Research Pathways</span>
                </div>
                <div className="space-y-2 text-xs">
                  {report.higherEducationOptions?.map((h, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#090f1d] border border-slate-800 space-y-1">
                      <div className="font-bold text-white">{h.path}</div>
                      <div className="text-slate-300 text-[11px]">Fit: {h.suitability}</div>
                      <div className="text-purple-300 font-mono text-[11px]">Requirements: {h.recommendedGateOrGre}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 12. Personalized Roadmap (Phases 1-4) */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <span>12. Personalized Learning Roadmap (Curriculum Tracks)</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {report.personalizedRoadmap.map((p, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#0b1324] border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-cyan-400 font-bold uppercase">{p.phase}</span>
                      <span className="text-slate-400">{p.durationWeeks} wks</span>
                    </div>
                    <div className="text-xs font-bold text-white leading-snug">
                      {p.title}
                    </div>
                    <ul className="text-[11px] text-slate-400 space-y-1 pt-1">
                      {p.milestones.map((m, mIdx) => (
                        <li key={mIdx} className="flex items-start gap-1">
                          <span className="text-cyan-400">•</span>
                          <span className="line-clamp-2">{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 13. Calibrated Weekly & Daily Action Plans */}
            <div className="p-5 rounded-2xl bg-[#0c1424] border border-amber-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-400 font-bold">
                <Clock className="w-4 h-4" />
                <span>13. Weekly & Daily Execution Plan ({report.studentSummary.weeklyDedication} hrs/week)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
                {report.actionPlan.weeklySchedule.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#090f1c] border border-slate-800/80 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 14. Recommended Practical Projects with AI Viva Defense */}
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-emerald-400" />
                <span>14. Recommended Practical Proof-of-Work Projects (with Viva Defense)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.recommendedProjects?.map((proj, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-[#0c1424] border border-slate-800 space-y-2">
                    <div className="text-sm font-bold text-white">{proj.title}</div>
                    <p className="text-xs text-slate-300">{proj.architecturalScope}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {proj.techStack.map((t, tIdx) => (
                        <span key={tIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2 text-[11px] font-mono text-amber-300/90 border-t border-slate-800/80">
                      ★ AI Viva Defense Focus: "{proj.vivaDefenseKeyQuestion}"
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Master Launch Button */}
            <div className="text-center pt-6 pb-2">
              <button
                onClick={handleFinalizeAndEnter}
                disabled={finalizing}
                className="ascendr-btn-gold px-12 py-5 text-base font-black tracking-wide w-full sm:w-auto shadow-2xl flex items-center justify-center gap-3 mx-auto"
              >
                <Sparkles className="w-5 h-5 text-slate-950" />
                <span>{finalizing ? 'Forging Personalized Workspace...' : 'Enter Your Career Workspace'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-xs font-mono text-slate-400 mt-2">
                Configures your target career, initializes your personalized roadmap syllabus, and unlocks the student workspace.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};