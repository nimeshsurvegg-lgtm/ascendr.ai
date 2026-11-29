import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { AssessmentQuestion } from '../../server/types';
import {
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  AlertCircle,
  FileCode,
  Terminal
} from 'lucide-react';

export const AssessmentsView: React.FC = () => {
  const { student, refreshStudent, celebrate } = useStudent();
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submissionResult, setSubmissionResult] = useState<any | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        setLoading(true);
        const data = await api.getAssessmentQuestions();
        setQuestions(data);
      } catch (err) {
        console.error('Failed to load questions:', err);
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, []);

  const currentQuestion = questions[currentIndex];

  const handleSubmitAnswer = async () => {
    if (selectedOption === null || !currentQuestion) return;
    try {
      setSubmitting(true);
      const res = await api.submitAssessment(currentQuestion.id, selectedOption);
      setSubmissionResult(res);
      await refreshStudent();
      if (res.isCorrect) {
        celebrate(`Correct! Verified evidence added for ${currentQuestion.skillName}!`);
      }
    } catch (err) {
      console.error('Failed to submit assessment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setSubmissionResult(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  if (loading || !currentQuestion) {
    return <div className="p-8 text-slate-500 font-mono">Loading adaptive assessments...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Adaptive Skill Assessment & Evidence Engine
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Zero self-reported fluff. Every skill score is grounded in reproducible demonstration.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-[#0d1117] px-3.5 py-1.5 rounded-2xl border border-slate-800">
          <span>Question {currentIndex + 1} of {questions.length}</span>
        </div>
      </div>

      {/* Main Question Card (Ascendr / Ascendr style) */}
      <div className="bootdev-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase bg-emerald-500/15 px-2.5 py-1 rounded-xl border border-emerald-500/30">
              {currentQuestion.skillName}
            </span>
            <span className="text-[11px] font-mono text-slate-400 uppercase">
              Difficulty: {currentQuestion.difficulty}
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Verified Rubric
          </span>
        </div>

        {/* Question Statement */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-white leading-relaxed">
            {currentQuestion.question}
          </h3>

          {/* Optional Code Context */}
          {currentQuestion.codeContext && (
            <div className="rounded-2xl bg-[#090d16] text-emerald-400 p-4 font-mono text-xs overflow-x-auto border border-slate-800 shadow-inner">
              <pre>{currentQuestion.codeContext}</pre>
            </div>
          )}
        </div>

        {/* Options */}
        <div className="space-y-3 pt-2">
          {currentQuestion.options?.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isSubmitted = submissionResult !== null;
            const isCorrectOption = Number(currentQuestion.correctAnswer) === idx;

            let borderClass = 'border-slate-800 hover:border-slate-700 bg-[#090d16] text-slate-300';
            if (isSelected && !isSubmitted) {
              borderClass = 'border-indigo-500 bg-indigo-950/40 text-white font-semibold ring-2 ring-indigo-500/30';
            } else if (isSubmitted) {
              if (isCorrectOption) {
                borderClass = 'border-emerald-500 bg-emerald-950/40 text-emerald-300 font-semibold ring-2 ring-emerald-500/30';
              } else if (isSelected && !isCorrectOption) {
                borderClass = 'border-rose-500 bg-rose-950/40 text-rose-300 ring-2 ring-rose-500/30';
              }
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => setSelectedOption(idx)}
                className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center gap-3.5 ${borderClass}`}
              >
                <span className="w-7 h-7 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-slate-300 flex-shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Submission Feedback / Explanation Box */}
        {submissionResult && (
          <div className={`p-5 rounded-2xl border space-y-2.5 animate-in fade-in ${
            submissionResult.isCorrect
              ? 'bg-emerald-950/20 border-emerald-500/40'
              : 'bg-rose-950/20 border-rose-500/40'
          }`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-mono font-bold uppercase ${
                submissionResult.isCorrect ? 'text-emerald-400' : 'text-rose-400'
              }`}>
                {submissionResult.isCorrect ? '✓ Correct Demonstration (+85 pts)' : '✗ Review Recommended (+35 pts)'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              {submissionResult.explanation}
            </p>
            <div className="text-[11px] text-slate-400 font-mono pt-1">
              <strong>Evaluation Rubric:</strong> {submissionResult.rubricHint}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <span className="text-xs text-slate-400 font-mono">
            Results are stamped to your Verified Skill Passport.
          </span>

          <div className="flex items-center gap-2">
            {!submissionResult ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null || submitting}
                className="rpg-btn px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30 transition-all disabled:opacity-40"
              >
                {submitting ? 'Evaluating...' : 'Submit & Verify Answer'}
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="rpg-btn px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5"
              >
                Next Challenge <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
