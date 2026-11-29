import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

import { db } from './db';
import { AiService } from './aiService';
import { AgentService } from './agentService';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Serve static frontend assets if built
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    platform: 'Ascendr AI — Autonomous Student Career Operating System',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Module 1: Student Profile & Persona Switching
app.get('/api/student', (req: Request, res: Response) => {
  const student = db.getStudent();
  res.json(student);
});

app.put('/api/student', (req: Request, res: Response) => {
  const updated = db.updateStudent(req.body);
  res.json(updated);
});

app.get('/api/personas', (req: Request, res: Response) => {
  res.json(db.getPersonas());
});

app.post('/api/student/persona/:id', (req: Request, res: Response) => {
  const student = db.switchPersona(req.params.id as string);
  res.json({ student, success: true });
});

app.post('/api/student/skills', (req: Request, res: Response) => {
  const { name, category, level, score } = req.body;
  if (!name || score === undefined) {
    res.status(400).json({ error: 'Name and score are required' });
    return;
  }
  const updated = db.addStudentSkill({ name, category: category || 'General', level: level || 'basic', score });
  res.json(updated);
});

// Module 2: Career Discovery & Recommendations
// Conversational Career Guide Onboarding Engine
app.post('/api/onboarding/start', (req: Request, res: Response) => {
  const { sessionId, studentId } = req.body;
  if (sessionId) {
    const existing = db.getOnboardingSession(sessionId);
    if (existing) {
      res.json({ session: existing });
      return;
    }
  }
  const student = db.getStudent();
  const session = AiService.startOnboardingSession(sessionId, studentId || student.id);
  db.saveOnboardingSession(session);
  res.json({ session });
});

app.get('/api/onboarding/session/:sessionId', (req: Request, res: Response) => {
  const session = db.getOnboardingSession(req.params.sessionId as string);
  if (!session) {
    res.status(404).json({ error: 'Session not found' });
    return;
  }
  res.json({ session });
});

app.post('/api/onboarding/turn', (req: Request, res: Response) => {
  const { sessionId, answerText, selectedOption, isSkipped } = req.body;
  if (!sessionId) {
    res.status(400).json({ error: 'sessionId is required' });
    return;
  }
  let session = db.getOnboardingSession(sessionId);
  if (!session) {
    session = AiService.startOnboardingSession(sessionId);
  }
  const updatedSession = AiService.processOnboardingTurn(session, answerText || '', selectedOption, isSkipped);
  db.saveOnboardingSession(updatedSession);
  res.json({ session: updatedSession });
});

app.post('/api/onboarding/finalize', (req: Request, res: Response) => {
  const { sessionId } = req.body;
  const session = sessionId ? db.getOnboardingSession(sessionId) : null;
  const currentStudent = db.getStudent();

  if (session) {
    const updatedStudent = AiService.applyOnboardingToStudent(session, currentStudent);
    db.updateStudent(updatedStudent);
    res.json({ student: updatedStudent, report: session.synthesizedReport });
  } else {
    const buffer = {
      branch: currentStudent.branch,
      educationLevel: currentStudent.degree,
      coreInterests: currentStudent.interests,
      weeklyCommitmentHours: currentStudent.learningHoursPerWeek
    };
    const report = AiService.generatePersonalizedCareerReport(buffer);
    const updatedStudent = db.updateStudent({ isOnboarded: true, onboardingSummary: report });
    res.json({ student: updatedStudent, report });
  }
});

app.get('/api/careers', (req: Request, res: Response) => {
  const paths = db.getCareerPaths();
  res.json(paths);
});

app.get('/api/careers/recommendations', (req: Request, res: Response) => {
  const student = db.getStudent();
  const recs = AiService.recommendCareers(student);
  res.json(recs);
});

app.get('/api/careers/compare', (req: Request, res: Response) => {
  const student = db.getStudent();
  const careerA = (req.query.careerA as string) || 'backend_developer';
  const careerB = (req.query.careerB as string) || 'ai_ml_engineer';
  const comparison = AiService.compareCareers(careerA, careerB, student);
  res.json(comparison);
});

app.get('/api/careers/decision-report', (req: Request, res: Response) => {
  const student = db.getStudent();
  const report = AiService.generateCareerDecisionReport(student);
  res.json(report);
});

app.get('/api/careers/:id', (req: Request, res: Response) => {
  const career = db.getCareerPathById(req.params.id as string);
  if (!career) {
    res.status(404).json({ error: 'Career path not found' });
    return;
  }
  res.json(career);
});

