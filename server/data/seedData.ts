import {
  CareerPath,
  AssessmentQuestion,
  CodingProblem,
  DebuggingChallenge,
  OpportunityItem,
  StudentProfile,
  CompanyProfile,
  UniversityProgram,
  MissionNode,
  LearningResource
} from '../types';

export const TEST_PERSONAS: Record<string, StudentProfile> = {
  // Persona A: 1st-year mechanical engineering student (Section 17)
  persona_a: {
    id: 'persona_a',
    name: 'Aarav Patel',
    email: 'aarav.mech@campus.edu',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech Mechanical Engineering',
    branch: 'Mechanical Engineering',
    college: 'Sardar Patel Institute of Technology (Tier-2)',
    location: 'Mumbai, India',
    semester: 2,
    graduationYear: 2029,
    cgpa: 7.9,
    hasBacklogs: false,
    learningHoursPerWeek: 6,
    budgetConstraint: 'free',
    preferredLanguage: 'English',
    confidenceLevel: 4,
    targetCareerId: 'robotics_engineer',
    careerMode: 'exploration',
    githubUrl: 'https://github.com/aaravpatel-robotics',
    linkedinUrl: '',
    portfolioUrl: '',
    xp: 450,
    level: 1,
    streakDays: 2,
    skills: [
      { skillId: 'sk_py_beg', name: 'Python Basics', category: 'Programming', level: 'beginner', verified: true, score: 42, verifiedAt: '2026-11-10' },
      { skillId: 'sk_cad', name: 'SolidWorks CAD Modeling', category: 'Mechanical Design', level: 'intermediate', verified: true, score: 70, verifiedAt: '2026-11-15' },
      { skillId: 'sk_math', name: 'Engineering Calculus & Kinematics', category: 'Core Engineering', level: 'basic', verified: true, score: 62, verifiedAt: '2026-11-20' },
      { skillId: 'sk_arduino', name: 'Arduino Microcontroller Prototyping', category: 'Hardware', level: 'beginner', verified: false, score: 35 }
    ],
    interests: ['Robotics', 'Mechatronics', 'Autonomous Vehicles', 'Hardware Prototyping'],
    strongSubjects: ['Engineering Mechanics', 'Differential Equations', 'Computer Aided Design'],
    weakSubjects: ['Data Structures', 'Object Oriented Programming'],
    academicProjects: [
      { title: 'Obstacle Avoiding Robot Buggy', description: 'Built dual-motor buggy using Arduino Uno and ultrasonic sensor HC-SR04.', tech: ['Arduino C++', 'Sensors', 'H-Bridge'] }
    ],
    badges: [
      { id: 'bd_first_step', title: 'Curious Explorer', description: 'Started initial robotics diagnostic track', category: 'core', unlockedAt: '2026-11-10', icon: 'Compass' }
    ],
    createdAt: '2026-11-01T09:00:00Z',
    updatedAt: '2026-11-28T10:00:00Z'
  },

  // Persona B: 3rd-year computer engineering student (Section 17)
  persona_b: {
    id: 'persona_b',
    name: 'Priya Sundaram',
    email: 'priya.comp@campus.edu',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech Computer Science & Engineering',
    branch: 'Computer Science',
    college: 'PSG College of Technology (Tier-2)',
    location: 'Coimbatore, India',
    semester: 5,
    graduationYear: 2027,
    cgpa: 8.4,
    hasBacklogs: false,
    learningHoursPerWeek: 15,
    budgetConstraint: 'low',
    preferredLanguage: 'English',
    confidenceLevel: 7,
    targetCareerId: 'ai_engineer',
    targetCompanyId: 'comp_google',
    careerMode: 'job',
    githubUrl: 'https://github.com/priyasundaram-ai',
    linkedinUrl: 'https://linkedin.com/in/priyasundaram',
    portfolioUrl: 'https://priyasundaram.dev',
    xp: 2850,
    level: 3,
    streakDays: 9,
    skills: [
      { skillId: 'sk_py_int', name: 'Python', category: 'Programming', level: 'intermediate', verified: true, score: 82, verifiedAt: '2026-11-12' },
      { skillId: 'sk_ml', name: 'Machine Learning & Scikit-Learn', category: 'AI & Data', level: 'intermediate', verified: true, score: 76, verifiedAt: '2026-11-18' },
      { skillId: 'sk_dsa_b', name: 'Data Structures & Algorithms', category: 'CS Fundamentals', level: 'intermediate', verified: true, score: 71, verifiedAt: '2026-11-22' },
      { skillId: 'sk_dl', name: 'PyTorch & Neural Networks', category: 'AI & Data', level: 'basic', verified: true, score: 58, verifiedAt: '2026-11-24' },
      { skillId: 'sk_sql_b', name: 'SQL & Data Wrangling', category: 'Data', level: 'intermediate', verified: true, score: 68, verifiedAt: '2026-11-20' },
      { skillId: 'sk_fastapi', name: 'FastAPI Microservices', category: 'Backend', level: 'basic', verified: false, score: 50 }
    ],
    interests: ['Deep Learning', 'Computer Vision', 'Product-based Startups', 'AI Applications'],
    strongSubjects: ['Probability & Statistics', 'Database Systems', 'Design & Analysis of Algorithms'],
    weakSubjects: ['Compiler Design', 'Computer Networks'],
    academicProjects: [
      { title: 'Chest X-Ray Pneumonia Classifier', description: 'Trained ResNet-50 transfer learning model achieving 92.4% validation accuracy with Grad-CAM visual heatmaps.', tech: ['PyTorch', 'FastAPI', 'TorchVision', 'Docker'] }
    ],
    badges: [
      { id: 'bd_terminal', title: 'Terminal Pioneer', description: 'Passed unit tests in V8 Sandbox', category: 'code', unlockedAt: '2026-11-15', icon: 'Terminal' },
      { id: 'bd_audit', title: 'First Bug Exorcist', description: 'Fixed AI model hallucination pipeline bug', category: 'audit', unlockedAt: '2026-11-22', icon: 'ShieldCheck' }
    ],
    createdAt: '2026-09-10T08:00:00Z',
    updatedAt: '2026-11-28T14:00:00Z'
  },

  // Persona C: 2nd-year electronics student (Section 17)
  persona_c: {
    id: 'persona_c',
    name: 'Rohan Deshmukh',
    email: 'rohan.ece@campus.edu',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech Electronics & Communication Engineering',
    branch: 'Electronics and Communication',
    college: 'Government College of Engineering (Tier-3)',
    location: 'Aurangabad, India',
    semester: 4,
    graduationYear: 2028,
    cgpa: 7.4,
    hasBacklogs: false,
    learningHoursPerWeek: 12,
    budgetConstraint: 'free',
    preferredLanguage: 'English',
    confidenceLevel: 5,
    targetCareerId: 'embedded_systems_engineer',
    targetCompanyId: 'comp_qualcomm',
    careerMode: 'job',
    githubUrl: 'https://github.com/rohandeshmukh-embedded',
    linkedinUrl: '',
    portfolioUrl: '',
    xp: 1250,
    level: 2,
    streakDays: 4,
    skills: [
      { skillId: 'sk_c', name: 'Embedded C', category: 'Programming', level: 'basic', verified: true, score: 64, verifiedAt: '2026-11-14' },
      { skillId: 'sk_circuits', name: 'Digital Electronics & Logic Gates', category: 'Hardware', level: 'intermediate', verified: true, score: 74, verifiedAt: '2026-11-18' },
      { skillId: 'sk_arm', name: 'ARM Cortex-M & STM32 Bare-Metal', category: 'Embedded', level: 'basic', verified: true, score: 55, verifiedAt: '2026-11-25' },
      { skillId: 'sk_verilog', name: 'Verilog HDL & FPGA Simulation', category: 'VLSI', level: 'beginner', verified: false, score: 32 }
    ],
    interests: ['Firmware Development', 'RTOS', 'Semiconductors', 'VLSI Design'],
    strongSubjects: ['Digital Signal Processing', 'Microprocessors & Microcontrollers', 'Analog Circuits'],
    weakSubjects: ['Data Structures & Algorithms', 'Operating System Theory'],
    academicProjects: [
      { title: 'FreeRTOS Multi-Sensor Weather Node', description: 'Implemented periodic I2C temperature and pressure telemetry on STM32 BluePill with low-power sleep modes.', tech: ['Embedded C', 'FreeRTOS', 'I2C', 'UART'] }
    ],
    badges: [
      { id: 'bd_firmware', title: 'Hardware Hacker', description: 'Executed bare-metal UART loopback test', category: 'core', unlockedAt: '2026-11-18', icon: 'Cpu' }
    ],
    createdAt: '2026-10-05T11:00:00Z',
    updatedAt: '2026-11-28T16:00:00Z'
  },

  // Persona D: Final-year computer science student (Section 17)
  persona_d: {
    id: 'persona_d',
    name: 'Sneha Kulkarni',
    email: 'sneha.cs@campus.edu',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech Computer Science',
    branch: 'Computer Science',
    college: 'Pune Institute of Computer Technology (Tier-2)',
    location: 'Pune, India',
    semester: 7,
    graduationYear: 2026,
    cgpa: 8.8,
    hasBacklogs: false,
    learningHoursPerWeek: 20,
    budgetConstraint: 'moderate',
    preferredLanguage: 'English',
    confidenceLevel: 8,
    targetCareerId: 'backend_developer',
    targetCompanyId: 'comp_amazon',
    careerMode: 'job',
    githubUrl: 'https://github.com/snehakulkarni-dev',
    linkedinUrl: 'https://linkedin.com/in/snehakulkarni',
    portfolioUrl: 'https://sneha.tech',
    xp: 4250,
    level: 4,
    streakDays: 14,
    skills: [
      { skillId: 'sk_java', name: 'Java & Spring Boot', category: 'Backend', level: 'advanced', verified: true, score: 88, verifiedAt: '2026-11-05' },
      { skillId: 'sk_dsa_adv', name: 'Data Structures & Algorithms', category: 'CS Fundamentals', level: 'advanced', verified: true, score: 84, verifiedAt: '2026-11-15' },
      { skillId: 'sk_sys_des', name: 'Distributed System Design', category: 'System Architecture', level: 'intermediate', verified: true, score: 72, verifiedAt: '2026-11-20' },
      { skillId: 'sk_db_adv', name: 'PostgreSQL Indexing & Transactions', category: 'Databases', level: 'intermediate', verified: true, score: 78, verifiedAt: '2026-11-22' },
      { skillId: 'sk_k8s', name: 'Docker & Kubernetes', category: 'DevOps', level: 'basic', verified: true, score: 60, verifiedAt: '2026-11-25' }
    ],
    interests: ['Distributed Systems', 'Fault Tolerance', 'High-Scale Backend', 'Product Engineering'],
    strongSubjects: ['Distributed Computing', 'Operating Systems', 'Object Oriented Analysis & Design'],
    weakSubjects: ['Frontend Web Development', 'Mobile App Development'],
    academicProjects: [
      { title: 'Distributed Rate Limiter with Redis & Sliding Window', description: 'Engineered cluster-wide token bucket rate limiter in Go supporting 25,000 req/sec with sub-2ms latency overhead.', tech: ['Go', 'Redis', 'Docker', 'Prometheus'] },
      { title: 'ACID Relational Transaction Simulator', description: 'Simulated multi-version concurrency control (MVCC) and snapshot isolation handling concurrent write skew.', tech: ['Java', 'JUnit', 'Concurrency'] }
    ],
    badges: [
      { id: 'bd_viva', title: 'Architecture Defender', description: 'Defended system tradeoffs in AI Viva Voce with 92/100', category: 'viva', unlockedAt: '2026-11-12', icon: 'Award' },
      { id: 'bd_terminal_master', title: 'Complexity Master', description: 'Passed strict O(1) space constraints in coding lab', category: 'code', unlockedAt: '2026-11-20', icon: 'Terminal' }
    ],
    createdAt: '2026-08-01T10:00:00Z',
    updatedAt: '2026-11-28T18:00:00Z'
  },

  // Persona E: Student targeting higher education (Section 17)
  persona_e: {
    id: 'persona_e',
    name: 'Vikram Sengupta',
    email: 'vikram.highered@campus.edu',
    educationLevel: 'Undergraduate',
    degree: 'B.Tech Information Technology',
    branch: 'Information Technology',
    college: 'Jadavpur University (Tier-1/2 State)',
    location: 'Kolkata, India',
    semester: 6,
    graduationYear: 2027,
    cgpa: 8.95,
    hasBacklogs: false,
    learningHoursPerWeek: 16,
    budgetConstraint: 'moderate',
    preferredLanguage: 'English',
    confidenceLevel: 8,
    targetCareerId: 'research_engineer',
    careerMode: 'higher_ed',
    githubUrl: 'https://github.com/vikramsengupta-research',
    linkedinUrl: 'https://linkedin.com/in/vikramsengupta',
    portfolioUrl: 'https://vikram-research.github.io',
    xp: 3450,
    level: 3,
    streakDays: 11,
    skills: [
      { skillId: 'sk_py_res', name: 'Python for Scientific Computing', category: 'Research', level: 'advanced', verified: true, score: 86, verifiedAt: '2026-11-08' },
      { skillId: 'sk_math_res', name: 'Linear Algebra & Optimization', category: 'Mathematics', level: 'advanced', verified: true, score: 90, verifiedAt: '2026-11-12' },
      { skillId: 'sk_nlp', name: 'Natural Language Processing & Transformers', category: 'AI & Data', level: 'intermediate', verified: true, score: 75, verifiedAt: '2026-11-21' },
      { skillId: 'sk_latex', name: 'LaTeX & Scientific Documentation', category: 'Publication', level: 'intermediate', verified: true, score: 82, verifiedAt: '2026-11-10' }
    ],
    interests: ['Machine Learning Theory', 'NLP', 'Graduate Studies in Germany/USA', 'Academic Research'],
    strongSubjects: ['Formal Language Theory', 'Probability & Random Processes', 'Machine Learning'],
    weakSubjects: ['Frontend Frameworks', 'Android App Development'],
    academicProjects: [
      { title: 'Low-Resource Indic Language Morphological Tagging', description: 'Empirical analysis of subword tokenization strategies across Hindi and Bengali corpora submitted to student track at ACL.', tech: ['PyTorch', 'HuggingFace', 'LaTeX', 'WandB'] }
    ],
    researchExperience: [
      { topic: 'Neural Machine Translation for Low-Resource Indic Dialects', publicationOrLab: 'NLP Lab, Jadavpur University (Under Review)' }
    ],
    higherEdPreferences: {
      targetDegree: 'MS',
      targetCountries: ['Germany', 'United States', 'Switzerland'],
      targetIntake: 'Fall 2027',
      budgetFunding: 'Need DAAD scholarship or Graduate Assistantship (Tuition waiver essential)',
      testStatus: { gre: 'Scheduled (Dec 2026)', toefl: '108 / 120 (Completed)', gate: 'Not Targeting' }
    },
    badges: [
      { id: 'bd_research', title: 'Paper Draftsman', description: 'Completed literature survey and methodology in LaTeX', category: 'core', unlockedAt: '2026-11-15', icon: 'FileText' }
    ],
    createdAt: '2026-07-20T09:00:00Z',
    updatedAt: '2026-11-28T17:00:00Z'
  }
};

