import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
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
  CompanyProfile,
  UniversityProgram,
  MissionNode,
  LearningResource,
  DailySchedule,
  WeeklyPlan,
  InterviewSession,
  InterviewTurn,
  OnboardingSession,
  AgentSession,
  ResearchReportItem
} from './types';
import {
  DEFAULT_STUDENT,
  TEST_PERSONAS,
  CAREER_PATHS,
  COMPANY_PROFILES,
  UNIVERSITY_PROGRAMS,
  MISSION_MAP_NODES,
  LEARNING_RESOURCES,
  ASSESSMENT_QUESTIONS,
  CODING_LAB_PROBLEMS,
  DEBUGGING_CHALLENGES,
  OPPORTUNITY_LISTINGS
} from './data/seedData';

interface DatabaseSchema {
  student: StudentProfile;
  careerPaths: CareerPath[];
  companies: CompanyProfile[];
  universities: UniversityProgram[];
  missions: MissionNode[];
  learningResources: LearningResource[];
  assessmentQuestions: AssessmentQuestion[];
  codingProblems: CodingProblem[];
  debuggingChallenges: DebuggingChallenge[];
  opportunities: OpportunityItem[];
  applications: ApplicationTrackerItem[];
  projects: ProjectWorkspace[];
  roadmapTasks: RoadmapTask[];
  resumes: ResumeData[];
  scamAudits: ScamAuditResult[];
  interviewSessions: InterviewSession[];
  onboardingSessions?: OnboardingSession[];
  agentSessions?: AgentSession[];
  researchReports?: ResearchReportItem[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'data', 'database.json');

class Database {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.load();
  }