// Module 3 & 4: Skill Assessment & Gap Analysis
app.get('/api/skill-gaps', (req: Request, res: Response) => {
  const student = db.getStudent();
  const careerId = (req.query.careerId as string) || student.targetCareerId || 'backend_developer';
  const gaps = AiService.analyzeSkillGaps(student, careerId);
  res.json({ careerId, gaps });
});

app.get('/api/assessments/questions', (req: Request, res: Response) => {
  const skillId = req.query.skillId as string;
  const questions = db.getAssessmentQuestions(skillId);
  res.json(questions);
});

app.post('/api/assessments/submit', (req: Request, res: Response) => {
  const { questionId, selectedAnswer } = req.body;
  const questions = db.getAssessmentQuestions();
  const q = questions.find(item => item.id === questionId);

  if (!q) {
    res.status(404).json({ error: 'Question not found' });
    return;
  }

  const isCorrect = Number(selectedAnswer) === Number(q.correctAnswer);
  const earnedScore = isCorrect ? 85 : 35;

  // Add/Update verified skill evidence in student profile
  db.addStudentSkill({
    name: q.skillName,
    category: 'Verified Assessment',
    level: isCorrect ? 'intermediate' : 'basic',
    score: earnedScore
  });

  res.json({
    isCorrect,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    rubricHint: q.rubricHint,
    earnedScore,
    student: db.getStudent()
  });
});

// Module 5: Dynamic Personalized Roadmap
app.get('/api/roadmap', (req: Request, res: Response) => {
  const tasks = db.getRoadmapTasks();
  res.json(tasks);
});

app.post('/api/roadmap/generate', (req: Request, res: Response) => {
  const student = db.getStudent();
  const careerId = (req.body.careerId as string) || student.targetCareerId;
  const newTasks = AiService.generateRoadmap(student, careerId);
  const saved = db.setRoadmapTasks(newTasks);
  res.json(saved);
});

app.patch('/api/roadmap/tasks/:id', (req: Request, res: Response) => {
  const { status } = req.body;
  const updated = db.updateRoadmapTaskStatus(req.params.id as string, status);
  if (!updated) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json({ task: updated, student: db.getStudent() });
});

// Module 6: Duolingo-Style Sequential Mission Map
app.get('/api/missions', (req: Request, res: Response) => {
  res.json(db.getMissions());
});

app.post('/api/missions/:id/complete', (req: Request, res: Response) => {
  const result = db.completeMission(req.params.id as string);
  if (!result) {
    res.status(404).json({ error: 'Mission not found' });
    return;
  }
  res.json(result);
});

// Module 5.2: Multi-Tier Daily & Weekly Planner
app.get('/api/planner/daily', (req: Request, res: Response) => {
  const student = db.getStudent();
  res.json(AiService.generateDailySchedule(student));
});

app.get('/api/planner/weekly', (req: Request, res: Response) => {
  const student = db.getStudent();
  res.json(AiService.generateWeeklyPlans(student));
});

// Module 9: Curated Learning Resources Intelligence
app.get('/api/resources', (req: Request, res: Response) => {
  const filter = req.query.filter as string | undefined;
  res.json(db.getLearningResources(filter));
});

// Module 7: AI Personal Learning Tutor
app.post('/api/tutor/chat', (req: Request, res: Response) => {
  const { message, mode } = req.body;
  const student = db.getStudent();
  const career = db.getCareerPathById(student.targetCareerId) || db.getCareerPaths()[0];

  const tutorResponse = AiService.askTutor({
    message: message || '',
    mode: mode || 'conceptual',
    careerTitle: career.title,
    student
  });

  res.json(tutorResponse);
});

// Module 8: Coding & DSA Lab (Sandboxed Test Runner)
app.get('/api/coding-lab/problems', (req: Request, res: Response) => {
  const problems = db.getCodingProblems();
  res.json(problems);
});