export const DEFAULT_STUDENT: StudentProfile = TEST_PERSONAS.persona_d;

// Comprehensive Company Intelligence Database (Section 2)
export const COMPANY_PROFILES: CompanyProfile[] = [
  {
    id: 'comp_google',
    name: 'Google',
    tier: 'faang_bigtech',
    headquarters: 'Mountain View, California (Global offices: Bangalore, Hyderabad)',
    overview: 'Google recruits engineers through STEP Internships (1st/2nd yr) and Software Engineering Internships & New Grad roles. Focus is on clean algorithmic code, computational complexity, and scalable distributed concepts.',
    roles: [
      {
        id: 'role_goog_swe_intern',
        title: 'Software Engineering Intern (Summer 2027)',
        type: 'internship',
        eligibility: {
          minCgpa: 7.0,
          allowedBranches: ['Computer Science', 'Information Technology', 'Electrical & Electronics', 'Mathematics & Computing'],
          backlogsAllowed: false,
          graduationYears: [2027, 2028]
        },
        requiredSkills: ['C++ / Java / Python / Go', 'Data Structures & Algorithms', 'Problem Solving', 'Time & Space Complexity Analysis'],
        codingExpectations: 'Write bug-free code on Google Docs/Sandbox with optimal time complexity (e.g. O(N) or O(log N)). Candidate must explain trade-offs before typing code.',
        systemDesignExpectations: 'Not required for freshers/interns, but basic OOP and modular design patterns are expected.',
        behavioralFocus: 'Googleyness & Leadership: how you navigate ambiguity, handle peer feedback, and collaborate ethically.',
        salaryOrStipend: 'India: ₹1,10,000 – ₹1,25,000/month stipend + housing allowance | US: $9,200/month',
        sourceUrl: 'https://careers.google.com/students/'
      },
      {
        id: 'role_goog_new_grad',
        title: 'Associate Software Engineer (Campus & Off-Campus)',
        type: 'fresher',
        eligibility: {
          minCgpa: 7.0,
          allowedBranches: ['CS', 'IT', 'ECE', 'EE', 'Circuital Branches'],
          backlogsAllowed: false,
          graduationYears: [2026, 2027]
        },
        requiredSkills: ['Advanced DSA', 'OS Fundamentals', 'Concurrency & Deadlocks', 'Database Systems', 'Clean Modular Code'],
        codingExpectations: '2 rounds of 45-min coding problems (Graph algorithms, Dynamic Programming, Tree traversals).',
        systemDesignExpectations: 'Object-oriented design round (e.g., Design a Chess Game, In-Memory File System, or Cache Eviction).',
        behavioralFocus: 'Collaboration under pressure and handling trade-offs.',
        salaryOrStipend: 'India: ₹18L – ₹28L Base + ₹15L Stocks (CTC: ₹35L – ₹48L) | US: $140,000 Base',
        sourceUrl: 'https://careers.google.com/jobs/results/'
      }
    ],
    interviewProcess: [
      { stageNumber: 1, title: 'Online Assessment (OA)', format: 'HackerEarth / Google Sandbox (2-3 problems, 90 mins)', tips: 'Focus on corner cases (empty arrays, integer overflow, constraints up to 10^5).' },
      { stageNumber: 2, title: 'Technical Interview Round 1', format: '45 mins via Google Meet with Google Engineer', tips: 'Do not stay silent. Voice your intuition and verify complexity before writing code.' },
      { stageNumber: 3, title: 'Technical Interview Round 2', format: '45 mins (Harder Algorithmic Problem or Multi-part problem)', tips: 'Write production-clean code with descriptive variable names and helper functions.' },
      { stageNumber: 4, title: 'Googleyness & Leadership', format: '30-45 mins behavioral evaluation', tips: 'Use the STAR format (Situation, Task, Action, Result) with honest reflections.' }
    ],
    cultureAndValues: ['Respect the user', 'Collaborate unselfishly', 'Act with integrity', 'Focus on 10x impact'],
    sourceUrl: 'https://careers.google.com/how-we-hire/',
    verifiedAt: '2026-11-20'
  },
  {
    id: 'comp_amazon',
    name: 'Amazon',
    tier: 'faang_bigtech',
    headquarters: 'Seattle, Washington (India offices: Bangalore, Hyderabad, Chennai, Pune)',
    overview: 'Amazon hires aggressively through SDE Internships and SDE-1 roles. Every technical interview round incorporates Amazon Leadership Principles (LPs) weighted as 50% of the hiring bar.',
    roles: [
      {
        id: 'role_amz_sde_intern',
        title: 'Software Development Engineer Intern',
        type: 'internship',
        eligibility: {
          minCgpa: 6.5,
          allowedBranches: ['All Engineering Branches with verified coding proficiency'],
          backlogsAllowed: false,
          graduationYears: [2026, 2027]
        },
        requiredSkills: ['Java / C++ / Python', 'Data Structures (Trees, Heaps, Maps, Graphs)', 'OOP Design', '16 Leadership Principles'],
        codingExpectations: 'Working code on LeetCode Medium equivalent problems (e.g. Course Schedule, Merge K Lists, LRU Cache).',
        systemDesignExpectations: 'Low-Level Design / OOP class modeling (e.g. Design a Parking Lot or Amazon Locker System).',
        behavioralFocus: 'High focus on Customer Obsession, Ownership, Bias for Action, and Deliver Results.',
        salaryOrStipend: 'India: ₹80,000 – ₹1,00,000/month stipend | US: $8,500/month',
        sourceUrl: 'https://amazon.jobs/en/teams/internships-for-students'
      }
    ],
    interviewProcess: [
      { stageNumber: 1, title: 'Amazon Online Assessment (OA1 & OA2)', format: 'Code debugging (20m) + 2 Coding problems (70m) + Work Style Simulation', tips: 'The work style simulation evaluates your decisions against Amazon Leadership Principles.' },
      { stageNumber: 2, title: 'Technical & LP Round 1', format: '60 mins (20m LP questions + 40m Coding Problem)', tips: 'Have 2 detailed STAR stories ready for Customer Obsession and Bias for Action.' },
      { stageNumber: 3, title: 'Bar Raiser Round', format: '60 mins with an independent senior interviewer outside the hiring team', tips: 'Demonstrate deep dive into your past projects and show that you raise the team average.' }
    ],
    cultureAndValues: ['Customer Obsession', 'Ownership', 'Invent and Simplify', 'Are Right, A Lot', 'Bias for Action', 'Frugality'],
    sourceUrl: 'https://www.aboutamazon.com/workplace/leadership-principles',
    verifiedAt: '2026-11-22'
  },
  {
    id: 'comp_qualcomm',
    name: 'Qualcomm',
    tier: 'faang_bigtech',
    headquarters: 'San Diego, California (India: Bangalore, Hyderabad, Chennai)',
    overview: 'Qualcomm is the world leader in mobile wireless, Snapdragon processors, and 5G connectivity. Hires ECE, EEE, and CS students for Firmware, Embedded Systems, Modem Software, and VLSI roles.',
    roles: [
      {
        id: 'role_qcom_embedded',
        title: 'Associate Engineer — Embedded & Firmware',
        type: 'fresher',
        eligibility: {
          minCgpa: 7.5,
          allowedBranches: ['ECE', 'EEE', 'CS', 'IT', 'Instrumentation'],
          backlogsAllowed: false,
          graduationYears: [2026, 2027]
        },
        requiredSkills: ['C / Embedded C', 'Data Structures (Bit manipulation, Pointers, Linked Lists)', 'OS & Kernel Internals', 'Microcontrollers (ARM)', 'I2C/SPI/UART'],
        codingExpectations: 'Pointer arithmetic, bitwise masking, memory management (malloc/free implementations), and interrupt service routines (ISRs).',
        systemDesignExpectations: 'Hardware-software interface architecture (e.g. designing a circular DMA buffer for audio streaming).',
        behavioralFocus: 'Debugging persistence and attention to silicon edge-cases.',
        salaryOrStipend: 'India: ₹14L – ₹22L Base CTC | US: $115,000 Base',
        sourceUrl: 'https://www.qualcomm.com/company/careers/students'
      }
    ],
    interviewProcess: [
      { stageNumber: 1, title: 'Qualcomm Online Assessment', format: 'MCQ on C Pointers, Digital Electronics, OS concepts + 2 C coding problems', tips: 'Master C pointer syntax (`char *p`, function pointers, volatile keyword, endianness).' },
      { stageNumber: 2, title: 'Technical Interview Round 1 (C & Core)', format: '60 mins live coding in pure C with pointer manipulation', tips: 'Be ready to explain how volatile keyword prevents compiler optimization on hardware registers.' },
      { stageNumber: 3, title: 'Technical Interview Round 2 (System Architecture)', format: '60 mins RTOS, interrupts, memory allocation, and project defense', tips: 'Walk through your actual hardware projects and oscilloscope/logic analyzer debugging steps.' }
    ],
    cultureAndValues: ['Engineering excellence', 'Patent innovation', 'Rigorous verification', 'Collaborative execution'],
    sourceUrl: 'https://www.qualcomm.com/company/careers',
    verifiedAt: '2026-11-19'
  },
  {
    id: 'comp_startups',
    name: 'High-Growth Tech Startups (Series A–C)',
    tier: 'high_growth_startup',
    headquarters: 'Remote / Bangalore / San Francisco',
    overview: 'High-velocity startups (e.g. Zerodha, Postman, Hasura, BrowserStack, Vercel) value shipped projects, open-source pull requests, and rapid full-stack execution over competitive programming puzzles.',
    roles: [
      {
        id: 'role_startup_fullstack',
        title: 'Full-Stack Software Engineer (Founding / Growth Team)',
        type: 'fresher',
        eligibility: {
          minCgpa: 0, // No CGPA cutoffs!
          allowedBranches: ['Any degree or discipline. Demonstrated code and live projects only.'],
          backlogsAllowed: true,
          graduationYears: [2025, 2026, 2027, 2028]
        },
        requiredSkills: ['TypeScript / Node.js', 'React / Next.js', 'PostgreSQL / Supabase', 'Docker', 'API Architecture', 'Git Collaboration'],
        codingExpectations: 'Live take-home or 2-hour pairing session building a real feature (e.g. building a real-time collaborative markdown editor or webhook queue).',
        systemDesignExpectations: 'Practical schema design, indexing, caching strategies, and third-party API integration.',
        behavioralFocus: 'Extreme ownership, speed of learning, self-direction, and clear asynchronous written communication.',
        salaryOrStipend: 'India: ₹12L – ₹25L Base + Equity (ESOPs) | Remote US: $60,000 – $100,000',
        sourceUrl: 'https://angel.co / https://wellfound.com'
      }
    ],
    interviewProcess: [
      { stageNumber: 1, title: 'Portfolio & GitHub Code Review', format: 'Async evaluation of your live web apps and GitHub repositories', tips: 'Ensure your repos have clear READMEs, live demo URLs, automated test suites, and clean commit history.' },
      { stageNumber: 2, title: 'Take-Home Project or Live Pairing', format: '2-4 hour real-world implementation challenge', tips: 'Write tests, handle error states gracefully, and document architectural trade-offs.' },
      { stageNumber: 3, title: 'Founder / Engineering Lead Chat', format: '45 mins conversation on engineering philosophy and product impact', tips: 'Show how you solve user problems rather than just talking about abstract tech stacks.' }
    ],
    cultureAndValues: ['Move fast with focus', 'Bias for shipping', 'Radical transparency', 'User empathy'],
    sourceUrl: 'https://wellfound.com/jobs',
    verifiedAt: '2026-11-25'
  }
];

