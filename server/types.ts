export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  educationLevel: string; // e.g., "Undergraduate"
  degree: string; // e.g., "B.Tech Computer Science"
  branch: string;
  college: string;
  location: string;
  semester: number;
  graduationYear: number;
  cgpa?: number;
  hasBacklogs: boolean;
  learningHoursPerWeek: number;
  budgetConstraint: 'free' | 'low' | 'moderate' | 'unrestricted';
  preferredLanguage: string; // e.g. "English", "Hinglish", "Hindi"
  confidenceLevel: number; // 1-10
  targetCareerId: string;
  targetCompanyId?: string;
  careerMode: 'job' | 'higher_ed' | 'research' | 'entrepreneurship' | 'exploration';
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  skills: StudentSkill[];
  interests: string[];
  strongSubjects?: string[];
  weakSubjects?: string[];
  academicProjects?: { title: string; description: string; tech: string[] }[];
  researchExperience?: { topic: string; publicationOrLab?: string }[];
  higherEdPreferences?: {
    targetDegree: 'MS' | 'MTech' | 'MBA' | 'PhD';
    targetCountries: string[];
    targetIntake: string;
    budgetFunding: string;
    testStatus: { gre?: string; toefl?: string; gate?: string };
  };
  xp: number;
  level: number;
  streakDays: number;
  badges: StudentBadge[];
  isOnboarded?: boolean;
  onboardingSummary?: any;
  createdAt: string;
  updatedAt: string;
}

export interface StudentSkill {
  skillId: string;
  name: string;
  category: string;
  level: 'beginner' | 'basic' | 'intermediate' | 'advanced' | 'demonstrated';
  verified: boolean;
  verifiedAt?: string;
  verificationEvidence?: string;
  score: number; // 0 - 100
}

export interface StudentBadge {
  id: string;
  title: string;
  description: string;
  category: 'core' | 'code' | 'audit' | 'viva' | 'scam_hunter' | 'streak';
  unlockedAt: string;
  icon: string;
}

export interface CareerPath {
  id: string;
  title: string;
  category: 'software' | 'ai_data' | 'design_product' | 'core_engineering' | 'adjacent';
  tagline: string;
  description: string;
  dailyResponsibilities: string[];
  requiredSkills: { name: string; importance: 'critical' | 'high' | 'medium'; targetLevel: string }[];
  recommendedLanguages: string[];
  recommendedTools: string[];
  beginnerPrerequisites: string[];
  advancedSkills: string[];
  exampleProjects: string[];
  entryJobTitles: string[];
  approxSalaryRange: { fresherMin: string; fresherMax: string; currency: string };
  marketDemandRating: number; // 1-10
  marketRealityCheck: string;
  adjacentCareers: string[];
  prosAndCons?: { pros: string[]; cons: string[] };
}

export interface CompanyProfile {
  id: string;
  name: string;
  tier: 'faang_bigtech' | 'high_growth_startup' | 'service_enterprise';
  headquarters: string;
  overview: string;
  roles: CompanyRole[];
  interviewProcess: { stageNumber: number; title: string; format: string; tips: string }[];
  cultureAndValues: string[];
  sourceUrl: string;
  verifiedAt: string;
}

export interface CompanyRole {
  id: string;
  title: string;
  type: 'internship' | 'fresher';
  eligibility: {
    minCgpa?: number;
    allowedBranches: string[];
    backlogsAllowed: boolean;
    graduationYears: number[];
  };
  requiredSkills: string[];
  codingExpectations: string;
  systemDesignExpectations: string;
  behavioralFocus: string;
  salaryOrStipend: string;
  sourceUrl: string;
}

export interface UniversityProgram {
  id: string;
  universityName: string;
  country: 'United States' | 'Germany' | 'United Kingdom' | 'Canada' | 'India';
  degree: 'MS' | 'MTech' | 'PhD' | 'Research Fellowship';
  specialization: string;
  minGpa: number;
  greRequired: boolean;
  languageTestRequirements: string;
  tuitionAnnual: string;
  livingCostAnnual: string;
  fundingAndAssistantships: string;
  applicationDeadline: string;
  researchLabs: string[];
  sourceUrl: string;
  sourceDate: string;
}

