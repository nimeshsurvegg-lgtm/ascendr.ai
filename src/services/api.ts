import {
  StudentProfile,
  CareerPath,
  AssessmentQuestion,
  CodingProblem,
  DebuggingChallenge,
  OpportunityItem,
  ApplicationTrackerItem,
  ProjectWorkspace,
  ResumeData,
  ScamAuditResult,
  RoadmapTask,
  SkillGapItem,
  OnboardingSession,
  CareerRecommendationReport,
  AgentSession,
  AgentTurn,
  AgentCitation,
  AgentActionProposal,
  ResearchReportItem
} from '../../server/types';

const BASE_URL = '/api';

export const api = {
  // Student Profile
  async getStudent(): Promise<StudentProfile> {
    const res = await fetch(`${BASE_URL}/student`);
    return res.json();
  },

  async updateStudent(updates: Partial<StudentProfile>): Promise<StudentProfile> {
    const res = await fetch(`${BASE_URL}/student`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return res.json();
  },

  async addStudentSkill(skill: { name: string; category?: string; level?: string; score: number }): Promise<StudentProfile> {
    const res = await fetch(`${BASE_URL}/student/skills`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(skill)
    });
    return res.json();
  },

  // Conversational Career Guide Onboarding
  async startOnboarding(sessionId?: string): Promise<{ session: OnboardingSession }> {
    const res = await fetch(`${BASE_URL}/onboarding/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    });
    return res.json();
  },

  async getOnboardingSession(sessionId: string): Promise<{ session: OnboardingSession }> {
    const res = await fetch(`${BASE_URL}/onboarding/session/${sessionId}`);
    return res.json();
  },

  async submitOnboardingTurn(payload: {
    sessionId: string;
    answerText?: string;
    selectedOption?: string;
    isSkipped?: boolean;
  }): Promise<{ session: OnboardingSession }> {
    const res = await fetch(`${BASE_URL}/onboarding/turn`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  },

  async finalizeOnboarding(sessionId?: string): Promise<{
    student: StudentProfile;
    report: CareerRecommendationReport;
  }> {
    const res = await fetch(`${BASE_URL}/onboarding/finalize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    });
    return res.json();
  },

  // Career Discovery & Recommendations
  async getCareers(): Promise<CareerPath[]> {
    const res = await fetch(`${BASE_URL}/careers`);
    return res.json();
  },

  async getCareerRecommendations(): Promise<{
    rankedCareers: {
      career: CareerPath;
      matchPercentage: number;
      whySuitable: string;
      existingStrengths: string[];
      criticalGaps: string[];
      estimatedPreparationWeeks: number;
      challengesToExpect: string;
    }[];
  }> {
    const res = await fetch(`${BASE_URL}/careers/recommendations`);
    return res.json();
  },

  async getCareerById(id: string): Promise<CareerPath> {
    const res = await fetch(`${BASE_URL}/careers/${id}`);
    return res.json();
  },

  // Skill Gaps
  async getSkillGaps(careerId?: string): Promise<{ careerId: string; gaps: SkillGapItem[] }> {
    const url = careerId ? `${BASE_URL}/skill-gaps?careerId=${careerId}` : `${BASE_URL}/skill-gaps`;
    const res = await fetch(url);
    return res.json();
  },

  // Assessments
  async getAssessmentQuestions(skillId?: string): Promise<AssessmentQuestion[]> {
    const url = skillId ? `${BASE_URL}/assessments/questions?skillId=${skillId}` : `${BASE_URL}/assessments/questions`;
    const res = await fetch(url);
    return res.json();
  },

  async submitAssessment(questionId: string, selectedAnswer: number | string): Promise<{
    isCorrect: boolean;
    correctAnswer: number | string;
    explanation: string;
    rubricHint: string;
    earnedScore: number;
    student: StudentProfile;
  }> {
    const res = await fetch(`${BASE_URL}/assessments/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId, selectedAnswer })
    });
    return res.json();
  },

  // Dynamic Roadmap
  async getRoadmap(): Promise<RoadmapTask[]> {
    const res = await fetch(`${BASE_URL}/roadmap`);
    return res.json();
  },

  async generateRoadmap(careerId?: string): Promise<RoadmapTask[]> {
    const res = await fetch(`${BASE_URL}/roadmap/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ careerId })
    });
    return res.json();
  },

  async updateTaskStatus(id: string, status: RoadmapTask['status']): Promise<{ task: RoadmapTask; student: StudentProfile }> {
    const res = await fetch(`${BASE_URL}/roadmap/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  // AI Tutor
  async askTutor(message: string, mode: string): Promise<{ reply: string; followUpQuestion: string; hintOnly: boolean }> {
    const res = await fetch(`${BASE_URL}/tutor/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, mode })
    });
    return res.json();
  },

  // Coding Lab
  async getCodingProblems(): Promise<CodingProblem[]> {
    const res = await fetch(`${BASE_URL}/coding-lab/problems`);
    return res.json();
  },

  async runCodingChallenge(problemId: string, code: string, language: string): Promise<{
    allPassed: boolean;
    results: { caseNumber: number; input: string; expected: string; actual: string; passed: boolean; error?: string }[];
    complexityFeedback: { time: string; space: string };
    student: StudentProfile;
  }> {
    const res = await fetch(`${BASE_URL}/coding-lab/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problemId, code, language })
    });
    return res.json();
  },

  // Debugging Arena
  async getDebuggingChallenges(): Promise<DebuggingChallenge[]> {
    const res = await fetch(`${BASE_URL}/debugging/challenges`);
    return res.json();
  },

  async verifyDebuggingBug(challengeId: string, proposedExplanation: string): Promise<{
    success: boolean;
    remedyCode: string;
    officialExplanation: string;
    xpAwarded: number;
    student: StudentProfile;
  }> {
    const res = await fetch(`${BASE_URL}/debugging/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ challengeId, proposedExplanation })
    });
    return res.json();
  },

  // Projects & Viva
  async getProjects(): Promise<ProjectWorkspace[]> {
    const res = await fetch(`${BASE_URL}/projects`);
    return res.json();
  },

  async createProject(project: Omit<ProjectWorkspace, 'id' | 'createdAt'>): Promise<ProjectWorkspace> {
    const res = await fetch(`${BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project)
    });
    return res.json();
  },

  async updateProject(id: string, updates: Partial<ProjectWorkspace>): Promise<ProjectWorkspace> {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return res.json();
  },

  async conductViva(projectId: string, qaPairs: { question: string; studentAnswer: string }[]): Promise<{
    vivaResult: any;
    project: ProjectWorkspace;
    student: StudentProfile;
  }> {
    const res = await fetch(`${BASE_URL}/projects/${projectId}/viva`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qaPairs })
    });
    return res.json();
  },

  // Resume & ATS
  async getResume(): Promise<ResumeData> {
    const res = await fetch(`${BASE_URL}/resume`);
    return res.json();
  },

  async saveResume(resume: ResumeData): Promise<ResumeData> {
    const res = await fetch(`${BASE_URL}/resume/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resume)
    });
    return res.json();
  },

  async analyzeResumeAts(resume?: ResumeData): Promise<{
    score: number;
    keywordMatches: string[];
    missingKeywords: string[];
    bulletImprovements: { original: string; improved: string; reason: string }[];
    summaryCritique: string;
  }> {
    const res = await fetch(`${BASE_URL}/resume/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resume })
    });
    return res.json();
  },

  // Opportunities & Tracker
  async getOpportunities(): Promise<OpportunityItem[]> {
    const res = await fetch(`${BASE_URL}/opportunities`);
    return res.json();
  },

  async getApplications(): Promise<ApplicationTrackerItem[]> {
    const res = await fetch(`${BASE_URL}/applications`);
    return res.json();
  },

  async addApplication(app: Omit<ApplicationTrackerItem, 'id'>): Promise<ApplicationTrackerItem> {
    const res = await fetch(`${BASE_URL}/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(app)
    });
    return res.json();
  },

  async updateApplicationStatus(id: string, status: ApplicationTrackerItem['status'], notes?: string): Promise<ApplicationTrackerItem> {
    const res = await fetch(`${BASE_URL}/applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, notes })
    });
    return res.json();
  },

  // ScamShield
  async auditScam(content: string, type: string): Promise<{ result: ScamAuditResult; student: StudentProfile }> {
    const res = await fetch(`${BASE_URL}/scam-shield/audit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, type })
    });
    return res.json();
  },

  async getScamAuditHistory(): Promise<ScamAuditResult[]> {
    const res = await fetch(`${BASE_URL}/scam-shield/history`);
    return res.json();
  },

  // Digital Twin Pathway Simulator
  async simulatePathway(targetPathId: string, alternativePathId: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/simulator/pathways`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetPathId, alternativePathId })
    });
    return res.json();
  },

  // 17. Personas & Switching (A-E)
  async getPersonas(): Promise<{ id: string; name: string; branch: string; role: string; year: number; college: string; mode: string }[]> {
    const res = await fetch(`${BASE_URL}/personas`);
    return res.json();
  },

  async switchPersona(personaId: string): Promise<{ student: StudentProfile; success: boolean }> {
    const res = await fetch(`${BASE_URL}/student/persona/${personaId}`, { method: 'POST' });
    return res.json();
  },

  // 1.2 Side-by-Side Comparison & Decision Report
  async compareCareers(careerA: string, careerB: string): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/careers/compare?careerA=${careerA}&careerB=${careerB}`);
    return res.json();
  },

  async getCareerDecisionReport(): Promise<any> {
    const res = await fetch(`${BASE_URL}/careers/decision-report`);
    return res.json();
  },

  // 2. Company Intelligence & Specific Prep
  async getCompanies(): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/companies`);
    return res.json();
  },

  async getCompanyById(id: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/companies/${id}`);
    return res.json();
  },

  async getCompanyPrep(companyId: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/companies/${companyId}/prep`);
    return res.json();
  },

  // 3. Higher Education & Research Guidance
  async getUniversities(): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/higher-ed/universities`);
    return res.json();
  },

  async getHigherEdPlan(): Promise<any> {
    const res = await fetch(`${BASE_URL}/higher-ed/plan`);
    return res.json();
  },

  // 6. Duolingo-Style Sequential Mission Map
  async getMissions(): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/missions`);
    return res.json();
  },

  async completeMission(missionId: string): Promise<{ mission: any; student: StudentProfile }> {
    const res = await fetch(`${BASE_URL}/missions/${missionId}/complete`, { method: 'POST' });
    return res.json();
  },

  // 5. Multi-Tier Daily & Weekly Planner
  async getDailySchedule(): Promise<any> {
    const res = await fetch(`${BASE_URL}/planner/daily`);
    return res.json();
  },

  async getWeeklyPlans(): Promise<any[]> {
    const res = await fetch(`${BASE_URL}/planner/weekly`);
    return res.json();
  },

  // 9. Curated Learning Resources Intelligence
  async getLearningResources(filter?: string): Promise<any[]> {
    const url = filter ? `${BASE_URL}/resources?filter=${encodeURIComponent(filter)}` : `${BASE_URL}/resources`;
    const res = await fetch(url);
    return res.json();
  },

  // 7. Section-by-Section Resume Diagnostic Evaluation
  async analyzeResumeDiagnostics(resume?: ResumeData, targetRole?: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/resume/analyze-diagnostics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resume, targetRole })
    });
    return res.json();
  },

  // 11. Conversational Turn-by-Turn AI Interview Simulator
  async startInterview(companyId: string, role?: string, roundType?: string, format?: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/interview/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companyId, role, roundType, format })
    });
    return res.json();
  },

  async respondInterview(sessionId: string, userTranscript: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/interview/respond`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, userTranscript })
    });
    return res.json();
  },

  async getInterviewSession(sessionId: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/interview/session/${sessionId}`);
    return res.json();
  },

  // 13. Source-Grounded Research Engine
  async queryResearch(q: string): Promise<any> {
    const res = await fetch(`${BASE_URL}/research/query?q=${encodeURIComponent(q)}`);
    return res.json();
  },

  // =========================================================================
  // REAL AI CAREER INTELLIGENCE AGENT (Gemini + Tavily + DB Multi-turn)
  // =========================================================================

  async getAgentStatus(): Promise<{
    geminiConfigured: boolean;
    geminiModel: string;
    tavilyConfigured: boolean;
    cachedSearchesCount: number;
    budgetStatus: string;
  }> {
    const res = await fetch(`${BASE_URL}/agent/status`);
    return res.json();
  },

  async getAgentSessions(): Promise<AgentSession[]> {
    const res = await fetch(`${BASE_URL}/agent/sessions`);
    return res.json();
  },

  async getAgentSession(id: string): Promise<AgentSession> {
    const res = await fetch(`${BASE_URL}/agent/sessions/${id}`);
    return res.json();
  },

  async createAgentSession(payload?: { mode?: string; initialTitle?: string }): Promise<AgentSession> {
    const res = await fetch(`${BASE_URL}/agent/sessions/new`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {})
    });
    return res.json();
  },

  async deleteAgentSession(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${BASE_URL}/agent/sessions/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  async sendAgentChat(payload: {
    sessionId: string;
    userQuery: string;
    mode?: string;
  }): Promise<{ turn: AgentTurn; session: AgentSession }> {
    const res = await fetch(`${BASE_URL}/agent/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  },

  async executeAgentAction(action: AgentActionProposal): Promise<{
    success: boolean;
    message: string;
    updatedStudent?: StudentProfile;
  }> {
    const res = await fetch(`${BASE_URL}/agent/action/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action })
    });
    return res.json();
  },

  async getAgentReports(): Promise<ResearchReportItem[]> {
    const res = await fetch(`${BASE_URL}/agent/reports`);
    return res.json();
  },

  async saveAgentReport(report: Partial<ResearchReportItem>): Promise<ResearchReportItem> {
    const res = await fetch(`${BASE_URL}/agent/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(report)
    });
    return res.json();
  }
};