// Higher Education & Research Intelligence (Section 3)
export const UNIVERSITY_PROGRAMS: UniversityProgram[] = [
  {
    id: 'univ_tum_germany',
    name: 'Technical University of Munich (TUM)',
    country: 'Germany',
    degree: 'MS',
    specialization: 'Informatics (Computer Science) / Data Engineering',
    minGpa: 7.5, // ECTS equivalent 2.0 or better
    greRequired: false,
    languageTestRequirements: 'TOEFL iBT 88+ or IELTS 6.5+ (English-taught program)',
    tuitionAnnual: '€0 (No tuition fees, only ~€150/semester administrative fee)',
    livingCostAnnual: '€11,208 (Blocked account requirement by German government: €934/month)',
    fundingAndAssistantships: 'HiWi (Student Research Assistantships) pay €13–€17/hour; DAAD Scholarships available for exceptional academic profiles.',
    applicationDeadline: 'Winter Semester: May 31 | Summer Semester: Nov 30',
    researchLabs: ['Chair of Robotics, AI and Real-time Systems', 'Data Management & Machine Learning Lab', 'TUM AI Munich Data Science'],
    sourceUrl: 'https://www.in.tum.de/en/in/for-prospective-students/masters-programs/informatics/',
    sourceDate: '2026-10-15'
  },
  {
    id: 'univ_cmu_us',
    name: 'Carnegie Mellon University (CMU)',
    country: 'United States',
    degree: 'MS',
    specialization: 'Master of Science in Software Engineering (MS-SE) / Language Technologies',
    minGpa: 8.5,
    greRequired: true,
    languageTestRequirements: 'TOEFL iBT 100+ (25+ each subscore) or IELTS 7.5+',
    tuitionAnnual: '$54,000 – $58,000',
    livingCostAnnual: '$22,000 – $26,000',
    fundingAndAssistantships: 'Teaching Assistantships (TA) and Graduate Research Assistantships (GRA) available after Semester 1 offering partial tuition credit and monthly stipends.',
    applicationDeadline: 'Fall Priority: Dec 15 | Final: Jan 15',
    researchLabs: ['Software Engineering Institute (SEI)', 'Language Technologies Institute (LTI)', 'Robotics Institute (RI)'],
    sourceUrl: 'https://www.cs.cmu.edu/academics/masters',
    sourceDate: '2026-09-20'
  },
  {
    id: 'univ_iitb_india',
    name: 'Indian Institute of Technology Bombay (IITB)',
    country: 'India',
    degree: 'MTech',
    specialization: 'Computer Science and Engineering (CSE)',
    minGpa: 7.0, // With valid GATE CS score (Typically 750+ score)
    greRequired: false,
    languageTestRequirements: 'Not applicable for Indian applicants (English medium degree required)',
    tuitionAnnual: '₹50,000 – ₹70,000 (Subsidized public education)',
    livingCostAnnual: '₹40,000 – ₹60,000 (Hostel & mess expenses)',
    fundingAndAssistantships: 'Teaching Assistantship (TA) provided by MHRD: ₹12,400/month stipend for 8 hours/week academic support.',
    applicationDeadline: 'GATE Registration: September | IIT COAP Portal: April–May',
    researchLabs: ['Center for Machine Intelligence and Data Science (C-MInDS)', 'FOSSEE Open Source Lab', 'Distributed Systems Lab'],
    sourceUrl: 'https://www.cse.iitb.ac.in/admissions/mtech.php',
    sourceDate: '2026-10-01'
  }
];