export interface AssessmentQuestion {
  id: string;
  skillId: string;
  skillName: string;
  difficulty: 'beginner' | 'basic' | 'intermediate' | 'advanced';
  format: 'mcq' | 'code_snippet' | 'debugging' | 'explanation';
  question: string;
  codeContext?: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  rubricHint: string;
  prerequisiteConcept?: string;
}

export interface SkillGapItem {
  skill: string;
  currentLevel: string;
  targetLevel: string;
  gapPriority: 'critical' | 'high' | 'medium' | 'optional';
  gapScore: number; // 0 - 100
  reasoning: string;
  recommendedTask: string;
  estimatedHours: number;
  freeResources: { title: string; url: string; platform: string }[];
}

export interface RoadmapTask {
  id: string;
  phaseId: string;
  phaseTitle: string;
  title: string;
  objective: string;
  explanation: string;
  estimatedHours: number;
  difficulty: 'easy' | 'medium' | 'hard';
  practicalActivity: string;
  completionCriteria: string;
  status: 'pending' | 'in_progress' | 'completed';
  completedAt?: string;
  xpReward: number;
  resources?: { title: string; url: string }[];
}

export interface MissionNode {
  id: string;
  orderIndex: number;
  title: string;
  description: string;
  missionType: 'concept' | 'coding' | 'debugging' | 'research' | 'project' | 'interview' | 'viva';
  difficulty: 'easy' | 'medium' | 'hard';
  status: 'locked' | 'unlocked' | 'in_progress' | 'completed';
  prerequisites: string[];
  xpReward: number;
  lessonBrief: string;
  challengePrompt: string;
  completionCriteria: string;
  practicalActivity: string;
}

export interface DailyScheduleBlock {
  id: string;
  timeMin: number;
  category: 'learn' | 'practice' | 'project' | 'review';
  title: string;
  description: string;
  resourceLink?: string;
  completed: boolean;
}

export interface DailySchedule {
  date: string;
  targetMinutes: number;
  blocks: DailyScheduleBlock[];
}

export interface WeeklyPlan {
  weekNumber: number;
  mainObjective: string;
  focusSkills: string[];
  deliverables: string[];
  estimatedHours: number;
  completed: boolean;
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  url: string;
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  isFree: boolean;
  relevanceReason: string;
  supportsSkill: string;
}

export interface CareerDecisionReport {
  studentId: string;
  profileSummary: string;
  strengths: string[];
  weaknesses: string[];
  interestsAlignment: string;
  primaryPath: {
    careerId: string;
    title: string;
    alignmentScore: number;
    reasoning: string;
    estimatedWeeks: number;
  };
  alternativePaths: {
    careerId: string;
    title: string;
    alignmentScore: number;
    reasoning: string;
  }[];
  academicConsiderations: string;
  financialConsiderations: string;
  timeCommitmentFeasibility: string;
  immediateNextSteps: string[];
  generatedAt: string;
}

export interface InterviewTurn {
  turnIndex: number;
  question: string;
  category: 'dsa' | 'system_design' | 'behavioral_star' | 'core_cs' | 'research_sop';
  studentAnswer?: string;
  evaluation?: {
    score: number;
    strengths: string[];
    missingConcepts: string[];
    starBreakdown?: { situation: string; task: string; action: string; result: string };
    suggestedRewrite: string;
  };
  followUpQuestion?: string;
}

export interface InterviewSession {
  sessionId: string;
  targetRole: string;
  targetCompany?: string;
  status: 'in_progress' | 'completed';
  currentTurnIndex: number;
  turns: InterviewTurn[];
  finalSummary?: {
    overallScore: number;
    performanceLevel: 'Needs Improvement' | 'Competent' | 'Interview Ready';
    keyRecommendations: string[];
  };
}

export interface ProjectWorkspace {
  id: string;
  studentId: string;
  title: string;
  tagline: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'capstone';
  problemStatement: string;
  targetUsers: string;
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  suggestedArchitecture: string;
  techStack: string[];
  milestones: { id: string; title: string; completed: boolean }[];
  githubRepo?: string;
  liveUrl?: string;
  status: 'in_planning' | 'building' | 'viva_ready' | 'verified';
  vivaEvaluation?: VivaRecord;
  createdAt: string;
}

