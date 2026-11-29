import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { ScamAuditResult } from '../../server/types';
import {
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  HelpCircle,
  FileSearch,
  ExternalLink,
  Gift,
  DollarSign,
  CheckCircle2,
  Lock
} from 'lucide-react';

export const ScamShieldView: React.FC = () => {
  const { student, celebrate } = useStudent();
  const [content, setContent] = useState('');
  const [auditType, setAuditType] = useState('offer_letter');
  const [auditing, setAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<ScamAuditResult | null>(null);
  const [history, setHistory] = useState<ScamAuditResult[]>([]);
  const [activeTab, setActiveSection] = useState<'auditor' | 'resources'>('auditor');

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const hist = await api.getScamAuditHistory();
        setHistory(hist);
      } catch (err) {
        console.error('Failed to load scam history:', err);
      }
    };
    loadHistory();
  }, []);

  const handleAudit = async (sampleText?: string) => {
    const toAudit = sampleText || content;
    if (!toAudit.trim()) return;
    try {
      setAuditing(true);
      const res = await api.auditScam(toAudit, auditType);
      setAuditResult(res.result);
      setHistory(prev => [res.result, ...prev]);
      celebrate(`Offer audited! Risk level: ${res.result.riskLevel}.`);
    } catch (err) {
      console.error('Failed to audit scam:', err);
    } finally {
      setAuditing(false);
    }
  };

  const sampleScam = `Congratulations! You have been selected for a 3-month Remote Python Developer Internship.
Stipend: Rs 30,000/month guaranteed.
To confirm your seat, please deposit a refundable security & registration fee of Rs 2,500 to our UPI.
You must also submit your original 10th and 12th marksheet certificates for verification.
Contact HR on WhatsApp: +91 99999 11111 or reply to hr.recruitment2027@gmail.com`;

  const freeResources = [
    { title: 'GitHub Student Developer Pack', value: '$200,000+ free developer tools & domains', link: 'https://education.github.com/pack' },
    { title: 'AWS Educate & Cloud Credits', value: 'Free cloud computing sandboxes without credit card', link: 'https://aws.amazon.com/education/awseducate/' },
    { title: 'Google Cloud Skills Boost for Students', value: 'Free hands-on Google Cloud & AI labs', link: 'https://www.cloudskillsboost.google' },
    { title: 'Oracle Cloud Free Tier Always Free', value: '4 ARM Ampere cores + 24GB RAM VPS free forever', link: 'https://www.oracle.com/cloud/free/' }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              ScamShield™: Student Fraud & Contract Protection
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Detect fake offer letters, upfront fee traps, coercive certificates retention, and exploitative bootcamp loans.
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1.5 bg-[#0d1117] p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveSection('auditor')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
              activeTab === 'auditor' ? 'bg-amber-500 text-slate-950 shadow-md font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Threat Auditor
          </button>
          <button
            onClick={() => setActiveSection('resources')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
              activeTab === 'resources' ? 'bg-emerald-600 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Free Student Credits ($)
          </button>
        </div>
      </div>

      {activeTab === 'auditor' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Audit Box */}
          <div className="bootdev-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase text-slate-300 flex items-center gap-2">
                <FileSearch className="w-4 h-4 text-amber-400" /> Paste Offer Letter / Advertisement
              </h3>

              <button
                onClick={() => {
                  setContent(sampleScam);
                  handleAudit(sampleScam);
                }}
                className="text-xs font-mono font-bold text-amber-400 hover:underline"
              >
                Load Typical Scam Sample
              </button>
            </div>

            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder="Paste email text, WhatsApp job message, bootcamp contract clauses, or fee demands..."
              className="w-full h-56 p-4 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-sans resize-none leading-relaxed"
            />

            <button
              onClick={() => handleAudit()}
              disabled={auditing || !content.trim()}
              className="rpg-btn w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed font-mono"
            >
              {auditing ? 'Auditing Threat Signals...' : 'Audit for Scams & Coercive Clauses'}
            </button>
          </div>

          {/* Audit Results Diagnostics */}
          <div className="bootdev-card p-6 space-y-4 flex flex-col justify-between">
            {auditResult ? (
              <div className="space-y-4 animate-in fade-in">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase ${
                      auditResult.riskLevel === 'CRITICAL' || auditResult.riskLevel === 'HIGH'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}>
                      {auditResult.riskLevel} RISK ({auditResult.riskScore}/100)
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">ScamShield Diagnostic</span>
                </div>

                {auditResult.redFlags.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold uppercase text-rose-400 block">
                      ⚠️ Critical Warning Signs Detected:
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-rose-200">
                      {auditResult.redFlags.map((flag, idx) => (
                        <li key={idx} className="p-3 rounded-2xl bg-rose-950/20 border border-rose-900/40 flex items-start gap-2">
                          <span className="text-rose-400 font-bold mt-0.5">✕</span>
                          <span>{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {auditResult.safePoints.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold uppercase text-emerald-400 block">
                      ✓ Positive Indicators:
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-300 font-sans">
                      {auditResult.safePoints.map((sp, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm space-y-1 text-slate-300 font-mono">
                  <span className="font-bold text-amber-400 uppercase block text-xs">
                    Recommended Student Action:
                  </span>
                  <p className="leading-relaxed font-sans">
                    {auditResult.recommendedAction}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-xs text-slate-500 font-mono space-y-3">
                <AlertTriangle className="w-10 h-10 mx-auto text-amber-400" />
                <p>Paste any suspicious job post, Telegram HR message, or offer letter to run an automated fraud audit.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Financial Access & Free Resources (Module 21) */
        <div className="space-y-5">
          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-xs sm:text-sm text-emerald-300 font-mono">
            💡 <strong>Anti-Paywall Principle:</strong> College students should never pay ₹40,000 for generic bootcamps. Here is over $200,000 in official free credits provided directly by industry leaders to verified students.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {freeResources.map((res, i) => (
              <div key={i} className="bootdev-card p-6 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-white font-mono">{res.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">{res.value}</p>
                </div>
                <a
                  href={res.link}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#090d16] hover:bg-slate-800 text-xs font-bold text-emerald-400 border border-slate-800 shadow-sm transition-colors flex items-center gap-1.5 flex-shrink-0 font-mono"
                >
                  Access <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