// Interactive Sequential Mission Map (Duolingo-style progression) (Section 6)
export const MISSION_MAP_NODES: MissionNode[] = [
  {
    id: 'msn_01',
    orderIndex: 1,
    title: 'Mission 01: Programming Foundations & Memory Mental Models',
    description: 'Understand stack vs heap allocations, pointers/references, pass-by-value vs pass-by-reference.',
    missionType: 'concept',
    difficulty: 'easy',
    status: 'completed',
    prerequisites: [],
    xpReward: 100,
    lessonBrief: 'Variables in memory are physical addresses. When you create a primitive variable, it resides on the call stack. Complex objects reside on the heap.',
    challengePrompt: 'Identify memory leak in pointer reassignment before freeing allocated memory.',
    completionCriteria: 'Answer 3 diagnostic questions on stack memory frames and pointer arithmetic with 100% accuracy.',
    practicalActivity: 'Inspect pointer allocation in C / V8 engine heap snapshots.'
  },
  {
    id: 'msn_02',
    orderIndex: 2,
    title: 'Mission 02: Computational Complexity & Big-O Guardrails',
    description: 'Learn to deduce asymptotic time and space complexity without memorizing tables.',
    missionType: 'coding',
    difficulty: 'easy',
    status: 'completed',
    prerequisites: ['msn_01'],
    xpReward: 150,
    lessonBrief: 'Big-O describes upper bound scalability. An O(N^2) algorithm will take 100 seconds if N=10,000, while O(N log N) will finish in 1.4 milliseconds.',
    challengePrompt: 'Refactor quadratic nested array comparison into linear O(N) lookup using a Hash Map.',
    completionCriteria: 'Pass automated V8 unit tests with execution time strictly under 10ms for 50,000 items.',
    practicalActivity: 'Solve Two-Sum and Sliding Window problems with zero quadratic loops in Coding Lab.'
  },
  {
    id: 'msn_03',
    orderIndex: 3,
    title: 'Mission 03: Linear Data Structures Under Concurrent Demands',
    description: 'Implement dynamic arrays, doubly linked lists, ring buffers, and thread-safe queues.',
    missionType: 'coding',
    difficulty: 'medium',
    status: 'in_progress',
    prerequisites: ['msn_02'],
    xpReward: 200,
    lessonBrief: 'Queue operations require O(1) push and pop. In multi-threaded systems, circular ring buffers prevent continuous reallocation on the heap.',
    challengePrompt: 'Implement bounded circular ring buffer with mutex lock preventing overflow/underflow in producer-consumer threads.',
    completionCriteria: 'Pass concurrency stress test with 8 simultaneous producer-consumer worker threads.',
    practicalActivity: 'Execute the Queue Benchmark challenge in V8 Sandbox.'
  },
  {
    id: 'msn_04',
    orderIndex: 4,
    title: 'Mission 04: Trees, Balanced BSTs & Database Index Structures',
    description: 'Explore why databases use B-Trees instead of Red-Black trees for disk-based lookups.',
    missionType: 'concept',
    difficulty: 'medium',
    status: 'unlocked',
    prerequisites: ['msn_03'],
    xpReward: 200,
    lessonBrief: 'Disk I/O is 100,000 times slower than RAM. B-Trees have huge branching factors (100–1000 keys per node) minimizing disk seeks to only 3-4 block reads.',
    challengePrompt: 'Explain how multi-column composite index selectivity works in PostgreSQL.',
    completionCriteria: 'Run the B-Tree Simulator and calculate exact tree depth and page seek cost.',
    practicalActivity: 'Simulate 100,000-row B-Tree index lookup in the Core CS Simulator.'
  },
  {
    id: 'msn_05',
    orderIndex: 5,
    title: 'Mission 05: Relational Schema Architecture & ACID Transactions',
    description: 'Design normalized relational schemas, foreign key constraints, and multi-table transactions.',
    missionType: 'project',
    difficulty: 'medium',
    status: 'locked',
    prerequisites: ['msn_04'],
    xpReward: 250,
    lessonBrief: 'ACID guarantees database reliability. Atomicity ensures all-or-nothing changes; Isolation prevents dirty reads and write skew.',
    challengePrompt: 'Design relational schema for multi-tenant e-commerce with inventory decrement transactions.',
    completionCriteria: 'Write idempotent SQL migration schema with proper unique constraints and foreign keys.',
    practicalActivity: 'Complete Database Schema Design module in Project Studio.'
  },
  {
    id: 'msn_06',
    orderIndex: 6,
    title: 'Mission 06: Operating System Process Scheduling & Concurrency',
    description: 'Analyze Round-Robin, Priority preemptive scheduling, and process control blocks (PCBs).',
    missionType: 'debugging',
    difficulty: 'medium',
    status: 'locked',
    prerequisites: ['msn_05'],
    xpReward: 220,
    lessonBrief: 'The OS scheduler shares CPU cores across hundreds of processes. Context switches save program counters and registers into PCBs.',
    challengePrompt: 'Diagnose CPU starvation bug in multi-priority queue.',
    completionCriteria: 'Step through OS CPU Scheduling Simulator and verify Gantt chart turnaround times.',
    practicalActivity: 'Debug CPU thread lock in the Debugging Arena.'
  },
  {
    id: 'msn_07',
    orderIndex: 7,
    title: 'Mission 07: Distributed Network Protocols & TCP Handshakes',
    description: 'Inspect SYN-ACK handshakes, packet round-trip time (RTT), HTTP/2 multiplexing, and WebSockets.',
    missionType: 'concept',
    difficulty: 'medium',
    status: 'locked',
    prerequisites: ['msn_06'],
    xpReward: 200,
    lessonBrief: 'Every HTTPS connection requires TCP 3-way handshake + TLS key exchange before the first byte of payload is delivered.',
    challengePrompt: 'Identify network bottleneck causing head-of-line blocking in HTTP/1.1 connections.',
    completionCriteria: 'Step through TCP 3-Way Handshake Simulator and identify sequence acknowledgment packets.',
    practicalActivity: 'Run Network Packet Stepper in Core CS Simulators.'
  },
  {
    id: 'msn_08',
    orderIndex: 8,
    title: 'Mission 08: Production-Grade REST & Microservice APIs',
    description: 'Build idempotent endpoints, rate limiters, structured logging, and JWT authentication.',
    missionType: 'coding',
    difficulty: 'hard',
    status: 'locked',
    prerequisites: ['msn_07'],
    xpReward: 300,
    lessonBrief: 'Production APIs handle flaky mobile networks. Using idempotency headers ensures that retried network requests never double-charge customers.',
    challengePrompt: 'Implement token-bucket rate limiter middleware in Express/FastAPI.',
    completionCriteria: 'Pass automated integration tests simulating 1,000 rapid concurrent requests.',
    practicalActivity: 'Complete the Rate Limiter Challenge in Coding Lab.'
  },
  {
    id: 'msn_09',
    orderIndex: 9,
    title: 'Mission 09: Git Collaborative Workflows & Docker Multi-Stage Builds',
    description: 'Master rebase vs merge commit graph histories and optimize Docker images from 800MB to 35MB.',
    missionType: 'project',
    difficulty: 'medium',
    status: 'locked',
    prerequisites: ['msn_08'],
    xpReward: 250,
    lessonBrief: 'Bloated Docker images increase deployment times and expand CVE attack surfaces. Multi-stage builds separate compilers from runtime artifacts.',
    challengePrompt: 'Convert single-stage Node.js Dockerfile into multi-stage Alpine build reducing image size by 90%.',
    completionCriteria: 'Execute Git Rebase visualizer and verify multi-stage build size comparison in Ops Studio.',
    practicalActivity: 'Complete Git & Docker Ops training module.'
  },
  {
    id: 'msn_10',
    orderIndex: 10,
    title: 'Mission 10: Capstone Architecture Defense & AI Viva Voce',
    description: 'Defend your end-to-end full-stack or systems architecture against rigorous AI examiner questioning.',
    missionType: 'viva',
    difficulty: 'hard',
    status: 'locked',
    prerequisites: ['msn_09'],
    xpReward: 400,
    lessonBrief: 'Modern interviewers care about your reasoning behind architecture decisions. You must explain why you chose PostgreSQL over MongoDB or Redis over Memcached.',
    challengePrompt: 'Defend system tradeoffs in 5-question AI oral viva voce.',
    completionCriteria: 'Score 80%+ on technical accuracy, edge-case awareness, and architectural defense.',
    practicalActivity: 'Complete Project Studio Architecture Viva.'
  },
  {
    id: 'msn_11',
    orderIndex: 11,
    title: 'Mission 11: STAR Technical & Behavioral Interview Simulation',
    description: 'Simulate real technical and cultural interviews with conversational AI that asks one question at a time.',
    missionType: 'interview',
    difficulty: 'hard',
    status: 'locked',
    prerequisites: ['msn_10'],
    xpReward: 350,
    lessonBrief: 'The STAR method (Situation, Task, Action, Result) structures your experiences into verifiable proof of ownership and impact.',
    challengePrompt: 'Answer role-specific technical and behavioral questions in turn-by-turn interview simulation.',
    completionCriteria: 'Complete 3-turn interview session with constructive rubric feedback.',
    practicalActivity: 'Conduct conversational interview in Interview Simulator.'
  },
  {
    id: 'msn_12',
    orderIndex: 12,
    title: 'Mission 12: Application Readiness & Tamper-Evident Skill Passport',
    description: 'Audit offer letters with ScamShield, compile your ATS-compliant resume, and generate public skill passport.',
    missionType: 'research',
    difficulty: 'medium',
    status: 'locked',
    prerequisites: ['msn_11'],
    xpReward: 300,
    lessonBrief: 'Your career transition is complete when your proof of work is public, audited, and ready to be inspected by mentors and hiring managers.',
    challengePrompt: 'Generate cryptographic SHA-256 verified skill passport with linked evidence.',
    completionCriteria: 'Verify all completed competencies and export ATS resume tailored to your target company.',
    practicalActivity: 'Generate Verified Skill Passport & Audit Target Application.'
  }
];