export interface VivaRecord {
  score: number; // 0 - 100
  feedback: string;
  verifiedBadge: boolean;
  defenceQuestions: { question: string; studentAnswer: string; evaluation: string; score: number }[];
  evaluatedAt: string;
}

export interface CodingProblem {
  id: string;
  title: string;
  category: 'arrays' | 'strings' | 'linked_lists' | 'trees' | 'graphs' | 'dp' | 'sql' | 'concurrency';
  difficulty: 'easy' | 'medium' | 'hard';
  prompt: string;
  starterCode: { [language: string]: string };
  testCases: { input: string; expectedOutput: string; isHidden?: boolean }[];
  hint: string;
  complexityTarget: { time: string; space: string };
  explanation: string;
  xpReward?: number;
}

export interface DebuggingChallenge {
  id: string;
  title: string;
  bugType: 'hallucination' | 'concurrency_race' | 'sql_injection' | 'memory_leak' | 'logic_error';
  scenario: string;
  flawedCode: string;
  language: string;
  explanation: string;
  remedyCode: string;
  xpReward: number;
}

export interface OpportunityItem {
  id: string;
  title: string;
  company: string;
  type: 'internship' | 'fresher_job' | 'hackathon' | 'open_source' | 'fellowship';
  location: string;
  workMode: 'remote' | 'hybrid' | 'on_site';
  stipendOrSalary: string;
  skillsRequired: string[];
  deadline: string;
  verificationStatus: 'verified' | 'source_confirmed' | 'community_reported';
  sourceUrl: string;
  matchScore: number;
  matchReason: string;
}

export interface ApplicationTrackerItem {
  id: string;
  opportunityId: string;
  title: string;
  company: string;
  applicationType: 'job' | 'internship' | 'scholarship' | 'university' | 'hackathon' | 'open_source';
  appliedDate: string;
  deadline?: string;
  status: 'interested' | 'researching' | 'preparing' | 'ready_to_apply' | 'applied' | 'assessment' | 'interview' | 'offer' | 'rejected' | 'withdrawn';
  notes: string;
  interviewDate?: string;
  followUpDate?: string;
  resumeVersionUsed?: string;
}

export interface ScamAuditResult {
  riskScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  redFlags: string[];
  safePoints: string[];
  questionsToAsk: string[];
  recommendedAction: string;
  analysedAt: string;
}

export interface ResumeData {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  headline: string;
  summary: string;
  skills: string[];
  education: { degree: string; college: string; year: string; gpa?: string }[];
  projects: { title: string; tech: string; bullets: string[]; link?: string }[];
  experience: { role: string; company: string; duration: string; bullets: string[] }[];
  certifications?: string[];
  achievements?: string[];
  publications?: string[];
  atsScore?: number;
  atsFeedback?: {
    missingKeywords: string[];
    formattingIssues: string[];
    strengths: string[];
    sectionDiagnostics?: {
      section: string;
      originalContent: string;
      identifiedProblem: string;
      whyProblematic: string;
      suggestedImprovement: string;
      exampleRewrite: string;
    }[];
  };
}

export type OnboardingDimension = 'education' | 'interests' | 'skills' | 'experience' | 'goals' | 'aspirations';

export interface OnboardingTurn {
  id: string;
  sender: 'astra' | 'student';
  text: string;
  timestamp: string;
  dimension?: OnboardingDimension;
  questionIndex?: number;
  options?: string[];
  selectedOption?: string;
  isSkipped?: boolean;
}

