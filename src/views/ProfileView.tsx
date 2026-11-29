import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import {
  UserCircle,
  Save,
  Globe,
  BookOpen,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Sword,
  Award
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';

export const ProfileView: React.FC = () => {
  const { student, updateProfile, celebrate } = useStudent();

  const [formData, setFormData] = useState({
    name: student?.name || '',
    email: student?.email || '',
    degree: student?.degree || '',
    branch: student?.branch || '',
    college: student?.college || '',
    location: student?.location || '',
    semester: student?.semester || 5,
    graduationYear: student?.graduationYear || 2027,
    cgpa: student?.cgpa || 7.8,
    hasBacklogs: student?.hasBacklogs || false,
    learningHoursPerWeek: student?.learningHoursPerWeek || 12,
    budgetConstraint: student?.budgetConstraint || 'free',
    preferredLanguage: student?.preferredLanguage || 'English',
    confidenceLevel: student?.confidenceLevel || 6,
    githubUrl: student?.githubUrl || '',
    linkedinUrl: student?.linkedinUrl || '',
    portfolioUrl: student?.portfolioUrl || ''
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile(formData);
    setSaving(false);
  };

  if (!student) return null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <UserCircle className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Player Career Profile & Onboarding Settings
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Student-owned record. Your college brand or GPA does not restrict your career possibilities.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="rpg-btn flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-600/30 disabled:opacity-50 font-mono"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Character Sheet'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Identity & Academics */}
        <div className="bootdev-card p-6 sm:p-8 space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            Academic Background & Identity
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Degree & Major</label>
              <input
                type="text"
                value={formData.degree}
                onChange={e => setFormData({ ...formData, degree: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">College / Institute Name</label>
              <input
                type="text"
                value={formData.college}
                onChange={e => setFormData({ ...formData, college: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Semester</label>
                <input
                  type="number"
                  min="1"
                  max="8"
                  value={formData.semester}
                  onChange={e => setFormData({ ...formData, semester: Number(e.target.value) })}
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Grad Year</label>
                <input
                  type="number"
                  value={formData.graduationYear}
                  onChange={e => setFormData({ ...formData, graduationYear: Number(e.target.value) })}
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">CGPA (Optional)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.cgpa}
                  onChange={e => setFormData({ ...formData, cgpa: Number(e.target.value) })}
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Location / Hometown</label>
              <input
                type="text"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Learning Preferences & Reality Check */}
        <div className="bootdev-card p-6 sm:p-8 space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            Learning Pacing & Constraints
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Available Hours / Week</label>
              <input
                type="number"
                min="2"
                max="60"
                value={formData.learningHoursPerWeek}
                onChange={e => setFormData({ ...formData, learningHoursPerWeek: Number(e.target.value) })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
              <p className="text-[11px] text-slate-500 mt-1.5 font-mono">Roadmaps adjust dynamically based on this</p>
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Preferred Language for AI Tutor</label>
              <select
                value={formData.preferredLanguage}
                onChange={e => setFormData({ ...formData, preferredLanguage: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              >
                <option value="English">English</option>
                <option value="Hinglish">Hinglish (Hindi + English blend)</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 block mb-1.5">Technical Confidence (1-10)</label>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.confidenceLevel}
                onChange={e => setFormData({ ...formData, confidenceLevel: Number(e.target.value) })}
                className="w-full accent-indigo-500 mt-3"
              />
              <div className="text-xs text-right font-mono font-bold text-indigo-400 mt-1.5">
                {formData.confidenceLevel} / 10
              </div>
            </div>
          </div>
        </div>

        {/* Public Links & Proof-of-Work Profiles */}
        <div className="bootdev-card p-6 sm:p-8 space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 font-mono flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Proof-of-Work & Social Footprint
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                <GithubIcon className="w-4 h-4" /> GitHub Profile
              </label>
              <input
                type="url"
                value={formData.githubUrl}
                placeholder="https://github.com/username"
                onChange={e => setFormData({ ...formData, githubUrl: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                <LinkedinIcon className="w-4 h-4" /> LinkedIn Profile
              </label>
              <input
                type="url"
                value={formData.linkedinUrl}
                placeholder="https://linkedin.com/in/username"
                onChange={e => setFormData({ ...formData, linkedinUrl: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-semibold text-slate-300 flex items-center gap-1.5 mb-1.5">
                <Globe className="w-4 h-4" /> Personal Portfolio URL
              </label>
              <input
                type="url"
                value={formData.portfolioUrl}
                placeholder="https://yourportfolio.dev"
                onChange={e => setFormData({ ...formData, portfolioUrl: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#090d16] border border-slate-800 text-xs sm:text-sm text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
