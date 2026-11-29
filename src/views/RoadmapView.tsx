import React, { useState, useEffect } from 'react';
import { useStudent } from '../context/StudentContext';
import { api } from '../services/api';
import { RoadmapTask, MissionNode, DailySchedule, WeeklyPlan } from '../../server/types';
import {
  Map,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  RefreshCw,
  Terminal,
  Cpu,
  ArrowRight,
  Sliders,
  Award,
  Zap,
  Sword,
  BookOpen,
  Lock,
  Compass,
  Calendar,
  Layers,
  Check,
  ChevronRight
} from 'lucide-react';

export const RoadmapView: React.FC = () => {
  const { student, updateProfile, setActiveTab, celebrate } = useStudent();
  const [activeSubTab, setActiveSubTab] = useState<'mission_map' | 'syllabus_tree' | 'planner'>('mission_map');

  // Syllabus & Tasks
  const [tasks, setTasks] = useState<RoadmapTask[]>([]);
  const [weeklyHours, setWeeklyHours] = useState<number>(student?.learningHoursPerWeek || 12);
  const [selectedTask, setSelectedTask] = useState<RoadmapTask | null>(null);

  // Mission Map
  const [missions, setMissions] = useState<MissionNode[]>([]);
  const [selectedMission, setSelectedMission] = useState<MissionNode | null>(null);

  // Multi-tier Planner
  const [dailySchedule, setDailySchedule] = useState<DailySchedule | null>(null);
  const [weeklyPlans, setWeeklyPlans] = useState<WeeklyPlan[]>([]);

  const loadAllData = async () => {
    try {
      const [roadmapRes, missionsRes, dailyRes, weeklyRes] = await Promise.all([
        api.getRoadmap(),
        api.getMissions(),
        api.getDailySchedule(),
        api.getWeeklyPlans()
      ]);
      setTasks(roadmapRes);
      if (roadmapRes.length > 0) {
        setSelectedTask(roadmapRes.find(t => t.status === 'in_progress') || roadmapRes[0]);
      }
      setMissions(missionsRes);
      if (missionsRes.length > 0) {
        setSelectedMission(missionsRes.find(m => m.status === 'unlocked' || m.status === 'in_progress') || missionsRes[0]);
      }
      setDailySchedule(dailyRes);
      setWeeklyPlans(weeklyRes);
    } catch (err) {
      console.error('Failed to load roadmap data:', err);
    }
  };

  useEffect(() => {
    loadAllData();
  }, [student?.id, student?.targetCareerId]);

  const handleGenerateNew = async () => {
    try {
      const res = await api.generateRoadmap(student?.targetCareerId);
      setTasks(res);
      if (res.length > 0) setSelectedTask(res[0]);
      celebrate('Regenerated personalized roadmap tailored to your target role!');
    } catch (err) {
      console.error('Failed to regenerate roadmap:', err);
    }
  };

  const handleToggleTask = async (task: RoadmapTask) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const res = await api.updateTaskStatus(task.id, newStatus);
      setTasks(prev => prev.map(t => (t.id === task.id ? res.task : t)));
      if (selectedTask?.id === task.id) setSelectedTask(res.task);
      if (newStatus === 'completed') {
        celebrate(`Completed "${task.title}"! Earned +${task.xpReward} XP!`);
      }
    } catch (err) {
      console.error('Failed to update task:', err);
    }
  };

  const handleCompleteMission = async (missionId: string) => {
    try {
      const res = await api.completeMission(missionId);
      celebrate(`Mission Mastered: "${res.mission.title}"! Earned +${res.mission.xpReward} XP!`);
      const updated = await api.getMissions();
      setMissions(updated);
      setSelectedMission(res.mission);
    } catch (err) {
      console.error('Failed to complete mission:', err);
    }
  };

  const handleHoursChange = async (hours: number) => {
    setWeeklyHours(hours);
    await updateProfile({ learningHoursPerWeek: hours });
  };

  const phases = Array.from(new Set(tasks.map(t => t.phaseTitle)));

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#19243a]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <Map className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Odyssey Map & Adaptive Curriculum
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Sequential progression path combining Duolingo-style milestone checkpoints, phase syllabus trees, and 90-min daily split pacing.
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1.5 bg-[#0a0f1d] p-1.5 rounded-2xl border border-[#19243a]">
          <button
            onClick={() => setActiveSubTab('mission_map')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'mission_map'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-[#121b2d]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Mission Map (12)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('syllabus_tree')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'syllabus_tree'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-[#121b2d]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Syllabus Tree</span>
          </button>

          <button
            onClick={() => setActiveSubTab('planner')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'planner'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-[#121b2d]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Daily & Weekly</span>
          </button>
        </div>
      </div>

      {/* Sub-Tab 1: Duolingo-Style Interactive Mission Map */}
      {activeSubTab === 'mission_map' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Cols: Winding 12-Node Mission Path */}
          <div className="lg:col-span-2 ascendr-card p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#19243a]">
              <div>
                <span className="text-xs font-mono uppercase font-bold text-amber-400 tracking-wider">Sequential Milestone Trail</span>
                <h3 className="text-lg font-bold text-white font-display">12 Celestial Engineering Checkpoints</h3>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {missions.filter(m => m.status === 'completed').length} / {missions.length} Conquered
              </span>
            </div>

            {/* Visual Node Path */}
            <div className="relative py-4 space-y-4">
              {missions.map((mission, idx) => {
                const isCompleted = mission.status === 'completed';
                const isUnlocked = mission.status === 'unlocked' || mission.status === 'in_progress';
                const isLocked = mission.status === 'locked';
                const isSelected = selectedMission?.id === mission.id;

                const offsetClass = idx % 3 === 0 ? 'sm:ml-4' : idx % 3 === 1 ? 'sm:ml-20' : 'sm:ml-36';

                return (
                  <div
                    key={mission.id}
                    onClick={() => !isLocked && setSelectedMission(mission)}
                    className={`relative p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 max-w-lg cursor-pointer ${offsetClass} ${
                      isSelected
                        ? 'bg-[#101828] border-cyan-500 shadow-xl shadow-cyan-950/50 ring-2 ring-cyan-500/30'
                        : isCompleted
                        ? 'bg-[#09101d] border-emerald-500/40 opacity-90'
                        : isUnlocked
                        ? 'bg-[#090e1a] border-[#1e2f4f] hover:border-cyan-500/60'
                        : 'bg-[#060910] border-[#131b2c] opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono font-extrabold text-sm border shadow-sm transition-transform ${
                        isCompleted
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50'
                          : isUnlocked
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 scale-105 shadow-cyan-500/20'
                          : 'bg-[#0e1626] text-slate-600 border-[#1a253a]'
                      }`}>
                        {isCompleted ? <Check className="w-5 h-5 text-emerald-400" /> : isLocked ? <Lock className="w-4 h-4 text-slate-500" /> : `0${mission.orderIndex}`}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono uppercase font-bold text-slate-400">
                            Node {mission.orderIndex} • {mission.missionType.toUpperCase()}
                          </span>
                          {isCompleted && (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300">DONE</span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-white leading-tight mt-0.5">{mission.title}</h4>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span className="text-xs font-mono font-bold text-amber-400 block">+{mission.xpReward} XP</span>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">{mission.difficulty}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Col: Mission Inspector & Verifier */}
          {selectedMission && (
            <div className="ascendr-card p-6 sm:p-7 space-y-5 h-fit sticky top-20 animate-in fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-[#19243a]">
                <span className="text-xs font-mono uppercase font-bold text-cyan-400">
                  Node 0{selectedMission.orderIndex} • Briefing
                </span>
                <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${
                  selectedMission.status === 'completed'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                }`}>
                  {selectedMission.status}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white font-display">{selectedMission.title}</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {selectedMission.lessonBrief}
                </p>
              </div>

              {/* Challenge Box */}
              <div className="p-4 rounded-xl bg-[#090e1a] border border-[#1b2c48] space-y-2 text-xs">
                <span className="font-mono font-bold text-amber-400 uppercase flex items-center gap-1.5">
                  <Sword className="w-3.5 h-3.5" /> Hands-On Challenge
                </span>
                <p className="text-slate-300 leading-relaxed font-mono text-[11px]">
                  {selectedMission.challengePrompt}
                </p>
              </div>

              {/* Prerequisites & XP */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">Required Competencies:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMission.prerequisites.map((prereq, i) => (
                    <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0d1628] border border-[#1e2f4f] text-slate-300">
                      • {prereq}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              {selectedMission.status !== 'completed' ? (
                <button
                  onClick={() => handleCompleteMission(selectedMission.id)}
                  className="ascendr-btn-primary w-full py-2.5 text-xs font-bold shadow-lg flex items-center justify-center gap-2 mt-4"
                >
                  <Zap className="w-4 h-4" />
                  <span>Execute & Verify Mission (+{selectedMission.xpReward} XP)</span>
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono text-center font-bold">
                  ✓ Verified & Recorded in Skill Passport
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Sub-Tab 2: Phase Syllabus Tree */}
      {activeSubTab === 'syllabus_tree' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="ascendr-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-white uppercase">
                    Workload & Deliberate Practice Budget
                  </span>
                  <p className="text-xs text-slate-400">
                    Allocating <strong className="text-cyan-400 font-mono">{weeklyHours} hours/week</strong> towards core execution
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {[5, 10, 15, 20].map(h => (
                  <button
                    key={h}
                    onClick={() => handleHoursChange(h)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                      weeklyHours === h
                        ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                        : 'bg-[#090d16] text-slate-400 hover:text-white border border-[#19243a]'
                    }`}
                  >
                    {h}h / wk
                  </button>
                ))}
              </div>
            </div>

            {phases.map((phaseTitle, pIdx) => {
              const phaseTasks = tasks.filter(t => t.phaseTitle === phaseTitle);
              const completedCount = phaseTasks.filter(t => t.status === 'completed').length;
              const progress = Math.round((completedCount / (phaseTasks.length || 1)) * 100);

              return (
                <div key={pIdx} className="ascendr-card p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#19243a]">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-mono font-bold text-xs flex items-center justify-center">
                        0{pIdx + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-white font-mono">{phaseTitle}</h3>
                        <span className="text-xs text-slate-400 font-mono">
                          {completedCount} of {phaseTasks.length} modules completed ({progress}%)
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/30">
                      +{phaseTasks.reduce((acc, cur) => acc + cur.xpReward, 0)} XP
                    </span>
                  </div>

                  <div className="space-y-3 pt-1">
                    {phaseTasks.map(task => {
                      const isDone = task.status === 'completed';
                      const isSelected = selectedTask?.id === task.id;

                      return (
                        <div
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-[#101828] border-cyan-500/60 shadow-md ring-2 ring-cyan-500/20'
                              : 'bg-[#080d17] border-[#162238] hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleTask(task);
                              }}
                              className="flex-shrink-0 text-slate-400 hover:text-emerald-400 transition-colors"
                            >
                              {isDone ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-600" />
                              )}
                            </button>

                            <div className="min-w-0">
                              <h4 className={`text-xs font-bold truncate ${
                                isDone ? 'line-through text-slate-500' : 'text-white'
                              }`}>
                                {task.title}
                              </h4>
                              <span className="text-[11px] text-slate-400 font-mono truncate block mt-0.5">
                                {task.estimatedHours}h • {task.difficulty.toUpperCase()}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-xs font-mono font-bold text-amber-400">
                              +{task.xpReward} XP
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {selectedTask && (
            <div className="ascendr-card p-6 space-y-5 h-fit sticky top-20">
              <div className="pb-3 border-b border-[#19243a] flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase text-cyan-400">
                  {selectedTask.phaseTitle}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                  selectedTask.status === 'completed'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                }`}>
                  {selectedTask.status.toUpperCase()}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white font-display">{selectedTask.title}</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {selectedTask.explanation}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#080d17] border border-[#162238] space-y-2 text-xs">
                <span className="font-mono font-bold text-cyan-300 uppercase block">
                  💻 Practical Challenge:
                </span>
                <p className="text-slate-300">{selectedTask.practicalActivity}</p>
                <div className="mt-2 pt-2 border-t border-[#19243a] text-slate-400">
                  <strong className="text-white">Completion Criteria:</strong> {selectedTask.completionCriteria}
                </div>
              </div>

              <button
                onClick={() => handleToggleTask(selectedTask)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                  selectedTask.status === 'completed'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'ascendr-btn-primary shadow-md'
                }`}
              >
                {selectedTask.status === 'completed' ? 'Mark Incomplete' : 'Complete Module'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Sub-Tab 3: Multi-Tier Daily & Weekly Planner */}
      {activeSubTab === 'planner' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="ascendr-card p-6 sm:p-7 space-y-5 lg:col-span-1">
            <div className="flex items-center justify-between pb-3 border-b border-[#19243a]">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-cyan-400">Daily Deliberate Practice</span>
                <h3 className="text-base font-bold text-white font-display">{dailySchedule?.targetMinutes || 90}-Minute Pacing Routine</h3>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {dailySchedule?.targetMinutes || 90}m Total
              </span>
            </div>

            <div className="space-y-3">
              {dailySchedule?.blocks.map((blk, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#080d17] border border-[#162238] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.2 rounded bg-cyan-500/10 text-cyan-400">
                      {blk.category.toUpperCase()} • {blk.timeMin}m
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Block {idx + 1}</span>
                  </div>
                  <h5 className="text-xs font-bold text-white">{blk.title}</h5>
                  <p className="text-[11px] text-slate-400 leading-snug">{blk.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="ascendr-card p-6 sm:p-7 space-y-5 lg:col-span-2">
            <div className="flex items-center justify-between pb-3 border-b border-[#19243a]">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-amber-400">Monthly Horizon</span>
                <h3 className="text-base font-bold text-white font-display">4-Week Milestones & Concrete Deliverables</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Target: {student?.targetCareerId.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {weeklyPlans.map((week, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#080d17] border border-[#162238] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-400">Week 0{week.weekNumber}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${week.completed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                      {week.completed ? 'COMPLETED' : 'IN PROGRESS'}
                    </span>
                  </div>

                  <h5 className="text-xs font-bold text-white">{week.mainObjective}</h5>

                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block mb-1">Focus Areas:</span>
                    <div className="flex flex-wrap gap-1">
                      {week.focusSkills.map((sk, i) => (
                        <span key={i} className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#0d1424] text-slate-300 border border-[#1a253a]">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#162238]">
                    <span className="text-[10px] font-mono text-emerald-400 block mb-1">Verified Deliverable:</span>
                    <p className="text-[11px] text-slate-300 font-mono">{week.deliverables[0]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