// Curated External Learning Resources (Section 9)
export const LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'res_01',
    title: 'MIT OpenCourseWare 6.006: Introduction to Algorithms',
    provider: 'MIT OpenCourseWare',
    url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
    topic: 'Algorithms & Complexity Analysis',
    difficulty: 'intermediate',
    isFree: true,
    relevanceReason: 'World-class academic rigor teaching asymptotic analysis, dynamic programming, and shortest-path graph algorithms.',
    supportsSkill: 'Data Structures & Algorithms'
  },
  {
    id: 'res_02',
    title: 'NPTEL Computer Architecture & Operating Systems',
    provider: 'NPTEL (IIT Kharagpur / IIT Madras)',
    url: 'https://nptel.ac.in/courses/106105161',
    topic: 'Operating Systems & Process Synchronization',
    difficulty: 'intermediate',
    isFree: true,
    relevanceReason: 'Comprehensive Indian university curriculum aligned video course covering mutexes, virtual memory paging, and disk scheduling.',
    supportsSkill: 'Operating Systems & Concurrency'
  },
  {
    id: 'res_03',
    title: 'MDN Web Docs: HTTP Networking & Asynchronous JavaScript',
    provider: 'Mozilla Developer Network',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
    topic: 'HTTP Protocol, REST Headers & CORS',
    difficulty: 'beginner',
    isFree: true,
    relevanceReason: 'Industry-standard documentation covering status codes, idempotency, caching headers, and security policies.',
    supportsSkill: 'REST APIs & Web Networking'
  },
  {
    id: 'res_04',
    title: 'PostgreSQL Official Documentation: Indexing & Execution Plans',
    provider: 'PostgreSQL Global Development Group',
    url: 'https://www.postgresql.org/docs/current/indexes.html',
    topic: 'B-Tree, GIN, GiST Indexing & EXPLAIN ANALYZE',
    difficulty: 'advanced',
    isFree: true,
    relevanceReason: 'The definitive guide to understanding query execution plans, index selectivity, and query optimizer decisions.',
    supportsSkill: 'SQL & Database Design'
  },
  {
    id: 'res_05',
    title: 'FastAPI Official Tutorial: Production Asynchronous Microservices',
    provider: 'Tiangolo / FastAPI',
    url: 'https://fastapi.tiangolo.com/tutorial/',
    topic: 'Asynchronous Python, Dependency Injection & Pydantic Validation',
    difficulty: 'beginner',
    isFree: true,
    relevanceReason: 'Modern Python microservice framework with built-in OpenAPI schema generation and async event loops.',
    supportsSkill: 'Python & FastAPI Backend'
  },
  {
    id: 'res_06',
    title: 'DAAD Scholarship Database for Higher Education in Germany',
    provider: 'German Academic Exchange Service (DAAD)',
    url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/',
    topic: 'Higher Education Funding & Master Studies in Germany',
    difficulty: 'beginner',
    isFree: true,
    relevanceReason: 'Official German government portal listing fully funded and tuition-free Master and PhD opportunities for international students.',
    supportsSkill: 'Higher Education & Research'
  }
];