  private load(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_PATH)) {
        const raw = fs.readFileSync(DB_PATH, 'utf-8');
        const parsed = JSON.parse(raw);
        // Ensure all collections and current career paths exist
        parsed.careerPaths = CAREER_PATHS;
        parsed.companies = COMPANY_PROFILES;
        parsed.universities = UNIVERSITY_PROGRAMS;
        parsed.missions = parsed.missions || MISSION_MAP_NODES;
        parsed.learningResources = LEARNING_RESOURCES;
        parsed.interviewSessions = parsed.interviewSessions || [];
        parsed.onboardingSessions = parsed.onboardingSessions || [];
        parsed.agentSessions = parsed.agentSessions || [];
        parsed.researchReports = parsed.researchReports || [];
        return parsed;
      }
    } catch (err) {
      console.warn('Could not read existing database. Initializing default seed data.', err);
    }
    return this.initSeed();
  }

  private initSeed(): DatabaseSchema {
    const initialTasks: RoadmapTask[] = [
      {
        id: 'tsk_01',
        phaseId: 'phase_1',
        phaseTitle: 'Phase 1: Deep CS Fundamentals & Concurrency',
        title: 'Master Operating System Process Synchronization & Deadlocks',
        objective: 'Understand Coffman conditions, mutexes, semaphores, and race conditions with code execution.',
        explanation: 'Academic syllabi teach banker algorithms on paper, but production backend systems face concurrent connection pools and thread contention.',
        estimatedHours: 4,
        difficulty: 'medium',
        practicalActivity: 'Solve the Bank Balance Race Condition challenge in the Debugging Arena.',
        completionCriteria: 'Pass unit tests with zero race conditions under concurrent requests.',
        status: 'completed',
        completedAt: '2026-11-24',
        xpReward: 150
      },
      {
        id: 'tsk_02',
        phaseId: 'phase_1',
        phaseTitle: 'Phase 1: Deep CS Fundamentals & Concurrency',
        title: 'Relational Database Indexing & B-Tree Query Optimization',
        objective: 'Analyze EXPLAIN ANALYZE execution plans, composite indexes, and index selectivity.',
        explanation: 'Avoid table scans on million-row tables by creating composite indexes matching exact query WHERE and ORDER BY clauses.',
        estimatedHours: 6,
        difficulty: 'medium',
        practicalActivity: 'Run the Interactive Database B-Tree Simulator and inspect seek vs scan operations.',
        completionCriteria: 'Achieve sub-5ms lookup on simulated 100,000-row indexed B-Tree.',
        status: 'in_progress',
        xpReward: 200
      },
      {
        id: 'tsk_03',
        phaseId: 'phase_2',
        phaseTitle: 'Phase 2: Scalable API & Microservice Architecture',
        title: 'Implement Idempotent REST API Endpoints with PostgreSQL Locks',
        objective: 'Prevent duplicate charges in network retry storms using unique idempotency keys.',
        explanation: 'Mobile networks drop packets frequently; clients retry POST requests. Idempotency guarantees safe retries.',
        estimatedHours: 8,
        difficulty: 'hard',
        practicalActivity: 'Build proof-of-work project: Distributed Idempotent Payment Webhook Consumer.',
        completionCriteria: 'Successfully pass architecture defense viva with score >= 75%.',
        status: 'pending',
        xpReward: 350
      },
      {
        id: 'tsk_04',
        phaseId: 'phase_2',
        phaseTitle: 'Phase 2: Scalable API & Microservice Architecture',
        title: 'Docker Multi-Stage Build & Container Security Hardening',
        objective: 'Package backend application in minimal non-root Alpine container under 80MB.',
        explanation: 'Bloated Docker images increase attack surfaces and cloud deployment latency.',
        estimatedHours: 4,
        difficulty: 'medium',
        practicalActivity: 'Write Dockerfile with multi-stage caching and test Trivy vulnerability scan.',
        completionCriteria: 'Zero critical CVEs in container vulnerability check.',
        status: 'pending',
        xpReward: 180
      }
    ];

    const initialProjects: ProjectWorkspace[] = [
      {
        id: 'proj_01',
        studentId: 'std_01',
        title: 'Distributed Rate Limiter & Token Bucket Gateway',
        tagline: 'High-throughput API reverse proxy with Redis token bucket algorithm and automated load tests',
        difficulty: 'intermediate',
        problemStatement: 'Modern microservices fail under traffic spikes or intentional DoS assaults. Design a proxy that enforces granular per-IP and per-API-key throttling with sub-2ms latency overhead.',
        targetUsers: 'High-traffic SaaS applications and public API developers.',
        functionalRequirements: [
          'Sliding window & token bucket rate limiting algorithms',
          'Redis atomic Lua scripts for zero-race concurrent credit deductions',
          'Standard HTTP 429 response headers: X-RateLimit-Limit, X-RateLimit-Remaining, Retry-After'
        ],
        nonFunctionalRequirements: [
          'Sub-2 millisecond latency overhead on verified requests',
          'Graceful degradation: Pass-through if Redis connection temporarily times out',
          'Zero-allocation memory pooling in hot request path'
        ],
        suggestedArchitecture: 'Reverse Proxy (Go / Node.js) + Redis Cluster + Prometheus Metrics Exporter + Docker Compose',
        techStack: ['Go', 'Redis', 'Docker', 'Prometheus', 'Grafana', 'Artillery'],
        milestones: [
          { id: 'm1', title: 'Milestone 1: In-memory sliding window algorithm with unit tests', completed: true },
          { id: 'm2', title: 'Milestone 2: Distributed Redis atomic Lua script execution', completed: true },
          { id: 'm3', title: 'Milestone 3: HTTP reverse proxy middleware with standard RFC rate limit headers', completed: true },
          { id: 'm4', title: 'Milestone 4: Stress benchmark test simulating 10,000 req/sec under siege', completed: false },
          { id: 'm5', title: 'Milestone 5: AI Architecture Defense Viva Voce', completed: false }
        ],
        githubRepo: 'https://github.com/aaravsharma-dev/token-bucket-gateway',
        liveUrl: 'https://gateway-demo.fly.dev',
        status: 'viva_ready',
        vivaEvaluation: {
          score: 88,
          feedback: 'Strong understanding of token bucket vs sliding log trade-offs. Defended Redis Lua script atomicity effectively.',
          verifiedBadge: true,
          defenceQuestions: [
            {
              question: 'Why did you use Redis Lua scripts instead of basic GET and SET commands?',
              studentAnswer: 'Because GET followed by SET introduces a race condition where multiple concurrent workers read the same stale token count. Lua scripts execute atomically inside Redis, preventing double-decrements.',
              evaluation: 'Excellent answer correctly highlighting atomicity guarantees and race condition elimination in concurrent systems.',
              score: 95
            },
            {
              question: 'What happens if your Redis instance fails or undergoes failover?',
              studentAnswer: 'We implemented a circuit breaker fallback that temporarily allows requests through while logging a critical alert, rather than shutting down the entire service.',
              evaluation: 'Good high-availability resilience pattern demonstrated.',
              score: 82
            }
          ],
          evaluatedAt: '2026-11-27T14:30:00Z'
        },
        createdAt: '2026-10-25T10:00:00Z'
      }
    ];

    const initialApplications: ApplicationTrackerItem[] = [
      {
        id: 'app_01',
        opportunityId: 'opp_01',
        title: 'Software Engineering Summer Intern (2027 Batch)',
        company: 'Google',
        applicationType: 'internship',
        appliedDate: '2026-11-15',
        deadline: '2027-01-15',
        status: 'assessment',
        notes: 'Online assessment completed on HackerEarth (2/2 problems solved). Waiting for technical round schedule.',
        interviewDate: '2026-12-05',
        followUpDate: '2026-12-01',
        resumeVersionUsed: 'Resume_SWE_Intern_v2'
      },
      {
        id: 'app_02',
        opportunityId: 'opp_02',
        title: 'Associate SDE (Campus & Off-Campus Hiring)',
        company: 'Amazon',
        applicationType: 'job',
        appliedDate: '2026-11-20',
        deadline: '2026-12-30',
        status: 'preparing',
        notes: 'Reviewing 16 Leadership Principles and solving LeetCode Medium binary tree problems.',
        followUpDate: '2026-12-10',
        resumeVersionUsed: 'Resume_Amazon_Tailored'
      }
    ];

    const initialResumes: ResumeData[] = [
      {
        id: 'res_01',
        studentId: 'persona_d',
        fullName: 'Sneha Kulkarni',
        email: 'sneha.cs@campus.edu',
        phone: '+91 98765 43210',
        headline: 'Aspiring Systems & Backend Software Engineer',
        summary: 'Final-year Computer Science student with proven competency in concurrent algorithms, distributed key-value storage, and high-performance Java/Go microservices.',
        skills: ['Java', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'Distributed Systems', 'Git'],
        education: [
          { degree: 'B.Tech Computer Science', college: 'Pune Institute of Computer Technology', year: '2022 - 2026', gpa: '8.8 / 10.0' }
        ],
        projects: [
          {
            title: 'Distributed Token Bucket Rate Limiter',
            tech: 'Go, Redis, Docker, Prometheus',
            bullets: [
              'Architected reverse proxy handling 25,000 req/sec with sub-2ms latency overhead using Redis atomic Lua scripts.',
              'Defended architectural trade-offs in AI viva voce with 88% verification score.'
            ],
            link: 'https://github.com/snehakulkarni-dev/token-bucket-gateway'
          }
        ],
        experience: [
          {
            role: 'Open Source Contributor',
            company: 'CNCF Community Project',
            duration: 'Oct 2026 - Present',
            bullets: [
              'Contributed bug fixes to OpenTelemetry Python exporter repo for handling socket timeouts gracefully.',
              'Participated in code reviews adhering to strict PEP 8 and typing standards.'
            ]
          }
        ],
        atsScore: 84,
        atsFeedback: {
          strengths: [
            'Includes quantifiable metrics (25,000+ requests, <2ms latency, 94% test coverage).',
            'Strong action verbs (Architected, Designed, Implemented, Contributed).',
            'Direct alignment with Backend Systems Engineer competencies.'
          ],
          missingKeywords: ['CI/CD', 'Kubernetes', 'gRPC'],
          formattingIssues: []
        }
      }
    ];

    const initialSchema: DatabaseSchema = {
      student: DEFAULT_STUDENT,
      careerPaths: CAREER_PATHS,
      companies: COMPANY_PROFILES,
      universities: UNIVERSITY_PROGRAMS,
      missions: MISSION_MAP_NODES,
      learningResources: LEARNING_RESOURCES,
      assessmentQuestions: ASSESSMENT_QUESTIONS,
      codingProblems: CODING_LAB_PROBLEMS,
      debuggingChallenges: DEBUGGING_CHALLENGES,
      opportunities: OPPORTUNITY_LISTINGS,
      applications: initialApplications,
      projects: initialProjects,
      roadmapTasks: initialTasks,
      resumes: initialResumes,
      scamAudits: [],
      interviewSessions: [],
      onboardingSessions: [],
      agentSessions: [],
      researchReports: []
    };

    this.save(initialSchema);
    return initialSchema;
  }

  private save(data: DatabaseSchema): void {
    try {
      const dir = path.dirname(DB_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to save database to disk:', err);
    }
  }

  // Student Profiling & Personas (Section 1 & 17)
  public getStudent(): StudentProfile {
    return this.data.student;
  }

  public getPersonas(): { id: string; name: string; branch: string; role: string; year: number; college: string; mode: string }[] {
    return Object.values(TEST_PERSONAS).map(p => ({
      id: p.id,
      name: p.name,
      branch: p.branch,
      role: p.targetCareerId.replace(/_/g, ' '),
      year: p.graduationYear,
      college: p.college,
      mode: p.careerMode
    }));
  }

  public switchPersona(personaId: string): StudentProfile {
    const selected = TEST_PERSONAS[personaId] || TEST_PERSONAS.persona_d;
    this.data.student = JSON.parse(JSON.stringify(selected));
    this.save(this.data);
    return this.data.student;
  }

  public updateStudent(updates: Partial<StudentProfile>): StudentProfile {
    this.data.student = {
      ...this.data.student,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.save(this.data);
    return this.data.student;
  }

  public addStudentSkill(skill: { name: string; category: string; level: StudentProfile['skills'][0]['level']; score: number }): StudentProfile {
    const existingIndex = this.data.student.skills.findIndex(s => s.name.toLowerCase() === skill.name.toLowerCase());
    const newSkill = {
      skillId: `sk_${Date.now()}`,
      name: skill.name,
      category: skill.category,
      level: skill.level,
      verified: skill.score >= 60,
      score: skill.score,
      verifiedAt: skill.score >= 60 ? new Date().toISOString() : undefined
    };

    if (existingIndex >= 0) {
      this.data.student.skills[existingIndex] = {
        ...this.data.student.skills[existingIndex],
        ...newSkill,
        skillId: this.data.student.skills[existingIndex].skillId
      };
    } else {
      this.data.student.skills.push(newSkill);
    }

    this.data.student.xp += 50;
    this.data.student.updatedAt = new Date().toISOString();
    this.save(this.data);
    return this.data.student;
  }

  // Career Paths & Intelligence (Section 1.2)
  public getCareerPaths(): CareerPath[] {
    return this.data.careerPaths;
  }

  public getCareerPathById(id: string): CareerPath | undefined {
    return this.data.careerPaths.find(c => c.id === id);
  }

  // Company Intelligence (Section 2)
  public getCompanies(): CompanyProfile[] {
    return this.data.companies;
  }

  public getCompanyById(id: string): CompanyProfile | undefined {
    return this.data.companies.find(c => c.id === id);
  }

  // Higher Education & Research (Section 3)
  public getUniversities(): UniversityProgram[] {
    return this.data.universities;
  }

  public getUniversityById(id: string): UniversityProgram | undefined {
    return this.data.universities.find(u => u.id === id);
  }

  // Missions Map (Section 6)
  public getMissions(): MissionNode[] {
    return this.data.missions;
  }

  public completeMission(id: string): { mission: MissionNode; student: StudentProfile } | null {
    const m = this.data.missions.find(item => item.id === id);
    if (!m) return null;
    m.status = 'completed';
    this.data.student.xp += m.xpReward;
    this.data.student.level = Math.floor(this.data.student.xp / 500) + 1;

    // Unlock next mission in order
    const nextMission = this.data.missions.find(item => item.orderIndex === m.orderIndex + 1);
    if (nextMission && nextMission.status === 'locked') {
      nextMission.status = 'unlocked';
    }

    this.save(this.data);
    return { mission: m, student: this.data.student };
  }

  // Learning Resources (Section 9)
  public getLearningResources(filter?: string): LearningResource[] {
    if (!filter) return this.data.learningResources;
    const lower = filter.toLowerCase();
    return this.data.learningResources.filter(r =>
      r.title.toLowerCase().includes(lower) ||
      r.topic.toLowerCase().includes(lower) ||
      r.supportsSkill.toLowerCase().includes(lower)
    );
  }

  // Assessments (Section 4)
  public getAssessmentQuestions(skillId?: string, difficulty?: string): AssessmentQuestion[] {
    let list = this.data.assessmentQuestions;
    if (skillId) {
      list = list.filter(q => q.skillId === skillId);
    }
    if (difficulty) {
      list = list.filter(q => q.difficulty === difficulty);
    }
    return list;
  }

  // Coding & Debugging (Section 8)
  public getCodingProblems(): CodingProblem[] {
    return this.data.codingProblems;
  }

  public getCodingProblemById(id: string): CodingProblem | undefined {
    return this.data.codingProblems.find(p => p.id === id);
  }

  public getDebuggingChallenges(): DebuggingChallenge[] {
    return this.data.debuggingChallenges;
  }

  // Opportunities & Tracker (Section 10)
  public getOpportunities(): OpportunityItem[] {
    return this.data.opportunities;
  }

  public getApplications(): ApplicationTrackerItem[] {
    return this.data.applications;
  }

  public addApplication(app: Omit<ApplicationTrackerItem, 'id'>): ApplicationTrackerItem {
    const newApp: ApplicationTrackerItem = {
      ...app,
      id: `app_${Date.now()}`
    };
    this.data.applications.push(newApp);
    this.data.student.xp += 25;
    this.save(this.data);
    return newApp;
  }

  public updateApplicationStatus(id: string, status: ApplicationTrackerItem['status'], notes?: string): ApplicationTrackerItem | null {
    const app = this.data.applications.find(a => a.id === id);
    if (!app) return null;
    app.status = status;
    if (notes) app.notes = notes;
    this.save(this.data);
    return app;
  }

  // Projects (Section 8)
  public getProjects(): ProjectWorkspace[] {
    return this.data.projects;
  }

  public createProject(project: Omit<ProjectWorkspace, 'id' | 'createdAt'>): ProjectWorkspace {
    const newProj: ProjectWorkspace = {
      ...project,
      id: `proj_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    this.data.projects.push(newProj);
    this.data.student.xp += 100;
    this.save(this.data);
    return newProj;
  }

  public updateProject(id: string, updates: Partial<ProjectWorkspace>): ProjectWorkspace | null {
    const projIndex = this.data.projects.findIndex(p => p.id === id);
    if (projIndex === -1) return null;
    this.data.projects[projIndex] = {
      ...this.data.projects[projIndex],
      ...updates
    };
    this.save(this.data);
    return this.data.projects[projIndex];
  }

  // Roadmaps (Section 5)
  public getRoadmapTasks(): RoadmapTask[] {
    return this.data.roadmapTasks;
  }

  public updateRoadmapTaskStatus(id: string, status: RoadmapTask['status']): RoadmapTask | null {
    const task = this.data.roadmapTasks.find(t => t.id === id);
    if (!task) return null;
    task.status = status;
    if (status === 'completed') {
      task.completedAt = new Date().toISOString();
      this.data.student.xp += task.xpReward;
      this.data.student.level = Math.floor(this.data.student.xp / 500) + 1;
    }
    this.save(this.data);
    return task;
  }

  public setRoadmapTasks(tasks: RoadmapTask[]): RoadmapTask[] {
    this.data.roadmapTasks = tasks;
    this.save(this.data);
    return this.data.roadmapTasks;
  }

  // Resumes (Section 7)
  public getResume(studentId: string): ResumeData | undefined {
    return this.data.resumes.find(r => r.studentId === studentId) || this.data.resumes[0];
  }

  public saveResume(resume: ResumeData): ResumeData {
    const index = this.data.resumes.findIndex(r => r.id === resume.id);
    if (index >= 0) {
      this.data.resumes[index] = resume;
    } else {
      this.data.resumes.push(resume);
    }
    this.save(this.data);
    return resume;
  }

  // Scam Audits (Section 10)
  public addScamAudit(audit: ScamAuditResult): ScamAuditResult {
    this.data.scamAudits.unshift(audit);
    this.data.student.xp += 50;
    this.save(this.data);
    return audit;
  }

  public getScamAudits(): ScamAuditResult[] {
    return this.data.scamAudits;
  }

  // Turn-by-Turn Conversational Interview Session (Section 11)
  public getInterviewSession(sessionId: string): InterviewSession | undefined {
    return this.data.interviewSessions.find(s => s.sessionId === sessionId);
  }

  public saveInterviewSession(session: InterviewSession): InterviewSession {
    const index = this.data.interviewSessions.findIndex(s => s.sessionId === session.sessionId);
    if (index >= 0) {
      this.data.interviewSessions[index] = session;
    } else {
      this.data.interviewSessions.push(session);
    }
    this.save(this.data);
    return session;
  }

  // Conversational Career Guide Onboarding Engine
  public getOnboardingSession(sessionId: string): OnboardingSession | undefined {
    return (this.data.onboardingSessions || []).find(s => s.sessionId === sessionId);
  }

  public saveOnboardingSession(session: OnboardingSession): OnboardingSession {
    if (!this.data.onboardingSessions) {
      this.data.onboardingSessions = [];
    }
    const index = this.data.onboardingSessions.findIndex(s => s.sessionId === session.sessionId);
    if (index >= 0) {
      this.data.onboardingSessions[index] = session;
    } else {
      this.data.onboardingSessions.push(session);
    }
    this.save(this.data);
    return session;
  }

  // AI Career Intelligence Agent Sessions & Persistence
  public getAgentSessions(studentId?: string): AgentSession[] {
    const list = this.data.agentSessions || [];
    if (studentId) {
      return list.filter(s => s.studentId === studentId);
    }
    return list;
  }

  public getAgentSession(id: string): AgentSession | undefined {
    return (this.data.agentSessions || []).find(s => s.id === id);
  }

  public saveAgentSession(session: AgentSession): AgentSession {
    if (!this.data.agentSessions) {
      this.data.agentSessions = [];
    }
    const idx = this.data.agentSessions.findIndex(s => s.id === session.id);
    if (idx >= 0) {
      this.data.agentSessions[idx] = session;
    } else {
      this.data.agentSessions.unshift(session);
    }
    this.save(this.data);
    return session;
  }

  public deleteAgentSession(id: string): boolean {
    if (!this.data.agentSessions) return false;
    const initialLen = this.data.agentSessions.length;
    this.data.agentSessions = this.data.agentSessions.filter(s => s.id !== id);
    if (this.data.agentSessions.length !== initialLen) {
      this.save(this.data);
      return true;
    }
    return false;
  }

  // Research Reports
  public getResearchReports(studentId?: string): ResearchReportItem[] {
    const list = this.data.researchReports || [];
    if (studentId) {
      return list.filter(r => r.studentId === studentId);
    }
    return list;
  }

  public saveResearchReport(report: ResearchReportItem): ResearchReportItem {
    if (!this.data.researchReports) {
      this.data.researchReports = [];
    }
    const idx = this.data.researchReports.findIndex(r => r.id === report.id);
    if (idx >= 0) {
      this.data.researchReports[idx] = report;
    } else {
      this.data.researchReports.unshift(report);
    }
    this.save(this.data);
    return report;
  }

  // Action Helpers: Roadmap, Projects, Applications
  public addRoadmapTasks(newTasks: RoadmapTask[]): RoadmapTask[] {
    if (!this.data.roadmapTasks) this.data.roadmapTasks = [];
    this.data.roadmapTasks.push(...newTasks);
    this.save(this.data);
    return this.data.roadmapTasks;
  }

  public addProject(project: ProjectWorkspace): ProjectWorkspace {
    if (!this.data.projects) this.data.projects = [];
    const idx = this.data.projects.findIndex(p => p.id === project.id);
    if (idx >= 0) {
      this.data.projects[idx] = project;
    } else {
      this.data.projects.unshift(project);
    }
    this.save(this.data);
    return project;
  }

  public addApplication(application: ApplicationTrackerItem): ApplicationTrackerItem {
    if (!this.data.applications) this.data.applications = [];
    const idx = this.data.applications.findIndex(a => a.id === application.id);
    if (idx >= 0) {
      this.data.applications[idx] = application;
    } else {
      this.data.applications.unshift(application);
    }
    this.save(this.data);
    return application;
  }
}

export const db = new Database();