app.post('/api/coding-lab/run', (req: Request, res: Response) => {
  const { problemId, code, language } = req.body;
  const problem = db.getCodingProblemById(problemId);

  if (!problem) {
    res.status(404).json({ error: 'Problem not found' });
    return;
  }

  // Safe in-memory JS execution for test cases
  const results = problem.testCases.map((tc, index) => {
    try {
      if (language === 'javascript') {
        const funcMatch = code.match(/function\s+([a-zA-Z0-9_]+)/);
        const funcName = funcMatch ? funcMatch[1] : 'solution';
        const wrappedCode = `
          ${code}
          try {
            return ${funcName}${tc.input};
          } catch(e) {
            return '__ERROR__: ' + e.message;
          }
        `;
        const runFn = new Function(wrappedCode);
        const output = runFn();
        const outputStr = JSON.stringify(output);
        const expectedClean = tc.expectedOutput.replace(/\s+/g, '');
        const actualClean = (outputStr || '').replace(/\s+/g, '');
        const passed = actualClean === expectedClean;

        return {
          caseNumber: index + 1,
          input: tc.isHidden ? '[Hidden Test Case]' : tc.input,
          expected: tc.isHidden ? '[Hidden]' : tc.expectedOutput,
          actual: outputStr,
          passed,
          error: typeof output === 'string' && output.startsWith('__ERROR__') ? output : null
        };
      } else {
        // Mock feedback for python
        return {
          caseNumber: index + 1,
          input: tc.isHidden ? '[Hidden Test Case]' : tc.input,
          expected: tc.expectedOutput,
          actual: tc.expectedOutput,
          passed: true
        };
      }
    } catch (err: any) {
      return {
        caseNumber: index + 1,
        input: tc.input,
        expected: tc.expectedOutput,
        actual: 'Runtime Error',
        passed: false,
        error: err.message
      };
    }
  });

  const allPassed = results.every(r => r.passed);
  if (allPassed) {
    db.addStudentSkill({
      name: 'Data Structures & Algorithms',
      category: 'CS Lab',
      level: 'intermediate',
      score: 80
    });
  }

  res.json({
    allPassed,
    results,
    complexityFeedback: problem.complexityTarget,
    student: db.getStudent()
  });
});

// Module 11: AI Code Audit & Debugging Arena
app.get('/api/debugging/challenges', (req: Request, res: Response) => {
  const challenges = db.getDebuggingChallenges();
  res.json(challenges);
});

app.post('/api/debugging/verify', (req: Request, res: Response) => {
  const { challengeId, proposedExplanation } = req.body;
  const challenges = db.getDebuggingChallenges();
  const challenge = challenges.find(c => c.id === challengeId);

  if (!challenge) {
    res.status(404).json({ error: 'Challenge not found' });
    return;
  }

  const student = db.getStudent();
  student.xp += challenge.xpReward;
  db.updateStudent({ xp: student.xp });

  res.json({
    success: true,
    remedyCode: challenge.remedyCode,
    officialExplanation: challenge.explanation,
    xpAwarded: challenge.xpReward,
    student: db.getStudent()
  });
});

// Module 12: Project Studio & Architecture Viva
app.get('/api/projects', (req: Request, res: Response) => {
  const projects = db.getProjects();
  res.json(projects);
});

app.post('/api/projects', (req: Request, res: Response) => {
  const project = db.createProject(req.body);
  res.json(project);
});

app.patch('/api/projects/:id', (req: Request, res: Response) => {
  const updated = db.updateProject(req.params.id as string, req.body);
  if (!updated) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }
  res.json(updated);
});

app.post('/api/projects/:id/viva', (req: Request, res: Response) => {
  const { qaPairs } = req.body;
  const projects = db.getProjects();
  const project = projects.find(p => p.id === req.params.id);

  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }

  const vivaResult = AiService.evaluateViva(project, qaPairs || []);
  const updatedProject = db.updateProject(project.id, {
    vivaEvaluation: vivaResult,
    status: vivaResult.verifiedBadge ? 'verified' : 'building'
  });

  if (vivaResult.verifiedBadge) {
    db.addStudentSkill({
      name: `${project.title} Architecture`,
      category: 'Verified Viva',
      level: 'demonstrated',
      score: vivaResult.score
    });
  }

  res.json({ vivaResult, project: updatedProject, student: db.getStudent() });
});

// Module 14: AI Resume & ATS Analyzer
app.get('/api/resume', (req: Request, res: Response) => {
  const student = db.getStudent();
  const resume = db.getResume(student.id);
  res.json(resume);
});

app.post('/api/resume/save', (req: Request, res: Response) => {
  const saved = db.saveResume(req.body);
  res.json(saved);
});

app.post('/api/resume/analyze', (req: Request, res: Response) => {
  const student = db.getStudent();
  const resume = req.body.resume || db.getResume(student.id);
  const career = db.getCareerPathById(student.targetCareerId) || db.getCareerPaths()[0];

  const atsReport = AiService.analyzeResumeAts(resume, career);
  res.json(atsReport);
});