// Preserved Career Paths
export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'backend_developer',
    title: 'Backend Systems Engineer',
    category: 'software',
    tagline: 'Architect high-throughput databases, secure APIs, and resilient server-side microservices.',
    description: 'Backend Engineers build the foundational digital nervous system powering applications. They manage data flow, ensure sub-100ms response latencies, design relational & NoSQL schemas, and ensure fault-tolerant deployments.',
    dailyResponsibilities: [
      'Design and document idempotent REST & gRPC API endpoints',
      'Optimize relational database indexing and query execution plans',
      'Manage concurrent thread synchronization and distributed cache invalidation',
      'Implement structured logging, tracing, and health metrics monitoring',
      'Containerize backend services with multi-stage Docker builds'
    ],
    requiredSkills: [
      { name: 'Data Structures & Algorithms', importance: 'critical', targetLevel: 'advanced' },
      { name: 'Operating Systems & Concurrency', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'SQL & Database Design', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'Python / Go / Java', importance: 'high', targetLevel: 'intermediate' },
      { name: 'Docker & Containerization', importance: 'high', targetLevel: 'intermediate' },
      { name: 'REST APIs & Web Networking', importance: 'high', targetLevel: 'intermediate' }
    ],
    recommendedLanguages: ['Go', 'Python', 'Java', 'SQL', 'TypeScript'],
    recommendedTools: ['PostgreSQL', 'Redis', 'Docker', 'Postman', 'Git', 'Linux'],
    beginnerPrerequisites: ['Basic loops and conditional logic', 'Arrays and string manipulation', 'Basic terminal navigation'],
    advancedSkills: ['Distributed consensus (Raft/Paxos)', 'Database Sharding & Replication', 'Zero-downtime blue-green deployments'],
    exampleProjects: [
      'Distributed Rate Limiter with Sliding Window Counter & Redis',
      'Idempotent Payment Processing Gateway with Distributed Locks',
      'High-Throughput Log Aggregator using Append-Only Storage Engine'
    ],
    entryJobTitles: ['Associate Backend Engineer', 'Junior Software Development Engineer', 'Graduate Technical Trainee'],
    approxSalaryRange: {
      fresherMin: '₹7,50,000 / yr ($11,000)',
      fresherMax: '₹22,00,000 / yr ($28,000)',
      currency: 'INR / USD'
    },
    marketDemandRating: 9,
    marketRealityCheck: 'Very high demand for candidates who understand systems, concurrency, and real SQL optimization. Low demand for generic tutorial clones that simply wrap basic CRUD libraries.',
    adjacentCareers: ['DevOps Engineer', 'Cloud Architect', 'Site Reliability Engineer', 'Database Administrator'],
    prosAndCons: {
      pros: ['Deep foundational technical longevity', 'High starting compensation for demonstrated competence', 'Strong transition path to system architecture'],
      cons: ['Requires mastery of invisible edge cases (network drops, deadlocks)', 'On-call debugging responsibilities for production downtime']
    }
  },
  {
    id: 'ai_engineer',
    title: 'AI & Machine Learning Engineer',
    category: 'ai_data',
    tagline: 'Train robust models, deploy LLM pipelines, and engineer scalable inference architectures.',
    description: 'AI & ML Engineers build data pipelines, train machine learning models, fine-tune neural architectures, and integrate generative AI agents into production applications with strict latency and hallucination controls.',
    dailyResponsibilities: [
      'Wrangle, normalize, and inspect high-dimensional training datasets',
      'Formulate objective loss functions and train baseline regression & classification models',
      'Build Retrieval-Augmented Generation (RAG) vector search pipelines',
      'Benchmark inference latency and implement model quantization (FP16/INT8)',
      'Monitor data drift and evaluate LLM output against structured rubrics'
    ],
    requiredSkills: [
      { name: 'Python', importance: 'critical', targetLevel: 'advanced' },
      { name: 'Linear Algebra & Probability', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'Machine Learning & Scikit-Learn', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'PyTorch & Neural Networks', importance: 'high', targetLevel: 'intermediate' },
      { name: 'Data Structures & Algorithms', importance: 'high', targetLevel: 'intermediate' },
      { name: 'Vector DBs & Embeddings', importance: 'medium', targetLevel: 'basic' }
    ],
    recommendedLanguages: ['Python', 'SQL', 'C++'],
    recommendedTools: ['PyTorch', 'HuggingFace', 'NumPy', 'Pandas', 'Qdrant / ChromaDB', 'FastAPI'],
    beginnerPrerequisites: ['Multivariate calculus and partial derivatives', 'Matrix multiplication and vector dot products', 'Python syntax and OOP'],
    advancedSkills: ['Transformer Attention Mechanisms', 'LoRA parameter-efficient fine-tuning', 'ONNX runtime optimization'],
    exampleProjects: [
      'Medical Image Diagnostic Classifier with Grad-CAM Visual Heatmaps',
      'Retrieval-Augmented Question-Answering System over Technical Documentation',
      'End-to-End Real-Time Audio Transcription & Summarization Agent'
    ],
    entryJobTitles: ['Junior AI Engineer', 'Associate Data Scientist', 'Machine Learning Trainee'],
    approxSalaryRange: {
      fresherMin: '₹8,50,000 / yr ($12,500)',
      fresherMax: '₹26,00,000 / yr ($32,000)',
      currency: 'INR / USD'
    },
    marketDemandRating: 9,
    marketRealityCheck: 'Companies are saturated with candidates who only know how to call the OpenAI API. Hiring teams look for candidates with real data intuition, mathematical grounding, and model evaluation rigor.',
    adjacentCareers: ['Data Scientist', 'MLOps Engineer', 'Computer Vision Specialist', 'NLP Researcher'],
    prosAndCons: {
      pros: ['Rapidly expanding field with immense innovation', 'High intellectual engagement with mathematical problem-solving'],
      cons: ['High computing power requirements', 'Experimental workflows where 70% of initial model hypotheses fail']
    }
  },
  {
    id: 'embedded_systems_engineer',
    title: 'Embedded Systems & Firmware Engineer',
    category: 'core_engineering',
    tagline: 'Write bare-metal C, program microcontrollers, and bridge software with physical silicon.',
    description: 'Embedded Engineers develop low-level firmware for microcontrollers, automotive ECUs, IoT sensors, medical devices, and consumer electronics where CPU cycles and memory are severely constrained.',
    dailyResponsibilities: [
      'Write bare-metal C drivers for hardware peripherals (UART, SPI, I2C, ADC)',
      'Analyze memory maps, linker scripts, and flash register layouts',
      'Configure real-time operating systems (FreeRTOS / Zephyr) task priorities',
      'Debug hardware timing issues using oscilloscopes and logic analyzers',
      'Optimize firmware for microampere low-power battery operation'
    ],
    requiredSkills: [
      { name: 'Embedded C', importance: 'critical', targetLevel: 'advanced' },
      { name: 'Digital Electronics & Logic Gates', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'Microcontrollers (ARM / ESP32)', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'Communication Protocols (I2C/SPI)', importance: 'high', targetLevel: 'intermediate' },
      { name: 'FreeRTOS / Real-Time Systems', importance: 'high', targetLevel: 'intermediate' }
    ],
    recommendedLanguages: ['C', 'Embedded C', 'Assembly (ARM)', 'C++'],
    recommendedTools: ['STM32CubeIDE', 'Saleae Logic Analyzer', 'FreeRTOS', 'KiCAD', 'GCC Toolchain'],
    beginnerPrerequisites: ['Ohm\'s law and circuit fundamentals', 'Binary, hexadecimal, and bitwise operations', 'C pointers and structs'],
    advancedSkills: ['Direct Memory Access (DMA) controllers', 'Custom bootloaders and secure firmware updates (FOTA)', 'Hardware watchdog timers'],
    exampleProjects: [
      'Low-Power Environmental Sensor Node with I2C Telemetry on FreeRTOS',
      'Bare-Metal ARM Cortex-M UART Ring Buffer Driver',
      'CAN-Bus Automotive Sensor Gateway with Fault Logging'
    ],
    entryJobTitles: ['Associate Firmware Engineer', 'Junior Embedded Software Engineer', 'Hardware-Software Systems Trainee'],
    approxSalaryRange: {
      fresherMin: '₹6,50,000 / yr ($9,500)',
      fresherMax: '₹18,00,000 / yr ($22,000)',
      currency: 'INR / USD'
    },
    marketDemandRating: 8,
    marketRealityCheck: 'Immense talent shortage for candidates who actually understand C pointers, memory allocation, and hardware datasheets. Immune to pure software AI automation.',
    adjacentCareers: ['IoT Solutions Architect', 'Robotics Engineer', 'Automotive Systems Engineer', 'VLSI Verification Engineer'],
    prosAndCons: {
      pros: ['High job security due to physical hardware requirements', 'Deep satisfaction seeing physical hardware respond to your code'],
      cons: ['Hardware testing cycles can be slower than pure web development', 'Requires physical boards or hardware simulators']
    }
  },
  {
    id: 'robotics_engineer',
    title: 'Robotics & Automation Engineer',
    category: 'core_engineering',
    tagline: 'Combine mechanical kinematics, embedded sensors, and control algorithms to build autonomous machines.',
    description: 'Robotics Engineers bridge mechanical engineering, electronics, and autonomous software. They design robot kinematics, implement PID motor control, and integrate computer vision and path planning.',
    dailyResponsibilities: [
      'Model robotic arms and mobile bases in SolidWorks and URDF',
      'Implement PID feedback loops and motor speed controllers',
      'Simulate robot dynamics in Gazebo or ROS2 environments',
      'Process sensor telemetry from LiDAR, IMUs, and stereo cameras',
      'Tune obstacle avoidance and SLAM navigation algorithms'
    ],
    requiredSkills: [
      { name: 'Python / C++', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'Robot Operating System (ROS2)', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'Kinematics & Control Systems', importance: 'critical', targetLevel: 'intermediate' },
      { name: 'Computer Aided Design (CAD)', importance: 'high', targetLevel: 'basic' },
      { name: 'Microcontrollers & Sensors', importance: 'high', targetLevel: 'intermediate' }
    ],
    recommendedLanguages: ['C++', 'Python', 'MATLAB'],
    recommendedTools: ['ROS2', 'Gazebo', 'SolidWorks / Fusion 360', 'OpenCV', 'Linux'],
    beginnerPrerequisites: ['Vector algebra and coordinate transforms', 'Basic C++ or Python', 'Basic electrical wiring'],
    advancedSkills: ['Simultaneous Localization and Mapping (SLAM)', 'Kalman Filtering & Sensor Fusion', 'Inverse Kinematics Optimization'],
    exampleProjects: [
      'Autonomous LiDAR Navigation Robot Buggy in ROS2',
      '3-Axis Articulated Robotic Arm with Inverse Kinematics Controller',
      'Computer Vision Sorting Conveyor using OpenCV & Stepper Motors'
    ],
    entryJobTitles: ['Junior Robotics Engineer', 'Automation Trainee', 'Mechatronics Engineer'],
    approxSalaryRange: {
      fresherMin: '₹6,00,000 / yr ($9,000)',
      fresherMax: '₹17,00,000 / yr ($21,000)',
      currency: 'INR / USD'
    },
    marketDemandRating: 8,
    marketRealityCheck: 'Interdisciplinary discipline. Mechanical and Electrical students who learn ROS2 and modern C++ have a dramatic competitive advantage over pure hardware peers.',
    adjacentCareers: ['Embedded Systems Engineer', 'Autonomous Vehicle Specialist', 'Industrial Automation Engineer'],
    prosAndCons: {
      pros: ['Pioneering field with drone and robotic automation adoption', 'Combines physical machinery with cutting-edge intelligence'],
      cons: ['Hardware components and sensors can be expensive without lab access']
    }
  },
  {
    id: 'research_engineer',
    title: 'Academic & Industrial Research Engineer',
    category: 'adjacent',
    tagline: 'Advance the frontiers of computing, formulate novel algorithms, and publish peer-reviewed scientific breakthroughs.',
    description: 'Research Engineers work at universities, national laboratories, and corporate R&D teams (Microsoft Research, Google DeepMind, Bell Labs). They formulate theoretical hypotheses, conduct empirical experiments, and author scientific literature.',
    dailyResponsibilities: [
      'Survey state-of-the-art academic publications on arXiv and IEEE/ACM',
      'Formulate novel mathematical models and testable research hypotheses',
      'Write reproducible benchmark scripts and statistical error analyses',
      'Author scientific papers in LaTeX with rigorous mathematical proofs',
      'Present research findings at academic workshops and conferences'
    ],
    requiredSkills: [
      { name: 'Python for Scientific Computing', importance: 'critical', targetLevel: 'advanced' },
      { name: 'Linear Algebra & Optimization', importance: 'critical', targetLevel: 'advanced' },
      { name: 'LaTeX & Scientific Documentation', importance: 'high', targetLevel: 'intermediate' },
      { name: 'Empirical Experiment Design', importance: 'high', targetLevel: 'intermediate' },
      { name: 'Literature Survey & Critical Analysis', importance: 'high', targetLevel: 'intermediate' }
    ],
    recommendedLanguages: ['Python', 'C++', 'Julia', 'LaTeX'],
    recommendedTools: ['PyTorch', 'JupyterLab', 'Overleaf', 'WandB', 'ArXiv', 'Zotero'],
    beginnerPrerequisites: ['Calculus, linear algebra, and probability theory', 'Proficiency in writing clean technical prose', 'Basic script automation'],
    advancedSkills: ['Theoretical Convergence Proofs', 'Ablation Study Methodology', 'Peer Review Response Formulation'],
    exampleProjects: [
      'Empirical Analysis of Subword Tokenization Strategies in Low-Resource Indic NLP',
      'Comparative Benchmark of Sparse Transformer Attention vs Recurrent Memory Blocks',
      'Formal Verification of Distributed Consensus Safety in Byzantine Environments'
    ],
    entryJobTitles: ['Pre-Doctoral Researcher', 'Junior Research Associate', 'R&D Fellow'],
    approxSalaryRange: {
      fresherMin: '₹7,00,000 / yr ($10,000) or Fully Funded MS/PhD Fellowship',
      fresherMax: '₹24,00,000 / yr ($30,000)',
      currency: 'INR / USD'
    },
    marketDemandRating: 8,
    marketRealityCheck: 'Prioritizes academic depth, GPA, and publication potential over quick web development tricks. The premier launchpad for elite MS/PhD admissions in Germany, US, and Switzerland.',
    adjacentCareers: ['Data Scientist', 'AI Research Scientist', 'University Professor', 'Quantitative Analyst'],
    prosAndCons: {
      pros: ['Opportunity to pioneer completely new technologies', 'Direct pathway to fully funded Master and PhD degree programs globally'],
      cons: ['Long publication cycles with high peer review scrutiny']
    }
  }
];