export interface CandidateBuffer {
  // Dimension A: Personal & Educational
  degree?: string;
  branch?: string;
  yearOrSemester?: string;
  favoriteSubjects?: string[];
  educationLevel?: string;
  // Dimension B: Interests & Preferences
  coreInterests?: string[];
  enjoyedActivities?: string[];
  // Dimension C: Existing Skills
  knownLanguages?: string[];
  toolsAndTech?: string[];
  nonTechnicalStrengths?: string[];
  // Dimension D: Practical Experience
  projectsSummary?: string;
  hackathonsOrInternships?: string;
  portfolioOrGithub?: string;
  // Dimension E: Career Goals
  careerTarget?: string;
  targetCompanyTypes?: string[];
  dreamCompanies?: string[];
  // Dimension F: Future Aspirations
  twoToThreeYearVision?: string;
  biggestCareerConcern?: string;
  weeklyCommitmentHours?: number;
}

export interface CareerRecommendationReport {
  studentSummary: {
    educationStage: string;
    branchAndFocus: string;
    identifiedStrengths: string[];
    coreInterests: string[];
    weeklyDedication: number;
    primaryConcernResolved: string;
  };
  identifiedInterests: string[];
  existingSkills: { technical: string[]; nonTechnical: string[] };
  strengthsAndWeaknesses: { strengths: string[]; weaknesses: string[] };
  recommendedCareers: {
    careerId: string;
    title: string;
    matchScore: number;
    suitabilityRationale: string;
    startingSalary: string;
    criticalGapsToBridge: string[];
    difficultyLevel: string;
    requiredSkills: { name: string; importance: string }[];
    relevantIndustries: string[];
    placementTimeline: string;
  }[];
  skillGapsAnalysis: { skill: string; impact: string; remedy: string }[];
  targetCompaniesAndTiers: { tier: string; companies: string[]; interviewFocus: string }[];
  internshipAndOpportunities: { title: string; type: string; stipendOrSalary: string; requirement: string }[];
  higherEducationOptions: { path: string; suitability: string; recommendedGateOrGre: string }[];
  personalizedRoadmap: {
    phase: string;
    title: string;
    durationWeeks: number;
    milestones: string[];
    syllabusDetails?: string[];
  }[];
  actionPlan: {
    weeklySchedule: string[];
    dailyFocusPlan?: string[];
    firstImmediateAction: string;
  };
  recommendedProjects: {
    title: string;
    techStack: string[];
    architecturalScope: string;
    vivaDefenseKeyQuestion: string;
  }[];
  careerReadinessScore: {
    score: number;
    rating: string;
    summary: string;
  };
}

export interface OnboardingSession {
  sessionId: string;
  studentId?: string;
  currentDimension: OnboardingDimension | 'completed';
  questionIndex: number;
  totalQuestions: number;
  turns: OnboardingTurn[];
  candidateBuffer: CandidateBuffer;
  isComplete: boolean;
  synthesizedReport?: CareerRecommendationReport;
  createdAt: string;
  updatedAt: string;
}

// =========================================================================
// AI Career Intelligence Agent & Tavily Research Types
// =========================================================================

export interface AgentCitation {
  title: string;
  url: string;
  content: string;
  score?: number;
  publishedDate?: string;
  retrievalDate: string;
  sourceReliability: 'official' | 'high' | 'verified';
}

export interface AgentActionProposal {
  id: string;
  actionType:
    | 'add_roadmap_tasks'
    | 'create_weekly_plan'
    | 'add_project'
    | 'save_opportunity'
    | 'save_research_report'
    | 'update_target_career';
  title: string;
  description: string;
  payload: any;
  status: 'proposed' | 'executed' | 'dismissed';
  executedAt?: string;
}

export interface AgentResearchStage {
  stage: string;
  timestamp: string;
  status: 'pending' | 'active' | 'done';
}

export interface AgentTurn {
  id: string;
  sender: 'student' | 'agent';
  text: string;
  timestamp: string;
  mode?: string;
  researchStages?: AgentResearchStage[];
  citations?: AgentCitation[];
  actionProposals?: AgentActionProposal[];
  suggestedFollowUps?: string[];
}

export interface AgentSession {
  id: string;
  studentId: string;
  title: string;
  mode: string;
  turns: AgentTurn[];
  createdAt: string;
  updatedAt: string;
}

export interface ResearchReportItem {
  id: string;
  studentId: string;
  title: string;
  topic: string;
  content: string;
  citations: AgentCitation[];
  createdAt: string;
}