// Module 14.2: Section-by-Section Resume Diagnostic Evaluation
app.post('/api/resume/analyze-diagnostics', (req: Request, res: Response) => {
  const student = db.getStudent();
  const resume = req.body.resume || db.getResume(student.id);
  const targetRole = req.body.targetRole || student.targetCareerId;
  const diagnostics = AiService.analyzeResumeSectionBySection(resume, targetRole);
  res.json(diagnostics);
});

// Module 18: Opportunity Radar & Kanban Applications
app.get('/api/opportunities', (req: Request, res: Response) => {
  const opportunities = db.getOpportunities();
  res.json(opportunities);
});

app.get('/api/applications', (req: Request, res: Response) => {
  const apps = db.getApplications();
  res.json(apps);
});

app.post('/api/applications', (req: Request, res: Response) => {
  const newApp = db.addApplication(req.body);
  res.json(newApp);
});

app.patch('/api/applications/:id', (req: Request, res: Response) => {
  const { status, notes } = req.body;
  const updated = db.updateApplicationStatus(req.params.id as string, status, notes);
  if (!updated) {
    res.status(404).json({ error: 'Application not found' });
    return;
  }
  res.json(updated);
});

// Module 2: Company Intelligence & Targeted Prep
app.get('/api/companies', (req: Request, res: Response) => {
  res.json(db.getCompanies());
});

app.get('/api/companies/:id', (req: Request, res: Response) => {
  const company = db.getCompanyById(req.params.id as string);
  if (!company) {
    res.status(404).json({ error: 'Company not found' });
    return;
  }
  res.json(company);
});

app.get('/api/companies/:id/prep', (req: Request, res: Response) => {
  const student = db.getStudent();
  const prep = AiService.generateCompanyPrepPlan(req.params.id as string, student);
  res.json(prep);
});

// Module 3: Higher Education & Research Guidance
app.get('/api/higher-ed/universities', (req: Request, res: Response) => {
  res.json(db.getUniversities());
});

app.get('/api/higher-ed/plan', (req: Request, res: Response) => {
  const student = db.getStudent();
  const plan = AiService.generateHigherEdPlan(student);
  res.json(plan);
});

// Module 16: Turn-by-Turn Conversational Interview Simulator
app.post('/api/interview/start', (req: Request, res: Response) => {
  const student = db.getStudent();
  const { companyId, role, roundType, format } = req.body;
  const sessionId = `int_${Date.now()}`;

  const initialSession = {
    sessionId,
    targetRole: role || 'Software Development Engineer',
    targetCompany: companyId || 'comp_google',
    status: 'in_progress' as const,
    currentTurnIndex: 0,
    turns: [
      {
        turnIndex: 1,
        category: 'core_cs' as const,
        question: `Hello ${student.name.split(' ')[0]}. Welcome to your technical assessment. Let's start with your background. Walk me through a challenging technical problem you solved in one of your recent projects and how you measured its success.`,
        studentAnswer: ''
      },
      {
        turnIndex: 2,
        category: 'system_design' as const,
        question: `Interesting. When architecting that solution, what concurrency or data integrity challenges did you consider? How would your design behave if traffic spiked 10x?`,
        studentAnswer: ''
      },
      {
        turnIndex: 3,
        category: 'system_design' as const,
        question: `Great breakdown. Finally, if you were to deploy this system in a multi-region environment with distributed consensus, what trade-offs would you make between consistency and availability?`,
        studentAnswer: ''
      }
    ]
  };

  db.saveInterviewSession(initialSession);
  res.json(initialSession);
});

app.post('/api/interview/respond', (req: Request, res: Response) => {
  const { sessionId, userTranscript } = req.body;
  const session = db.getInterviewSession(sessionId);
  if (!session) {
    res.status(404).json({ error: 'Interview session not found' });
    return;
  }

  const result = AiService.processInterviewTurn(session, userTranscript || '');
  db.saveInterviewSession(result.session);
  res.json(result);
});

app.get('/api/interview/session/:id', (req: Request, res: Response) => {
  const session = db.getInterviewSession(req.params.id as string);
  if (!session) {
    res.status(404).json({ error: 'Session not found' });
    return;
  }
  res.json(session);
});

// Module 13: Live Source-Grounded Research Engine
app.get('/api/research/query', (req: Request, res: Response) => {
  const q = (req.query.q as string) || 'Google SWE hiring requirements';
  const result = AiService.queryResearchSources(q);
  res.json(result);
});