// Preserved and Expanded Coding Problems
export const CODING_LAB_PROBLEMS: CodingProblem[] = [
  {
    id: 'prob_concurrency_race',
    title: 'Thread-Safe Bank Account Transfer (Race Condition Defense)',
    category: 'concurrency',
    difficulty: 'medium',
    prompt: 'Implement a thread-safe `transferFunds` function. Given two account balances and an amount, transfer the funds atomically. If the sender has insufficient funds, throw an error and preserve both balances.',
    starterCode: {
      javascript: `function transferFunds(fromAccount, toAccount, amount) {
  // In concurrent execution, account balance checks must be atomic
  if (fromAccount.balance < amount) {
    throw new Error("Insufficient funds");
  }
  fromAccount.balance -= amount;
  toAccount.balance += amount;
  return { fromBalance: fromAccount.balance, toBalance: toAccount.balance };
}`
    },
    testCases: [
      { input: JSON.stringify([{ balance: 100 }, { balance: 50 }, 30]), expectedOutput: JSON.stringify({ fromBalance: 70, toBalance: 80 }) },
      { input: JSON.stringify([{ balance: 50 }, { balance: 20 }, 50]), expectedOutput: JSON.stringify({ fromBalance: 0, toBalance: 70 }) }
    ],
    hint: 'Ensure that the sender balance is verified and updated in one synchronous block before crediting recipient.',
    complexityTarget: { time: 'O(1)', space: 'O(1)' },
    explanation: 'Financial transactions require atomicity. In high-concurrency systems, without isolation, two simultaneous requests can withdraw the same balance twice.',
    xpReward: 150
  },
  {
    id: 'prob_lru_cache',
    title: 'Least Recently Used (LRU) Cache Eviction',
    category: 'linked_lists',
    difficulty: 'medium',
    prompt: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache with O(1) time complexity for both `get` and `put` operations.',
    starterCode: {
      javascript: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // JavaScript Map preserves insertion order!
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val); // Move to most recently used
    return val;
  }

  put(key, value) {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.capacity) {
      // Evict oldest (first key in map)
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
    this.map.set(key, value);
    return true;
  }
}

