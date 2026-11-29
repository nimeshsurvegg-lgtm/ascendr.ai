import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { OpportunityItem, CompanyProfile, UniversityProgram } from '../../server/types';
import {
  Radar,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Send,
  Copy,
  Plus,
  Filter,
  Building2,
  GraduationCap,
  Award,
  Clock,
  Globe,
  FileCheck,
  Target,
  Zap,
  Check
} from 'lucide-react';

export const OpportunitiesView: React.FC = () => {
  const { student, setActiveTab, celebrate } = useStudent();
  const [activeTabMode, setActiveTabMode] = useState<'radar' | 'companies' | 'higher_ed'>('radar');

  // Opportunities
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [referralModalOpen, setReferralModalOpen] = useState(false);
  const [referralMessage, setReferralMessage] = useState('');
  const [copiedReferral, setCopiedReferral] = useState(false);

  // Companies Intelligence
  const [companies, setCompanies] = useState<CompanyProfile[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('comp_google');
  const [companyPrepData, setCompanyPrepData] = useState<any | null>(null);
  const [prepLoading, setPrepLoading] = useState<boolean>(false);

  // Higher Ed
  const [universities, setUniversities] = useState<UniversityProgram[]>([]);
  const [higherEdPlan, setHigherEdPlan] = useState<any | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAll = async () => {
      try {
        setLoading(true);
        const [opps, comps, univs, plan] = await Promise.all([
          api.getOpportunities(),
          api.getCompanies(),
          api.getUniversities(),
          api.getHigherEdPlan()
        ]);
        setOpportunities(opps);
        setCompanies(comps);
        setUniversities(univs);
        setHigherEdPlan(plan);

        if (comps.length > 0) {
          const prep = await api.getCompanyPrep('comp_google');
          setCompanyPrepData(prep);
        }
      } catch (err) {
        console.error('Failed to load opportunities data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, [student?.id]);

  const handleSelectCompany = async (compId: string) => {
    setSelectedCompanyId(compId);
    setPrepLoading(true);
    try {
      const prep = await api.getCompanyPrep(compId);
      setCompanyPrepData(prep);
    } catch (err) {
      console.error('Failed to fetch company prep plan:', err);
    } finally {
      setPrepLoading(false);
    }
  };

  const handleTrackApplication = async (opp: OpportunityItem) => {
    try {
      await api.addApplication({
        opportunityId: opp.id,
        title: opp.title,
        company: opp.company,
        applicationType: opp.type === 'internship' ? 'internship' : opp.type === 'fresher_job' ? 'job' : opp.type === 'hackathon' ? 'hackathon' : 'open_source',
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'interested',
        notes: `Matched via Opportunity Radar with ${opp.matchScore}% skill alignment.`
      });
      celebrate(`Added ${opp.title} at ${opp.company} to your Application Tracker!`);
    } catch (err) {
      console.error('Failed to track application:', err);
    }
  };

  const handleGenerateReferral = (opp: OpportunityItem) => {
    const msg = `Hi [Engineer Name],

Hope you're having a productive week.

I noticed an opening for ${opp.title} at ${opp.company} (${opp.sourceUrl}). As an undergraduate at ${student?.college} focused on systems engineering, I recently built high-concurrency proof-of-work projects with automated unit testing.

I have demonstrated proficiency in ${opp.skillsRequired.slice(0, 3).join(', ')}. My verifiable proof-of-work and GitHub repositories can be reviewed here: https://ascendr.dev/passport/${student?.id}

If my background looks solid, would you be open to providing a referral or pointing me to the engineering hiring team? Either way, appreciate your time!

Best regards,
${student?.name}`;

    setReferralMessage(msg);
    setReferralModalOpen(true);
  };

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(referralMessage);
    setCopiedReferral(true);
    celebrate('Polite referral request copied to clipboard!');
    setTimeout(() => setCopiedReferral(false), 3000);
  };

  const filtered = opportunities.filter(opp => {
    if (filterType === 'all') return true;
    return opp.type === filterType;
  });

  const selectedCompany = companies.find(c => c.id === selectedCompanyId) || companies[0];

  if (loading) {
    return <div className="p-8 text-slate-500 font-mono">Loading Opportunity & Intelligence Radar...</div>;
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#19243a]">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <Radar className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-display">
              Opportunity Radar & Company Intelligence
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            College-independent verified opportunities, targeted big tech prep plans, and international higher education pathways.
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1.5 bg-[#0a0f1d] p-1.5 rounded-2xl border border-[#19243a]">
          <button
            onClick={() => setActiveTabMode('radar')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              activeTabMode === 'radar'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-[#121b2d]'
            }`}
          >
            <Radar className="w-3.5 h-3.5" />
            <span>Opportunities ({opportunities.length})</span>
          </button>

          <button
            onClick={() => setActiveTabMode('companies')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              activeTabMode === 'companies'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-[#121b2d]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Company Intelligence</span>
          </button>

          <button
            onClick={() => setActiveTabMode('higher_ed')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              activeTabMode === 'higher_ed'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-[#121b2d]'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Higher Ed & MS</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Opportunities Radar */}
      {activeTabMode === 'radar' && (
        <div className="space-y-6">
          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 bg-[#0a0f1d] p-1.5 rounded-2xl border border-[#19243a] overflow-x-auto">
            {[
              { id: 'all', label: 'All Opportunities' },
              { id: 'internship', label: 'Internships' },
              { id: 'open_source', label: 'Open Source (GSoC)' },
              { id: 'hackathon', label: 'Hackathons' },
              { id: 'fresher_job', label: 'Fresher Roles' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilterType(f.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all ${
                  filterType === f.id
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filtered.map(opp => (
              <div
                key={opp.id}
                className="ascendr-card p-6 space-y-4 flex flex-col justify-between hover:border-cyan-500/40"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/15 px-2.5 py-1 rounded-xl border border-cyan-500/30 uppercase">
                        {opp.type.replace('_', ' ')}
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> Zero Ghost Guarantee
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {opp.matchScore}% Alignment
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white font-display">{opp.title}</h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{opp.company} • {opp.location}</p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{opp.matchReason}</p>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">Required Proof Points:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {opp.skillsRequired.map((sk, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-[#080d17] border border-[#162238] text-slate-300">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#19243a] flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-bold text-amber-400">{opp.stipendOrSalary}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleGenerateReferral(opp)}
                      className="px-3 py-1.5 rounded-xl bg-[#0f1728] hover:bg-[#1a253d] border border-[#233554] text-xs text-cyan-300 font-bold transition-colors"
                    >
                      Draft Referral
                    </button>
                    <button
                      onClick={() => handleTrackApplication(opp)}
                      className="ascendr-btn-primary px-3 py-1.5 text-xs font-bold shadow-md"
                    >
                      Track Application
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sub-Tab 2: Company Intelligence & Targeted Prep */}
      {activeTabMode === 'companies' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Company List */}
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase font-bold text-slate-400 block px-1">
              Select Enterprise Target ({companies.length})
            </span>
            <div className="space-y-2.5">
              {companies.map(c => {
                const isSelected = selectedCompanyId === c.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => handleSelectCompany(c.id)}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#101828] border-cyan-500 shadow-md ring-2 ring-cyan-500/20'
                        : 'bg-[#080d17] border-[#162238] hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-white font-display">{c.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase">
                        {c.tier.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{c.overview}</p>
                    <div className="mt-2 text-[10px] font-mono text-slate-500">HQ: {c.headquarters}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 2 Columns: Targeted Prep Studio */}
          <div className="lg:col-span-2 space-y-6">
            {selectedCompany && (
              <div className="ascendr-card p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#19243a]">
                  <div>
                    <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                      Company Intelligence Dossier
                    </span>
                    <h2 className="text-2xl font-bold text-white font-display mt-0.5">{selectedCompany.name}</h2>
                    <p className="text-xs text-slate-400 mt-1">{selectedCompany.overview}</p>
                  </div>

                  {companyPrepData && (
                    <div className="text-right flex-shrink-0">
                      <div className="text-3xl font-extrabold text-cyan-400 font-mono">
                        {companyPrepData.overallReadinessIndex}%
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">Target Role Readiness</span>
                    </div>
                  )}
                </div>

                {/* 5-Dimension Readiness Scorecard */}
                {companyPrepData && companyPrepData.readinessDimensions && (
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold uppercase text-white tracking-wider block">
                      Readiness Index Across Hiring Dimensions:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {Object.entries(companyPrepData.readinessDimensions).map(([dim, val]: any, i) => (
                        <div key={i} className="p-3 rounded-xl bg-[#080d17] border border-[#162238] text-center space-y-1">
                          <span className="text-[10px] font-mono text-slate-400 block truncate uppercase">
                            {dim.replace(/([A-Z])/g, ' $1')}
                          </span>
                          <div className="text-lg font-bold text-white font-mono">{val.score}%</div>
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-300">
                            {val.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interview Process Stages */}
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold uppercase text-white tracking-wider block">
                    Actual Interview Process Stages:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedCompany.interviewProcess.map(st => (
                      <div key={st.stageNumber} className="p-3.5 rounded-xl bg-[#080d17] border border-[#162238] space-y-1.5">
                        <span className="text-[10px] font-mono text-cyan-400 font-bold block">
                          Stage 0{st.stageNumber} • {st.format}
                        </span>
                        <h5 className="text-xs font-bold text-white">{st.title}</h5>
                        <p className="text-[11px] text-slate-400 leading-snug">{st.tips}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Culture & Core Values */}
                <div className="p-4 rounded-xl bg-[#080d17] border border-[#162238] space-y-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-amber-400 tracking-wider block">
                    Values Evaluated in STAR Behavioral Rounds:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedCompany.cultureAndValues.map((val, i) => (
                      <span key={i} className="text-xs font-mono px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300">
                        • {val}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Daily Missions */}
                {companyPrepData && companyPrepData.recommendedDailyMissions && (
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider block">
                      Targeted Preparation Action Items:
                    </span>
                    <div className="space-y-1.5">
                      {companyPrepData.recommendedDailyMissions.map((item: string, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-200 font-mono">
                          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sub-Tab 3: Higher Education & Research Guidance */}
      {activeTabMode === 'higher_ed' && (
        <div className="space-y-6">
          {/* Universities Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {universities.map(u => (
              <div key={u.id} className="ascendr-card p-6 space-y-4 hover:border-purple-500/40">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-purple-300 bg-purple-500/15 px-2.5 py-0.5 rounded-full border border-purple-500/30">
                    {u.country}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 font-bold">{u.tuitionAnnual}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white font-display">{(u as any).name || u.universityName}</h3>
                  <p className="text-xs text-cyan-400 font-mono mt-0.5">{u.specialization}</p>
                </div>

                <div className="p-3 rounded-xl bg-[#080d17] border border-[#162238] space-y-1 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Degree:</span>
                    <span className="text-white font-bold">{u.degree}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Application Deadline:</span>
                    <span className="text-amber-400 font-bold">{u.applicationDeadline}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">GRE / Exam:</span>
                    <span className="text-slate-300">{u.greRequired ? 'GRE Required' : 'GRE Waived / Optional'}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block font-bold">Research Labs & Groups:</span>
                  <div className="flex flex-wrap gap-1">
                    {u.researchLabs.map((st: string, i: number) => (
                      <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#0d1628] text-slate-300 border border-[#1e2f4f]">
                        {st}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={u.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 rounded-xl bg-[#0f1728] hover:bg-[#1a253d] border border-[#233554] text-xs text-purple-300 font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Official Admissions Page</span>
                </a>
              </div>
            ))}
          </div>

          {/* SOP Checklist & International Timeline */}
          {higherEdPlan && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* SOP Checklist */}
              <div className="ascendr-card p-6 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-[#19243a]">
                  <FileCheck className="w-5 h-5 text-cyan-400" />
                  <h4 className="text-base font-bold text-white font-display">Statement of Purpose (SOP) Checklist</h4>
                </div>
                <div className="space-y-2.5">
                  {higherEdPlan.sopChecklist.map((item: string, i: number) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <span className="w-5 h-5 rounded-md bg-cyan-500/15 text-cyan-400 font-mono text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Phase Application Timeline */}
              <div className="ascendr-card p-6 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-[#19243a]">
                  <Clock className="w-5 h-5 text-amber-400" />
                  <h4 className="text-base font-bold text-white font-display">6-Month International Admissions Timeline</h4>
                </div>
                <div className="space-y-3">
                  {higherEdPlan.applicationTimeline.map((item: any, i: number) => (
                    <div key={i} className="p-3 rounded-xl bg-[#080d17] border border-[#162238] space-y-1">
                      <span className="text-[10px] font-mono uppercase font-bold text-amber-400">{item.phase}</span>
                      <p className="text-xs text-white leading-relaxed">{item.goal}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Referral Modal */}
      {referralModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="ascendr-card max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#19243a]">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-display">Custom Referral Cold Outreach Script</h3>
              </div>
              <button
                onClick={() => setReferralModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs font-mono"
              >
                CLOSE
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Personalized with your college background, proof-of-work link, and specific technical milestones.
            </p>

            <textarea
              readOnly
              value={referralMessage}
              className="w-full h-56 p-4 rounded-xl bg-[#080d17] border border-[#19243a] text-xs font-mono text-slate-300 resize-none leading-relaxed"
            />

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] font-mono text-slate-500">
                Tip: Reach out to senior engineers or alumni on LinkedIn with this polite note.
              </span>
              <button
                onClick={handleCopyReferral}
                className="ascendr-btn-primary px-5 py-2 text-xs font-bold shadow-md flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedReferral ? 'Copied to Clipboard!' : 'Copy to Clipboard'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
