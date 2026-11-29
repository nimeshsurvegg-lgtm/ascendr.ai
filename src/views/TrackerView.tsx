import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { ApplicationTrackerItem } from '../../server/types';
import {
  KanbanSquare,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Plus,
  Calendar,
  FileText
} from 'lucide-react';

export const TrackerView: React.FC = () => {
  const { student, celebrate } = useStudent();
  const [applications, setApplications] = useState<ApplicationTrackerItem[]>([]);
  const [loading, setLoading] = useState(true);

  const columns: { id: ApplicationTrackerItem['status']; label: string; color: string; badgeColor: string }[] = [
    { id: 'interested', label: 'Interested / Scouted', color: 'border-slate-800 bg-[#0d121d]/80 text-slate-300', badgeColor: 'bg-slate-900 text-slate-400 border-slate-700' },
    { id: 'applied', label: 'Applied & Under Review', color: 'border-sky-500/30 bg-sky-950/15 text-sky-300', badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40' },
    { id: 'interview', label: 'Interview Boss Fight', color: 'border-amber-500/30 bg-amber-950/15 text-amber-300', badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
    { id: 'offer', label: 'Offer Received (Victory)', color: 'border-emerald-500/30 bg-emerald-950/15 text-emerald-300', badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
    { id: 'rejected', label: 'Feedback Loop / Closed', color: 'border-rose-500/30 bg-rose-950/15 text-rose-300', badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40' }
  ];

  const loadApplications = async () => {
    try {
      setLoading(true);
      const data = await api.getApplications();
      setApplications(data);
    } catch (err) {
      console.error('Failed to load applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: ApplicationTrackerItem['status']) => {
    try {
      const updated = await api.updateApplicationStatus(id, newStatus);
      setApplications(prev => prev.map(a => (a.id === id ? updated : a)));
      celebrate(`Application updated to ${newStatus.toUpperCase()}!`);
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <KanbanSquare className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-white tracking-tight font-mono">
              Ascendr Application Kanban & Feedback Loop
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Track your pipeline independently. After rejections, extract actionable improvement points rather than losing confidence.
          </p>
        </div>

        <span className="text-xs font-mono text-slate-400 bg-[#0d1117] px-3.5 py-1.5 rounded-2xl border border-slate-800 font-bold">
          Total Active: {applications.length} Applications
        </span>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto min-h-[520px]">
        {columns.map(col => {
          const colApps = applications.filter(a => a.status === col.id);

          return (
            <div
              key={col.id}
              className={`rounded-3xl border p-4 space-y-4 flex flex-col justify-between ${col.color}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <h3 className="text-xs font-bold font-mono uppercase tracking-wider">
                    {col.label}
                  </h3>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-lg border ${col.badgeColor}`}>
                    {colApps.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colApps.map(app => (
                    <div
                      key={app.id}
                      className="p-4 rounded-2xl bg-[#090d16] border border-slate-800 hover:border-slate-700 transition-all space-y-2.5 shadow-sm text-xs"
                    >
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-white font-mono leading-tight">{app.title}</h4>
                        <span className="text-xs text-slate-400 font-mono block mt-0.5">{app.company}</span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 font-sans">
                        {app.notes}
                      </p>

                      {app.interviewDate && (
                        <div className="flex items-center gap-1.5 text-xs font-mono text-amber-400 bg-amber-500/10 p-2 rounded-xl border border-amber-500/30 font-bold">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Interview: {new Date(app.interviewDate).toLocaleDateString()}</span>
                        </div>
                      )}

                      {/* Quick Move Status Dropdown */}
                      <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-500">Stage:</span>
                        <select
                          value={app.status}
                          onChange={e => handleUpdateStatus(app.id, e.target.value as any)}
                          className="bg-slate-900 text-slate-200 border border-slate-800 rounded-xl px-2 py-1 focus:outline-none focus:border-indigo-500 font-mono text-xs"
                        >
                          <option value="saved">Saved</option>
                          <option value="applied">Applied</option>
                          <option value="interview">Interview</option>
                          <option value="offer">Offer</option>
                          <option value="rejected">Closed</option>
                        </select>
                      </div>
                    </div>
                  ))}

                  {colApps.length === 0 && (
                    <div className="p-8 text-center text-xs text-slate-600 font-mono italic">
                      Empty column
                    </div>
                  )}
                </div>
              </div>

              {col.id === 'rejected' && colApps.length > 0 && (
                <div className="p-3 rounded-2xl bg-[#090d16] border border-rose-900/50 text-xs text-rose-300 leading-relaxed font-sans mt-3">
                  💡 <strong>Feedback Loop:</strong> Rejection is feedback on specific interview criteria, not your personal worth. Check your Skill Gap Matrix to patch requirements.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