function runLRU(operations, capacity) {
  const cache = new LRUCache(capacity);
  const out = [];
  for (const op of operations) {
    if (op[0] === 'put') {
      cache.put(op[1], op[2]);
      out.push(null);
    } else {
      out.push(cache.get(op[1]));
    }
  }
  return out;
}`
    },
    testCases: [
      {
        input: JSON.stringify([[['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2]], 2]),
        expectedOutput: JSON.stringify([null, null, 1, null, -1])
      }
    ],
    hint: 'Use a doubly-linked list combined with a hash map to achieve true O(1) removal and insertion.',
    complexityTarget: { time: 'O(1) amortized', space: 'O(capacity)' },
    explanation: 'LRU caches power Redis buffer pools, OS page cache management, and CDN caching layers.',
    xpReward: 200
  }
];

// Preserved and Expanded Debugging Challenges
export const DEBUGGING_CHALLENGES: DebuggingChallenge[] = [
  {
    id: 'dbg_hallucination',
    title: 'AI Pipeline Output Validation & SQL Injection Vulnerability',
    bugType: 'sql_injection',
    scenario: 'An LLM summarizes customer reviews and writes user sentiment tags directly into the database without parameterized bindings.',
    flawedCode: `// FLAWED: Direct string concatenation of untrusted AI model output
async function saveReviewSentiment(userId, sentimentLabel) {
  const query = \`UPDATE user_profiles SET sentiment = '\${sentimentLabel}' WHERE id = \${userId}\`;
  await db.query(query);
}`,
    language: 'javascript',
    explanation: 'Adversarial prompt injection in customer reviews can force the LLM to output malicious SQL clauses (e.g. `positive\'; DROP TABLE user_profiles; --`). Always use parameterized query placeholders ($1, $2).',
    remedyCode: `// REMEDY: Parameterized prepared statement preventing SQL injection
async function saveReviewSentiment(userId, sentimentLabel) {
  const query = 'UPDATE user_profiles SET sentiment = $1 WHERE id = $2';
  await db.query(query, [sentimentLabel, userId]);
}`,
    xpReward: 150
  }
];

// Expanded Adaptive Assessment Questions with Difficulty and Prerequisite Tags (Section 4)
export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q_prog_mem_beg',
    skillId: 'sk_prog_mem',
    skillName: 'Programming & Memory Fundamentals',
    difficulty: 'beginner',
    format: 'mcq',
    question: 'When a primitive local integer variable `int x = 42;` is declared inside a function in C/Java/C++, where is it allocated in memory?',
    options: [
      'On the call stack frame of the function',
      'On the global heap segment',
      'In the operating system kernel page table',
      'Inside the compiler symbol table permanently'
    ],
    correctAnswer: 0,
    explanation: 'Local variables declared inside function scope are pushed onto the thread call stack and automatically deallocated when the function frame returns.',
    rubricHint: 'Differentiate between automatic stack lifetime and manual/garbage-collected heap memory.',
    prerequisiteConcept: 'Computer memory architecture'
  },
  {
    id: 'q_dsa_time_int',
    skillId: 'sk_dsa_adv',
    skillName: 'Data Structures & Algorithms',
    difficulty: 'intermediate',
    format: 'code_snippet',
    codeContext: `for (let i = 1; i <= n; i *= 2) {
  for (let j = 0; j < n; j++) {
    doWork();
  }
}`,
    question: 'What is the asymptotic time complexity of the nested loop above?',
    options: [
      'O(N^2)',
      'O(N log N)',
      'O(N)',
      'O(log N)'
    ],
    correctAnswer: 1,
    explanation: 'The outer loop multiplies `i` by 2 each iteration, executing log2(N) times. The inner loop runs N times for each outer step. Total work = N * log(N) = O(N log N).',
    rubricHint: 'Calculate outer step count as geometric progression and inner loop as linear.',
    prerequisiteConcept: 'Big-O notation fundamentals'
  },
  {
    id: 'q_db_btree_adv',
    skillId: 'sk_db_adv',
    skillName: 'Database Indexing & Query Plans',
    difficulty: 'advanced',
    format: 'mcq',
    question: 'You have a table with 5,000,000 rows. A composite B-Tree index exists on `(status, created_at)`. Which query will efficiently use this index without a full table scan?',
    options: [
      'SELECT * FROM orders WHERE status = \'PAID\' ORDER BY created_at DESC LIMIT 20;',
      'SELECT * FROM orders WHERE created_at >= \'2026-01-01\';',
      'SELECT * FROM orders WHERE DATE(created_at) = \'2026-11-20\';',
      'SELECT * FROM orders WHERE status != \'CANCELLED\';'
    ],
    correctAnswer: 0,
    explanation: 'B-Tree composite indexes work from left to right (leftmost prefix rule). Querying on the first column `status` allows index filtering, and the second column `created_at` provides pre-sorted order avoiding costly external disk sorting.',
    rubricHint: 'Leftmost prefix rule in B-Tree composite keys.',
    prerequisiteConcept: 'Relational database indexing'
  }
];

export const OPPORTUNITY_LISTINGS: OpportunityItem[] = [
  {
    id: 'opp_01',
    title: 'Software Engineering Summer Intern (2027 Batch)',
    company: 'Google',
    type: 'internship',
    location: 'Bangalore / Hyderabad, India',
    workMode: 'hybrid',
    stipendOrSalary: '₹1,15,000 / month',
    skillsRequired: ['Data Structures & Algorithms', 'C++ / Java / Python', 'Problem Solving'],
    deadline: '2027-01-15',
    verificationStatus: 'verified',
    sourceUrl: 'https://careers.google.com/students/',
    matchScore: 84,
    matchReason: 'Your verified DSA score (84%) and clean V8 testing record match Google technical hiring bar.'
  },
  {
    id: 'opp_02',
    title: 'Associate SDE (Campus & Off-Campus Hiring)',
    company: 'Amazon',
    type: 'fresher_job',
    location: 'Hyderabad, India',
    workMode: 'on_site',
    stipendOrSalary: '₹18,00,000 – ₹24,00,000 / yr',
    skillsRequired: ['Java / C++', 'Object Oriented Design', 'DSA', 'SQL'],
    deadline: '2026-12-30',
    verificationStatus: 'verified',
    sourceUrl: 'https://amazon.jobs/',
    matchScore: 88,
    matchReason: 'High alignment with your Spring Boot and ACID database transaction project evidence.'
  },
  {
    id: 'opp_03',
    title: 'DAAD Wise Research Internship (Summer 2027)',
    company: 'German Academic Exchange Service (DAAD)',
    type: 'fellowship',
    location: 'Munich / Berlin, Germany',
    workMode: 'on_site',
    stipendOrSalary: '€934 / month + travel subsidy',
    skillsRequired: ['Python', 'Scientific Research', 'CGPA 8.5+', 'Faculty LOR'],
    deadline: '2026-11-01',
    verificationStatus: 'verified',
    sourceUrl: 'https://www.daad.de/en/',
    matchScore: 92,
    matchReason: 'Exceptional match for Persona E with CGPA 8.95 and low-resource Indic NLP research paper.'
  }
];