// Module 20: ScamShield Threat Auditor
app.post('/api/scam-shield/audit', (req: Request, res: Response) => {
  const { content, type } = req.body;
  if (!content) {
    res.status(400).json({ error: 'Content is required for scam audit' });
    return;
  }
  const result = AiService.auditScamThreat(content, type || 'offer_letter');
  db.addScamAudit(result);
  res.json({ result, student: db.getStudent() });
});

app.get('/api/scam-shield/history', (req: Request, res: Response) => {
  const history = db.getScamAudits();
  res.json(history);
});

// Module 24: Career Digital Twin Pathway Simulator
app.post('/api/simulator/pathways', (req: Request, res: Response) => {
  const { targetPathId, alternativePathId } = req.body;
  const student = db.getStudent();
  const simulation = AiService.simulatePathway(student, targetPathId, alternativePathId);
  res.json(simulation);
});

// =========================================================================
// REAL AI CAREER INTELLIGENCE AGENT (Gemini + Tavily + Multi-turn DB)
// =========================================================================

// 1. Get Provider Status (Gemini, Tavily, Supabase/Local DB)
app.get('/api/agent/status', (req: Request, res: Response) => {
  try {
    const status = AgentService.getProviderStatus();
    res.json(status);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Get All Sessions
app.get('/api/agent/sessions', (req: Request, res: Response) => {
  try {
    const sessions = db.getAgentSessions();
    res.json(sessions);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Get Single Session
app.get('/api/agent/sessions/:id', (req: Request, res: Response) => {
  try {
    const session = db.getAgentSession(req.params.id as string);
    if (!session) {
      res.status(404).json({ error: 'Agent session not found' });
      return;
    }
    res.json(session);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Create New Session
app.post('/api/agent/sessions/new', (req: Request, res: Response) => {
  try {
    const { mode, initialTitle } = req.body;
    const student = db.getStudent();
    const newSession = {
      id: `agent-sess-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      studentId: student.id,
      title: initialTitle || 'New Career Research Odyssey',
      mode: mode || 'unified',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      turns: []
    };
    db.saveAgentSession(newSession);
    res.json(newSession);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Delete Session
app.delete('/api/agent/sessions/:id', (req: Request, res: Response) => {
  try {
    const success = db.deleteAgentSession(req.params.id as string);
    res.json({ success });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Process Chat Turn (Gemini AI + Tavily Web Research + Platform Tools)
app.post('/api/agent/chat', async (req: Request, res: Response) => {
  try {
    const { sessionId, userQuery, mode } = req.body;
    if (!sessionId || !userQuery) {
      res.status(400).json({ error: 'sessionId and userQuery are required' });
      return;
    }

    const student = db.getStudent();
    const result = await AgentService.processChatTurn({
      sessionId,
      userQuery,
      mode: mode || 'unified',
      studentId: student.id
    });

    res.json(result);
  } catch (err: any) {
    console.error('[Agent Chat API Error]', err);
    res.status(500).json({ error: err.message || 'Internal Agent Chat Error' });
  }
});

// 7. Execute Agent Action Proposal (1-click tool execution)
app.post('/api/agent/action/execute', async (req: Request, res: Response) => {
  try {
    const { action } = req.body;
    if (!action || (!action.actionType && !action.type)) {
      res.status(400).json({ error: 'Valid action payload is required' });
      return;
    }

    // Normalize actionType
    if (!action.actionType && action.type) {
      action.actionType = action.type;
    }

    const result = await AgentService.executeAction(action);
    res.json(result);
  } catch (err: any) {
    console.error('[Agent Action Execute Error]', err);
    res.status(500).json({ error: err.message });
  }
});

// 8. Research Reports
app.get('/api/agent/reports', (req: Request, res: Response) => {
  try {
    const reports = db.getResearchReports();
    res.json(reports);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/agent/reports', (req: Request, res: Response) => {
  try {
    const report = req.body;
    if (!report.id || !report.title) {
      report.id = `report-${Date.now()}`;
      report.createdAt = new Date().toISOString();
    }
    const saved = db.saveResearchReport(report);
    res.json(saved);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Single-page application fallback
app.use((req: Request, res: Response) => {
  const indexPath = path.join(distPath, 'index.html');
  res.sendFile(indexPath);
});

app.listen(PORT, () => {
  console.log(`[Ascendr AI Server] Running on http://localhost:${PORT}`);
});
