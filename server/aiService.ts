import {
  StudentProfile,
  CareerPath,
  SkillGapItem,
  RoadmapTask,
  CompanyProfile,
  UniversityProgram,
  DailySchedule,
  WeeklyPlan,
  CareerDecisionReport,
  InterviewSession,
  InterviewTurn,
  ResumeData,
  OnboardingSession,
  OnboardingTurn,
  CandidateBuffer,
  CareerRecommendationReport,
  OnboardingDimension
} from './types';
import {
  CAREER_PATHS,
  COMPANY_PROFILES,
  UNIVERSITY_PROGRAMS,
  LEARNING_RESOURCES
} from './data/seedData';

export class AiService {
  /**
   * 1. Deep AI Career Recommendation Engine (Section 1.2)
   */
  public static recommendCareers(student: StudentProfile): {
    rankedCareers: {
      career: CareerPath;
      matchPercentage: number;
      whySuitable: string;
      existingStrengths: string[];
      criticalGaps: string[];
      estimatedPreparationWeeks: number;
      challengesToExpect: string;
    }[];
  } {
    const verifiedSkills = new Set(
      student.skills.filter(s => s.verified || s.score >= 50).map(s => s.name.toLowerCase())
    );

    const scored = CAREER_PATHS.map(career => {
      let matchCount = 0;
      const strengths: string[] = [];
      const gaps: string[] = [];

      career.requiredSkills.forEach(req => {
        const has = Array.from(verifiedSkills).some(vs =>
          req.name.toLowerCase().includes(vs) || vs.includes(req.name.toLowerCase())
        );
        if (has) {
          matchCount += req.importance === 'critical' ? 3 : req.importance === 'high' ? 2 : 1;
          strengths.push(req.name);
        } else {
          gaps.push(req.name);
        }
      });

      // Factor in academic subjects & branch alignment
      let academicBonus = 0;
      if (student.strongSubjects && student.strongSubjects.length > 0) {
        if (career.category === 'core_engineering' && student.branch.toLowerCase().includes('mechanical')) academicBonus += 15;
        if (career.category === 'core_engineering' && student.branch.toLowerCase().includes('electronic')) academicBonus += 15;
        if (career.category === 'software' && (student.branch.toLowerCase().includes('computer') || student.branch.toLowerCase().includes('information'))) academicBonus += 10;
        if (career.category === 'ai_data' && student.strongSubjects.some(s => s.toLowerCase().includes('stat') || s.toLowerCase().includes('prob'))) academicBonus += 12;
      }

      const totalWeight = career.requiredSkills.reduce(
        (acc, r) => acc + (r.importance === 'critical' ? 3 : r.importance === 'high' ? 2 : 1),
        0
      );
      const rawMatch = Math.round((matchCount / totalWeight) * 100) + academicBonus;
      const matchPercentage = Math.min(96, Math.max(25, rawMatch));

      const weeklyHours = student.learningHoursPerWeek || 10;
      const neededHours = Math.max(40, gaps.length * 35);
      const weeks = Math.max(4, Math.round(neededHours / weeklyHours));

      return {
        career,
        matchPercentage,
        whySuitable: `Given your ${student.branch} background and demonstrated ability in ${strengths.slice(0, 2).join(' & ') || 'foundational problem-solving'}, this role capitalizes on your core strengths while providing a realistic pathway to industry competence.`,
        existingStrengths: strengths.length ? strengths : ['Basic algorithmic understanding'],
        criticalGaps: gaps.slice(0, 3),
        estimatedPreparationWeeks: weeks,
        challengesToExpect: `Mastering ${career.title} requires shifting from semester exams to production execution: debugging concurrency edge-cases, memory footprints, and low-latency tradeoffs.`
      };
    });

    scored.sort((a, b) => b.matchPercentage - a.matchPercentage);
    return { rankedCareers: scored };
  }

  /**
   * 2. Side-by-Side Career Comparison Tool (Section 1.2)
   */
  public static compareCareers(
    careerA: string | string[],
    careerBOrStudent?: string | StudentProfile,
    maybeStudent?: StudentProfile
  ) {
    let ids: string[] = [];
    let studentSkills: Set<string>;

    if (Array.isArray(careerA)) {
      ids = careerA;
      const stud = careerBOrStudent as StudentProfile;
      studentSkills = new Set((stud?.skills || []).map(s => s.name.toLowerCase()));
    } else if (typeof careerA === 'string' && typeof careerBOrStudent === 'string') {
      ids = [careerA, careerBOrStudent];
      const stud = maybeStudent as StudentProfile;
      studentSkills = new Set((stud?.skills || []).map(s => s.name.toLowerCase()));
    } else {
      ids = [careerA];
      const stud = careerBOrStudent as StudentProfile;
      studentSkills = new Set((stud?.skills || []).map(s => s.name.toLowerCase()));
    }

    const selected = CAREER_PATHS.filter(c => ids.includes(c.id));
    const targetCareers = selected.length ? selected : [CAREER_PATHS[0], CAREER_PATHS[1]];

    return targetCareers.map(career => {
      const matched = career.requiredSkills.filter(req =>
        Array.from(studentSkills).some(vs => req.name.toLowerCase().includes(vs) || vs.includes(req.name.toLowerCase()))
      );
      const score = Math.round((matched.length / career.requiredSkills.length) * 100);

      return {
        career,
        studentAlignmentScore: Math.min(95, Math.max(30, score)),
        matchingSkills: matched.map(m => m.name),
        missingSkills: career.requiredSkills.filter(r => !matched.includes(r)).map(r => r.name),
        transitionFriction: score > 70 ? 'Low Friction' : score > 45 ? 'Moderate Effort' : 'Significant Transition Required',
        estimatedPrepMonths: Math.max(2, Math.round((career.requiredSkills.length - matched.length) * 1.5))
      };
    });
  }

  /**
   * 3. Comprehensive Career Decision Report (Section 1.3)
   */
  public static generateCareerDecisionReport(student: StudentProfile): CareerDecisionReport {
    const recs = this.recommendCareers(student).rankedCareers;
    const primary = recs[0];
    const alternative = recs[1] || recs[0];

    return {
      studentId: student.id,
      profileSummary: `${student.name} is a semester ${student.semester} ${student.degree} student at ${student.college} with a CGPA of ${student.cgpa || 'N/A'}. Demonstrated competency in ${student.skills.filter(s => s.verified).map(s => s.name).join(', ') || 'core principles'}. Current commitment capability is ${student.learningHoursPerWeek} hours/week.`,
      strengths: student.skills.filter(s => s.verified || s.score >= 60).map(s => `${s.name} (${s.level})`),
      weaknesses: student.skills.filter(s => !s.verified && s.score < 50).map(s => s.name),
      interestsAlignment: `Expressed interests in ${student.interests.join(', ')} strongly reinforce the choice of ${primary.career.title}.`,
      primaryPath: {
        careerId: primary.career.id,
        title: primary.career.title,
        alignmentScore: primary.matchPercentage,
        reasoning: primary.whySuitable,
        estimatedWeeks: primary.estimatedPreparationWeeks
      },
      alternativePaths: recs.slice(1, 3).map(r => ({
        careerId: r.career.id,
        title: r.career.title,
        alignmentScore: r.matchPercentage,
        reasoning: r.whySuitable
      })),
      academicConsiderations: student.hasBacklogs
        ? 'Active backlog noted: Focus must be dual-track — clear academic prerequisites before final semester while demonstrating verifiable project proof of work.'
        : `Current academic CGPA (${student.cgpa || 7.5}) meets standard eligibility thresholds for both top product employers and premier graduate programs.`,
      financialConsiderations: student.budgetConstraint === 'free'
        ? 'Financial profile: Focus on high-quality open-source tools (Linux, Docker, PostgreSQL) and official free academic tiers (GitHub Student Developer Pack, MIT OCW).'
        : 'Budget allows targeted investment in cloud testing sandboxes or certification examinations where relevant.',
      timeCommitmentFeasibility: `At ${student.learningHoursPerWeek} hours/week, mastering the primary path (${primary.career.title}) requires approximately ${primary.estimatedPreparationWeeks} focused weeks.`,
      immediateNextSteps: [
        `Complete the initial diagnostic assessment for ${primary.career.requiredSkills[0]?.name || 'Core Fundamentals'}.`,
        'Build and test 1 real-world proof-of-work project with automated unit testing.',
        'Refine GitHub repository documentation and prepare for oral architecture defense viva.'
      ],
      generatedAt: new Date().toISOString()
    };
  }

  /**
   * 4. Company-Specific Preparation Engine (Section 2.2)
   */
  public static generateCompanyPrepPlan(companyId: string, student: StudentProfile) {
    const company = COMPANY_PROFILES.find(c => c.id === companyId) || COMPANY_PROFILES[0];
    const role = company.roles[0];

    // Compute readiness across 8 dimensions
    const verifiedCount = student.skills.filter(s => s.verified).length;
    const cgpaScore = student.cgpa ? (student.cgpa >= (role.eligibility.minCgpa || 7.0) ? 95 : 60) : 75;
    const codingScore = Math.min(95, student.xp > 2000 ? 88 : 55);
    const dsaScore = student.skills.find(s => s.name.includes('DSA') || s.name.includes('Algorithms'))?.score || 50;

    const dimensions = {
      academicEligibility: { score: cgpaScore, status: cgpaScore >= 80 ? 'Eligible' : 'Review Criteria' },
      codingProficiency: { score: codingScore, status: codingScore >= 75 ? 'Strong' : 'Needs Practice' },
      problemSolvingDsa: { score: dsaScore, status: dsaScore >= 70 ? 'On Track' : 'Critical Focus' },
      projectProofOfWork: { score: verifiedCount >= 3 ? 85 : 45, status: verifiedCount >= 3 ? 'Verified' : 'Build Capstones' },
      interviewReadiness: { score: student.confidenceLevel * 10, status: student.confidenceLevel >= 7 ? 'Confident' : 'Practice Drills' }
    };

    return {
      company,
      targetRole: role,
      overallReadinessIndex: Math.round((cgpaScore + codingScore + dsaScore + (verifiedCount * 15)) / 4),
      readinessDimensions: dimensions,
      missingCompetencies: role.requiredSkills.filter(req =>
        !student.skills.some(s => s.name.toLowerCase().includes(req.toLowerCase()) && s.verified)
      ),
      recommendedDailyMissions: [
        `Solve 1 LeetCode Medium problem with strict ${role.codingExpectations.slice(0, 40)} constraints.`,
        `Practice STAR story for ${company.cultureAndValues[0] || 'Leadership'}.`,
        'Verify architecture trade-offs in Project Studio.'
      ]
    };
  }

  /**
   * 5. Higher Education & Research Guidance Engine (Section 3.2 & 3.3)
   */
  public static generateHigherEdPlan(student: StudentProfile) {
    const prefs = student.higherEdPreferences || {
      targetDegree: 'MS',
      targetCountries: ['Germany', 'United States'],
      targetIntake: 'Fall 2027',
      budgetFunding: 'Need Assistantship or Scholarship',
      testStatus: { gre: 'In Preparation', toefl: 'Planned', gate: 'Optional' }
    };

    const targetPrograms = UNIVERSITY_PROGRAMS.filter(u =>
      prefs.targetCountries.some(c => u.country.toLowerCase().includes(c.toLowerCase()))
    );

    return {
      studentPreferences: prefs,
      matchedPrograms: targetPrograms.length ? targetPrograms : UNIVERSITY_PROGRAMS,
      academicReadinessScore: Math.min(98, Math.round(((student.cgpa || 7.5) / 10) * 100)),
      sopChecklist: [
        'Clearly state your technical research trajectory and motivation',
        'Cite 2 specific faculty research papers from the target department',
        'Demonstrate practical software or experimental project evidence',
        'Explain career goals post-graduation (PhD vs R&D industry)'
      ],
      applicationTimeline: [
        { phase: 'Month 1-2', goal: 'GRE / TOEFL / GATE Examination prep and score achievement' },
        { phase: 'Month 3', goal: 'Finalize university shortlist (2 Safe, 2 Target, 2 Dream)' },
        { phase: 'Month 4', goal: 'Draft Statement of Purpose (SOP) & request 3 Letters of Recommendation (LORs)' },
        { phase: 'Month 5-6', goal: 'Submit international university applications & apply for DAAD / assistantship funding' }
      ]
    };
  }

  /**
   * 6. Multi-Tier Daily & Weekly Planner (Section 5)
   */
  public static generateDailySchedule(student: StudentProfile): DailySchedule {
    const totalMinutes = (student.learningHoursPerWeek || 10) * 60 / 6; // 6 study days
    const roundedMin = Math.round(totalMinutes);

    return {
      date: new Date().toISOString().split('T')[0],
      targetMinutes: roundedMin,
      blocks: [
        {
          id: 'blk_1',
          timeMin: Math.round(roundedMin * 0.22),
          category: 'learn',
          title: 'Master Core Concept: B-Tree Indexes & Memory Hierarchy',
          description: 'Study how disk I/O and branching factors influence sub-millisecond database queries.',
          resourceLink: 'https://www.postgresql.org/docs/current/indexes.html',
          completed: false
        },
        {
          id: 'blk_2',
          timeMin: Math.round(roundedMin * 0.28),
          category: 'practice',
          title: 'Solve Algorithmic Challenge with Time Budget',
          description: 'Solve LRU Cache eviction challenge in V8 sandbox with strict O(1) space constraint.',
          completed: false
        },
        {
          id: 'blk_3',
          timeMin: Math.round(roundedMin * 0.38),
          category: 'project',
          title: 'Implement Idempotent Database Transactions',
          description: 'Write unit tests validating concurrent race condition prevention in Project Studio.',
          completed: false
        },
        {
          id: 'blk_4',
          timeMin: Math.round(roundedMin * 0.12),
          category: 'review',
          title: 'Reflect & Log Proof of Work in Passport',
          description: 'Review day\'s learnings with Socratic AI Mentor and verify commit history.',
          completed: false
        }
      ]
    };
  }

  public static generateWeeklyPlans(student: StudentProfile): WeeklyPlan[] {
    return [
      {
        weekNumber: 1,
        mainObjective: 'Deep Computer Science Foundations & Algorithmic Complexity',
        focusSkills: ['Memory Model', 'Asymptotic Complexity', 'Bitwise Manipulation'],
        deliverables: ['Pass 3 V8 algorithmic unit tests', 'Analyze EXPLAIN plan on 10,000-row simulated table'],
        estimatedHours: student.learningHoursPerWeek || 12,
        completed: true
      },
      {
        weekNumber: 2,
        mainObjective: 'Concurrent Systems & Thread Synchronization',
        focusSkills: ['Mutexes', 'Race Condition Elimination', 'Idempotency'],
        deliverables: ['Fix concurrent bank race condition in Code Audit Arena', 'Defend locking strategy in AI Viva'],
        estimatedHours: student.learningHoursPerWeek || 12,
        completed: false
      },
      {
        weekNumber: 3,
        mainObjective: 'Production API Architecture & Containerization',
        focusSkills: ['REST / gRPC', 'Docker Multi-stage Builds', 'Structured Logging'],
        deliverables: ['Build minimal Alpine container under 60MB', 'Write integration tests for API idempotency'],
        estimatedHours: student.learningHoursPerWeek || 12,
        completed: false
      },
      {
        weekNumber: 4,
        mainObjective: 'Full Capstone Architecture & Interview Readiness',
        focusSkills: ['STAR Behavioral Framework', 'System Trade-offs', 'Resume ATS Optimization'],
        deliverables: ['Complete 3 turn conversational mock interview', 'Audit resume with ATS Scanner'],
        estimatedHours: student.learningHoursPerWeek || 12,
        completed: false
      }
    ];
  }

  /**
   * 7. Section-by-Section AI Resume Analyzer (Section 7.2)
   */
  public static analyzeResumeSectionBySection(resume: ResumeData, targetJobDescription?: string) {
    const diagnostics = [
      {
        section: 'Project Description (Token Bucket Rate Limiter)',
        originalContent: 'Made a project using Go and Redis that limits requests so servers don\'t crash.',
        identifiedProblem: 'Lacks quantifiable metric impact and uses informal colloquial verbs (\'Made a project\').',
        whyProblematic: 'ATS scanners and engineering managers look for action verbs (Architected, Engineered, Implemented) and measurable throughput metrics.',
        suggestedImprovement: 'Quantify request volume, latency overhead, and specific synchronization mechanisms.',
        exampleRewrite: 'Architected high-throughput reverse proxy in Go utilizing Redis atomic Lua scripts to enforce token-bucket rate limiting across 25,000 req/sec with sub-2ms latency overhead.'
      },
      {
        section: 'Technical Skills Header',
        originalContent: 'Languages: C, C++, Java, Python, Go, Rust, JavaScript, TypeScript, PHP, Ruby.',
        identifiedProblem: 'Keyword stuffing with 10 languages creates skepticism about depth of competence.',
        whyProblematic: 'Senior interviewers perceive lists of 10+ languages as surface-level tutorial exposure.',
        suggestedImprovement: 'Categorize into Proficient vs Familiar and align directly with your target role.',
        exampleRewrite: 'Proficient: Go, Python, PostgreSQL, Redis | Familiar: Java, TypeScript, Docker, Linux.'
      },
      {
        section: 'Education Section',
        originalContent: 'PICT Pune, B.Tech CS, CGPA 8.8.',
        identifiedProblem: 'Missing expected graduation year and relevant coursework context.',
        whyProblematic: 'Automated campus hiring pipelines need exact graduation month and year for cohort filtering.',
        suggestedImprovement: 'Include expected graduation month/year and 3 core academic strengths.',
        exampleRewrite: 'B.Tech in Computer Science | Expected: May 2026 | CGPA: 8.8 / 10.0 | Relevant Coursework: Distributed Systems, Operating Systems, Database Management.'
      }
    ];

    const keywordMatches = ['Docker', 'PostgreSQL', 'Redis', 'Concurrency', 'REST APIs', 'Unit Testing'];
    const missingKeywords = ['Kubernetes', 'CI/CD Pipeline', 'gRPC', 'Prometheus Metrics'];

    return {
      overallScore: 84,
      verdict: 'Competent Technical Draft with Actionable Improvements',
      diagnostics,
      keywordMatches,
      missingKeywords,
      atsReadabilityScore: 88
    };
  }

  /**
   * 8. Conversational Turn-by-Turn AI Interview Simulator (Section 11)
   */
  public static processInterviewTurn(
    session: InterviewSession,
    studentAnswer: string
  ): { turn: InterviewTurn; session: InterviewSession } {
    const turnIdx = session.currentTurnIndex;
    const currentTurn = session.turns[turnIdx];

    // Evaluate answer length, technical depth, and structure
    const wordCount = studentAnswer.trim().split(/\s+/).length;
    let score = 55;
    const strengths: string[] = [];
    const missing: string[] = [];

    const ansLower = studentAnswer.toLowerCase();

    // Reward technical keywords
    const keywordsFound: string[] = [];
    ['redis', 'lock', 'idempotent', 'distributed', 'concurrency', 'latency', 'transaction', 'ttl', 'cache', 'index', 'complexity', 'throughput'].forEach(kw => {
      if (ansLower.includes(kw)) keywordsFound.push(kw);
    });

    if (keywordsFound.length >= 2) {
      score += 25;
      strengths.push(`Articulated real-world architectural primitives (${keywordsFound.slice(0, 3).join(', ')}).`);
    }

    if (wordCount >= 14) {
      score += 15;
      strengths.push('Provided concise, high-signal engineering justification.');
    } else {
      missing.push('Answer was slightly brief. Walk through your specific synchronization mechanism and failure modes.');
    }

    currentTurn.studentAnswer = studentAnswer;
    currentTurn.evaluation = {
      score: Math.min(95, score),
      strengths,
      missingConcepts: missing.length ? missing : ['Consider edge cases like network timeouts or out-of-memory errors.'],
      starBreakdown: {
        situation: 'Context was established clearly.',
        task: 'Defined the core problem to be solved.',
        action: 'Described specific technical actions and tools used.',
        result: 'Concluded with measurable outcome or trade-off evaluation.'
      },
      suggestedRewrite: 'State your architecture decision, explain the alternative you rejected, and conclude with the benchmark performance.'
    };

    // Prepare next question or finish
    session.currentTurnIndex += 1;
    if (session.currentTurnIndex < session.turns.length) {
      session.status = 'in_progress';
    } else {
      session.status = 'completed';
      session.finalSummary = {
        overallScore: Math.round(session.turns.reduce((acc, t) => acc + (t.evaluation?.score || 60), 0) / session.turns.length),
        performanceLevel: 'Competent',
        keyRecommendations: [
          'Continue vocalizing your internal trade-offs before writing code.',
          'Quantify metrics (e.g. latency, throughput, memory footprint).',
          'Structure behavioral responses using the STAR method.'
        ]
      };
    }

    return { turn: currentTurn, session };
  }

  /**
   * 9. Live Source-Grounded Research Engine (Section 13)
   */
  public static queryResearchSources(query: string) {
    const q = query.toLowerCase();

    if (q.includes('google') || q.includes('swe') || q.includes('hiring')) {
      return {
        query,
        extractedInformation: 'Google hires students through STEP Internships (1st/2nd yr) and Summer SWE Internships (3rd yr). Eligibility requires active enrollment in BS/B.Tech, solid algorithmic foundation (DSA in C++, Java, or Python), and zero active backlogs at joining.',
        sources: [
          {
            title: 'Google Students Careers Portal',
            publisher: 'Google LLC',
            url: 'https://careers.google.com/students/',
            dateChecked: '2026-11-20',
            isOfficial: true
          },
          {
            title: 'How We Hire: Technical Engineering Roles',
            publisher: 'Google Engineering',
            url: 'https://careers.google.com/how-we-hire/',
            dateChecked: '2026-11-20',
            isOfficial: true
          }
        ]
      };
    }

    if (q.includes('germany') || q.includes('tum') || q.includes('ms')) {
      return {
        query,
        extractedInformation: 'Public universities in Germany (such as TUM and RWTH Aachen) charge zero tuition fees for international students in most states. Admission requires an ECTS-equivalent bachelor degree with minimum required credits in theoretical CS and mathematics.',
        sources: [
          {
            title: 'DAAD Study in Germany Portal',
            publisher: 'German Academic Exchange Service (DAAD)',
            url: 'https://www.daad.de/en/study-and-research-in-germany/',
            dateChecked: '2026-10-15',
            isOfficial: true
          },
          {
            title: 'TUM Department of Informatics Master Admissions',
            publisher: 'Technical University of Munich',
            url: 'https://www.in.tum.de/en/in/for-prospective-students/masters-programs/',
            dateChecked: '2026-10-15',
            isOfficial: true
          }
        ]
      };
    }

    return {
      query,
      extractedInformation: 'Official career standards prioritize demonstrated problem-solving, verifiable code authorship on GitHub, and clear communication of trade-offs over paper certificate accumulation.',
      sources: [
        {
          title: 'ACM / IEEE Computer Science Curricula Guidelines',
          publisher: 'Association for Computing Machinery',
          url: 'https://www.acm.org/education/curricula-recommendations',
          dateChecked: '2026-11-01',
          isOfficial: true
        }
      ]
    };
  }

  /**
   * 10. AI Skill Gap Analyzer (Preserved & Enhanced)
   */
  public static analyzeSkillGaps(student: StudentProfile, careerId: string): SkillGapItem[] {
    const career = CAREER_PATHS.find(c => c.id === careerId) || CAREER_PATHS[0];
    const studentSkillMap = new Map<string, { level: string; score: number; verified: boolean }>();

    student.skills.forEach(s => {
      studentSkillMap.set(s.name.toLowerCase(), {
        level: s.level,
        score: s.score,
        verified: s.verified
      });
    });

    const levelRank: Record<string, number> = {
      'not_assessed': 0,
      'beginner': 1,
      'basic': 2,
      'intermediate': 3,
      'advanced': 4,
      'demonstrated': 5
    };

    return career.requiredSkills.map(req => {
      const studentSkill = studentSkillMap.get(req.name.toLowerCase());
      const currentLevel = studentSkill ? studentSkill.level : 'beginner';
      const currentScore = studentSkill ? studentSkill.score : 20;
      const targetRank = levelRank[req.targetLevel] || 3;
      const currentRank = levelRank[currentLevel] || 1;

      const rankDiff = targetRank - currentRank;
      let gapPriority: SkillGapItem['gapPriority'] = 'medium';
      if (req.importance === 'critical' && rankDiff >= 1) gapPriority = 'critical';
      else if (req.importance === 'high' || rankDiff >= 2) gapPriority = 'high';
      else if (rankDiff <= 0) gapPriority = 'optional';

      const gapScore = Math.max(10, Math.min(95, rankDiff * 25 + (100 - currentScore) * 0.3));

      return {
        skill: req.name,
        currentLevel: studentSkill ? currentLevel : 'beginner',
        targetLevel: req.targetLevel,
        gapPriority,
        gapScore: Math.round(gapScore),
        reasoning: rankDiff > 0
          ? `${req.name} is a ${req.importance} requirement for ${career.title}. Current demonstrated level is ${currentLevel}, while production baseline requires ${req.targetLevel}.`
          : `Demonstrated proficiency in ${req.name} meets ${career.title} baseline requirements.`,
        recommendedTask: `Complete the ${req.name} hands-on module and pass verified unit test suite.`,
        estimatedHours: Math.max(4, rankDiff * 8),
        freeResources: LEARNING_RESOURCES.filter(r => r.supportsSkill.toLowerCase().includes(req.name.toLowerCase())).map(r => ({
          title: r.title,
          url: r.url,
          platform: r.provider
        }))
      };
    });
  }

  /**
   * 11. Socratic AI Mentor Logic (Preserved)
   */
  public static socraticResponse(
    studentMessage: string,
    mode: 'hint' | 'concept' | 'debug_review' = 'hint'
  ): { reply: string; followUpQuestion: string; hintOnly: boolean } {
    const msg = studentMessage.toLowerCase();

    if (msg.includes('solution') || msg.includes('give me code') || msg.includes('write the code')) {
      return {
        reply: "As your Socratic mentor, I won't simply write the code for you — that creates tutorial dependence and won't help you in a live technical interview! Let's think about the invariant first: What is the input type and what must hold true after each step?",
        followUpQuestion: "If you have an array of N items and need to find a pair summing to target T, what data structure lets you check if (T - current) was already seen in O(1) time?",
        hintOnly: true
      };
    }

    if (msg.includes('deadlock') || msg.includes('mutex') || msg.includes('concurrency')) {
      return {
        reply: "A deadlock occurs when two or more threads are permanently blocked, each holding a resource the other needs. Remember the Coffman conditions: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.",
        followUpQuestion: "If you acquire Lock A then Lock B in Thread 1, what happens if Thread 2 acquires Lock B then Lock A? How can enforcing a strict global lock acquisition order break the circular wait?",
        hintOnly: false
      };
    }

    return {
      reply: "Great engineering intuition starts with isolating constraints. Before coding, write out: (1) Expected Input (2) Expected Output (3) Edge Cases (Empty inputs, single elements, overflow) (4) Target Complexity.",
      followUpQuestion: "What is your target time and space complexity budget for this problem?",
      hintOnly: true
    };
  }

  /**
   * 12. Viva Voce Architecture Defense Evaluator (Preserved)
   */
  public static evaluateVivaDefence(
    projectTitle: string,
    questionsAndAnswers: { question: string; studentAnswer: string }[]
  ) {
    const evaluations = questionsAndAnswers.map(qa => {
      const len = qa.studentAnswer.trim().split(/\s+/).length;
      const ansLower = qa.studentAnswer.toLowerCase();
      let score = 65;

      if (len > 25) score += 15;
      if (ansLower.includes('concurrency') || ansLower.includes('latency') || ansLower.includes('scale') || ansLower.includes('trade-off')) score += 15;

      return {
        question: qa.question,
        studentAnswer: qa.studentAnswer,
        evaluation: score >= 80
          ? 'Strong technical justification articulating architectural trade-offs.'
          : 'Acceptable response, but consider explaining failure modes and circuit-breaker fallbacks.',
        score: Math.min(95, score)
      };
    });

    const avgScore = Math.round(evaluations.reduce((acc, e) => acc + e.score, 0) / evaluations.length);

    return {
      score: avgScore,
      feedback: avgScore >= 80
        ? `Impressive defense of ${projectTitle}. You articulated concurrency and storage decisions with clarity.`
        : `Demonstrated foundational knowledge on ${projectTitle}, but review failover recovery mechanisms.`,
      verifiedBadge: avgScore >= 75,
      defenceQuestions: evaluations,
      evaluatedAt: new Date().toISOString()
    };
  }

  /**
   * 13. ScamShield™ Analyzer (Preserved)
   */
  public static analyzeOfferForScam(content: string) {
    const lower = content.toLowerCase();
    const redFlags: string[] = [];
    const safePoints: string[] = [];
    let riskScore = 15;

    if (lower.includes('registration fee') || lower.includes('security deposit') || lower.includes('pay') || lower.includes('training fee')) {
      redFlags.push('Demands upfront payment for registration, training, or laptop security.');
      riskScore += 45;
    }

    if (lower.includes('telegram') || lower.includes('whatsapp') || lower.includes('gmail.com') || lower.includes('yahoo.com')) {
      redFlags.push('Recruiter contacting via informal messenger or generic personal email domain (Gmail/Yahoo).');
      riskScore += 25;
    }

    if (lower.includes('guaranteed placement') || lower.includes('100% job guarantee') || lower.includes('no interview needed')) {
      redFlags.push('Promises 100% guaranteed placement or bypass of technical evaluation.');
      riskScore += 20;
    }

    if (lower.includes('official offer letter') && (lower.includes('provident fund') || lower.includes('health insurance') || lower.includes('stipend provided'))) {
      safePoints.push('Mentions formal employment benefits and clear role description.');
    }

    const finalScore = Math.min(98, Math.max(5, riskScore));
    const riskLevel = finalScore >= 70 ? 'CRITICAL' : finalScore >= 40 ? 'HIGH' : finalScore >= 25 ? 'MEDIUM' : 'LOW';

    return {
      riskScore: finalScore,
      riskLevel,
      redFlags,
      safePoints,
      questionsToAsk: [
        'Will I receive an official company email address with a verified corporate domain?',
        'Does the offer require any deduction from stipend or upfront monetary deposit?',
        'Can I review the formal internship agreement before signing?'
      ],
      recommendedAction: finalScore >= 70
        ? 'DO NOT PAY ANY MONEY. Legitimate companies never charge students for job offers or training.'
        : 'Proceed with normal verification through official company portal and LinkedIn HR verification.',
      analysedAt: new Date().toISOString()
    };
  }

  /**
   * 14. Compatibility & Legacy Helpers
   */
  public static askTutor(params: { message: string; mode?: string; careerTitle?: string; student?: StudentProfile }) {
    const res = this.socraticResponse(params.message, (params.mode as any) || 'hint');
    return {
      ...res,
      careerTitle: params.careerTitle || 'Software Engineering',
      timestamp: new Date().toISOString()
    };
  }

  public static evaluateViva(project: { title: string }, qaPairs: { question: string; studentAnswer: string }[]) {
    return this.evaluateVivaDefence(project.title, qaPairs);
  }

  public static auditScamThreat(content: string, type: string = 'offer_letter') {
    return this.analyzeOfferForScam(content);
  }

  public static analyzeResumeAts(resume: ResumeData, career: CareerPath) {
    const sectionAnalysis = this.analyzeResumeSectionBySection(resume, career.title);
    return {
      score: sectionAnalysis.overallScore,
      overallScore: sectionAnalysis.overallScore,
      atsReadabilityScore: sectionAnalysis.atsReadabilityScore,
      matchPercentage: sectionAnalysis.overallScore,
      targetRole: career.title,
      summary: sectionAnalysis.verdict,
      keywordMatches: sectionAnalysis.keywordMatches,
      missingKeywords: sectionAnalysis.missingKeywords,
      sectionDiagnostics: sectionAnalysis.diagnostics,
      bulletCritiques: sectionAnalysis.diagnostics.map(d => ({
        original: d.originalContent,
        critique: d.whyProblematic,
        suggestedRewrite: d.exampleRewrite
      }))
    };
  }

  public static generateRoadmap(student: StudentProfile, careerId: string): RoadmapTask[] {
    const gaps = this.analyzeSkillGaps(student, careerId);
    const criticalGaps = gaps.filter(g => g.gapPriority === 'critical' || g.gapPriority === 'high');
    const targetCareer = CAREER_PATHS.find(c => c.id === careerId) || CAREER_PATHS[0];

    const tasks: RoadmapTask[] = [
      {
        id: `tsk_${Date.now()}_1`,
        phaseId: 'phase_1',
        phaseTitle: 'Phase 1: Deep Core Fundamentals & Complexity',
        title: `Master ${criticalGaps[0]?.skill || 'Core Operating Systems & Memory'}`,
        objective: 'Build rigorous mental models for concurrency, memory barriers, and asymptotic analysis.',
        explanation: 'Academic courses teach theory on paper, but production environments require understanding OS primitives and cache line alignment.',
        estimatedHours: 12,
        difficulty: 'medium',
        practicalActivity: 'Solve algorithmic and concurrency challenges in the Coding Lab.',
        completionCriteria: 'Pass unit test suites with zero memory leaks and sub-10ms latency.',
        status: 'in_progress',
        xpReward: 150,
        unlockedAt: new Date().toISOString(),
        resources: [
          { title: 'Operating Systems: Three Easy Pieces', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', type: 'book', isFree: true }
        ]
      },
      {
        id: `tsk_${Date.now()}_2`,
        phaseId: 'phase_2',
        phaseTitle: 'Phase 2: Scalable Architecture & Data Modeling',
        title: `Design Scalable Storage with ${criticalGaps[1]?.skill || 'Database Systems & Indexes'}`,
        objective: 'Implement relational and cache access patterns with B-Trees and token bucket algorithms.',
        explanation: 'High-scale services depend on predictable disk I/O and idempotent mutations under distributed failure modes.',
        estimatedHours: 16,
        difficulty: 'hard',
        practicalActivity: 'Implement an idempotent order processor with atomic rollback in Project Studio.',
        completionCriteria: 'Verify zero duplicate entries under 100 concurrent simulated requests.',
        status: 'pending',
        xpReward: 200,
        resources: [
          { title: 'Designing Data-Intensive Applications', url: 'https://dataintensive.net/', type: 'book', isFree: false }
        ]
      },
      {
        id: `tsk_${Date.now()}_3`,
        phaseId: 'phase_3',
        phaseTitle: 'Phase 3: Production Capstone & Architecture Defense',
        title: `Capstone Build: ${targetCareer.title} Proof of Work`,
        objective: 'Construct full-lifecycle production software with automated CI/CD and telemetry.',
        explanation: 'Proof of work beats paper credentials. A running service with public repo and benchmark data proves your ability to ship.',
        estimatedHours: 24,
        difficulty: 'hard',
        practicalActivity: 'Defend architecture in AI Viva Voce and earn verified badge stamp.',
        completionCriteria: 'Score >= 75 in oral architecture viva evaluation.',
        status: 'pending',
        xpReward: 350,
        resources: [
          { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'github', isFree: true }
        ]
      }
    ];

    return tasks;
  }

  public static simulatePathway(student: StudentProfile, targetPathId: string, alternativePathId?: string) {
    const primary = CAREER_PATHS.find(c => c.id === targetPathId) || CAREER_PATHS[0];
    const alt = CAREER_PATHS.find(c => c.id === alternativePathId) || CAREER_PATHS[1];

    const pRecs = this.recommendCareers(student).rankedCareers;
    const pScore = pRecs.find(r => r.career.id === primary.id)?.matchPercentage || 70;
    const aScore = pRecs.find(r => r.career.id === alt.id)?.matchPercentage || 60;

    const primarySkills = new Set(primary.requiredSkills.map(s => s.name.toLowerCase()));
    const transferableSkills = alt.requiredSkills
      .filter(s => primarySkills.has(s.name.toLowerCase()))
      .map(s => s.name);
    const newSkillsNeeded = alt.requiredSkills
      .filter(s => !primarySkills.has(s.name.toLowerCase()))
      .map(s => s.name);

    return {
      studentId: student.id,
      timestamp: new Date().toISOString(),
      transferableSkills: transferableSkills.length ? transferableSkills : ['Git / GitHub', 'System Architecture Fundamentals', 'Problem Solving'],
      newSkillsNeeded: newSkillsNeeded.length ? newSkillsNeeded : ['PyTorch / JAX', 'Linear Algebra & Calculus', 'Vector Databases'],
      primaryPath: {
        career: primary,
        readinessScore: pScore,
        estimatedTimeToEmployabilityMonths: Math.max(2, Math.round((100 - pScore) / 10)),
        milestones: [
          { month: 1, focus: 'CS Core & Algorithmic Rigor', hoursNeeded: 40 },
          { month: 2, focus: 'Architecture Capstone & Testing', hoursNeeded: 50 },
          { month: 3, focus: 'Mock Interviews & Company Prep', hoursNeeded: 35 }
        ],
        marketOutlook: `${primary.marketDemandRating || 9}/10 Market Demand Index`,
        medianStartingSalary: primary.approxSalaryRange ? `${primary.approxSalaryRange.fresherMin} - ${primary.approxSalaryRange.fresherMax}` : '₹8-16 LPA'
      },
      alternativePath: {
        career: alt,
        readinessScore: aScore,
        estimatedTimeToEmployabilityMonths: Math.max(3, Math.round((100 - aScore) / 10)),
        milestones: [
          { month: 1, focus: 'Domain Mathematics & Tooling', hoursNeeded: 45 },
          { month: 2, focus: 'Applied Pipelines & Data Modeling', hoursNeeded: 55 },
          { month: 3, focus: 'Research Papers & Capstone Defense', hoursNeeded: 40 }
        ],
        marketOutlook: `${alt.marketDemandRating || 8}/10 Market Demand Index`,
        medianStartingSalary: alt.approxSalaryRange ? `${alt.approxSalaryRange.fresherMin} - ${alt.approxSalaryRange.fresherMax}` : '₹7-14 LPA'
      },
      strategicRecommendation: pScore >= aScore
        ? `Focus primary effort on ${primary.title} (current alignment ${pScore}%). Retain ${alt.title} as a secondary adjacent elective.`
        : `Consider pivoting toward ${alt.title} as your demonstrated skill profile provides smoother friction transition.`
    };
  }

  // =========================================================================
  // 13. CONVERSATIONAL CAREER GUIDE ONBOARDING ENGINE
  // =========================================================================

  public static getOnboardingQuestions(): {
    dimension: OnboardingDimension;
    prompt: string;
    options: string[];
    hint: string;
  }[] {
    return [
      // Dimension A: Personal & Educational Background
      {
        dimension: 'education',
        prompt: "Hello! I'm your AI Career Guide. Before recommending a career path, I'd like to understand you, your interests, your strengths and what you want to achieve.\n\nTo begin: What are you currently studying, and which year or semester are you in?",
        options: [
          '1st Year (Freshman / B.Tech / B.E)',
          '2nd Year (Sophomore)',
          '3rd Year (Pre-final Year)',
          'Final Year (Graduating Soon)',
          "Master's / Postgraduate",
          'Self-Taught / Non-Traditional'
        ],
        hint: 'Select your current academic stage or type your exact degree.'
      },
      {
        dimension: 'education',
        prompt: 'What is your branch or academic discipline, and which subjects or topics do you genuinely enjoy the most?',
        options: [
          'Computer Science & Engineering (CSE / IT)',
          'Electronics & Communication (ECE / EEE)',
          'Mechanical / Mechatronics / Robotics',
          'Data Science & Artificial Intelligence',
          'Electrical / Instrumentation',
          'Civil / Chemical / Other Sciences'
        ],
        hint: 'Tell me your branch and any favorite subjects like Algorithms, Circuits, or Physics.'
      },

      // Dimension B: Interests and Preferences
      {
        dimension: 'interests',
        prompt: 'When you imagine yourself building technology or working in industry, which areas genuinely spark your curiosity the most?',
        options: [
          'Backend Systems, Concurrency & High-Scale APIs',
          'Modern Frontend & Interactive User Experiences',
          'Machine Learning, LLMs & AI Data Systems',
          'Robotics, Embedded Firmware & Hardware IoT',
          'Data Engineering, Distributed Databases & Cloud Ops',
          'Product Management, Architecture & System Design'
        ],
        hint: 'What kind of systems make you curious to look under the hood?'
      },
      {
        dimension: 'interests',
        prompt: 'What kind of day-to-day activities genuinely energize you rather than drain you?',
        options: [
          'Solving tough algorithmic logic and data structure puzzles',
          'Building full-stack products that real people use',
          'Tinkering with hardware components, sensors and microcontrollers',
          'Designing clean UI/UX, animations and visual designs',
          'Optimizing queries, indexing databases and profiling performance',
          'Conducting academic literature research and mathematical analysis'
        ],
        hint: 'Think about what you enjoy doing when nobody is grading you.'
      },

      // Dimension C: Existing Skills
      {
        dimension: 'skills',
        prompt: 'What programming languages or technical tools have you already worked with (even at a beginner or academic level)?',
        options: [
          'Python',
          'JavaScript / TypeScript',
          'C / C++',
          'Java',
          'Go (Golang)',
          'SQL / Relational Databases',
          'HTML & CSS',
          'Complete beginner — starting from zero'
        ],
        hint: 'Pick your familiar languages or type any other frameworks you have explored.'
      },
      {
        dimension: 'skills',
        prompt: 'Technical ability is only half the picture. What do you consider your strongest non-technical strengths?',
        options: [
          'Fast independent learner with deep curiosity',
          'Strong analytical reasoning and root-cause debugging',
          'Clear written and verbal communication',
          'High empathy and team collaboration in hackathons',
          'Tenacity and resilience when hitting roadblocks'
        ],
        hint: 'What unique personal traits give you an edge?'
      },

      // Dimension D: Experience
      {
        dimension: 'experience',
        prompt: 'What kind of practical projects, hackathons, or hands-on experiences have you completed so far?',
        options: [
          'College lab assignments & course mini-projects',
          'Personal side projects hosted on GitHub',
          'Competed in hackathons or competitive programming',
          'Past internship or freelance client deliverables',
          'No practical projects yet — looking to build my very first one!'
        ],
        hint: 'Share links to GitHub repos or brief project ideas if you have them.'
      },

      // Dimension E: Career Goals
      {
        dimension: 'goals',
        prompt: 'What is your immediate primary career milestone right now?',
        options: [
          'Targeting on-campus placements in tier-1 product companies',
          'Landing a high-growth software engineering internship',
          'Joining an ambitious early-stage tech startup',
          'Pursuing higher studies (MS / M.Tech in US, Germany or India)',
          'Building independent software products / freelancing'
        ],
        hint: 'What outcome matters most to you in the next 6-12 months?'
      },
      {
        dimension: 'goals',
        prompt: 'Which types of companies or environments excite you most to work in?',
        options: [
          'Top Tier Product Companies (Google, Microsoft, Amazon, Uber)',
          'High-Growth Fast-Paced Startups (Series A to Unicorn)',
          'Deep-Tech, Systems, Robotics & Hardware Firms',
          'Global IT Consultancies & Enterprise Leaders',
          'Research Labs, Academia & Open-Source Foundations'
        ],
        hint: 'Do you prefer big-tech scale, startup velocity, or deep research?'
      },

      // Dimension F: Future Aspirations
      {
        dimension: 'aspirations',
        prompt: 'Where do you see yourself in 2 to 3 years, and what is your biggest concern or obstacle about getting there?',
        options: [
          'L2/Mid-level Software Engineer (Concern: System design & tough interviews)',
          'AI / ML Specialist (Concern: Math rigor & production experience)',
          'Core Hardware / Robotics Engineer (Concern: Industry access & lab gear)',
          'Enrolled in a top MS/PhD program abroad (Concern: GRE/CGPA & SOP)',
          'Founding my own software startup (Concern: Distribution & product-market fit)'
        ],
        hint: 'Being honest about your doubts helps the AI craft realistic guardrails.'
      },
      {
        dimension: 'aspirations',
        prompt: 'To finalize your blueprint: How many hours per week can you realistically commit to hands-on skill development alongside college classes?',
        options: [
          '5 - 8 hours / week (Consistent & Sustainable)',
          '10 - 15 hours / week (Focused Career Acceleration)',
          '20+ hours / week (High-Intensity Sprint)'
        ],
        hint: 'We will calibrate your milestone deadlines to this exact schedule.'
      }
    ];
  }

  public static startOnboardingSession(sessionId?: string, studentId?: string): OnboardingSession {
    const questions = this.getOnboardingQuestions();
    const sid = sessionId || 'onb_' + Math.random().toString(36).substring(2, 9);
    const firstQ = questions[0];

    const initialTurn: OnboardingTurn = {
      id: 'turn_0',
      sender: 'astra',
      text: firstQ.prompt,
      timestamp: new Date().toISOString(),
      dimension: firstQ.dimension,
      questionIndex: 0,
      options: firstQ.options
    };

    return {
      sessionId: sid,
      studentId: studentId || 'std_new',
      currentDimension: firstQ.dimension,
      questionIndex: 0,
      totalQuestions: questions.length,
      turns: [initialTurn],
      candidateBuffer: {},
      isComplete: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  public static processOnboardingTurn(
    session: OnboardingSession,
    answerText: string,
    selectedOption?: string,
    isSkipped?: boolean
  ): OnboardingSession {
    const questions = this.getOnboardingQuestions();
    const currentIndex = session.questionIndex;
    const currentQ = questions[currentIndex] || questions[0];

    // 1. Record student turn
    const studentDisplayText = isSkipped
      ? '*(Skipped this question)*'
      : selectedOption
        ? (answerText && answerText !== selectedOption ? `${selectedOption} — ${answerText}` : selectedOption)
        : answerText;

    const studentTurn: OnboardingTurn = {
      id: `turn_std_${Date.now()}`,
      sender: 'student',
      text: studentDisplayText,
      timestamp: new Date().toISOString(),
      dimension: currentQ.dimension,
      questionIndex: currentIndex,
      selectedOption,
      isSkipped
    };

    session.turns.push(studentTurn);

    // 2. Synthesize & extract facts into CandidateBuffer
    const combinedAnswer = `${selectedOption || ''} ${answerText || ''}`.trim();
    if (!isSkipped && combinedAnswer) {
      this.extractCandidateBuffer(session.candidateBuffer, currentIndex, combinedAnswer);
    }

    // 3. Determine next question or finalize
    const nextIndex = currentIndex + 1;

    if (nextIndex < questions.length) {
      session.questionIndex = nextIndex;
      const nextQ = questions[nextIndex];
      session.currentDimension = nextQ.dimension;

      // Generate a dynamic conversational acknowledging prefix from Astra
      const acknowledgement = this.generateAstraAcknowledgement(currentIndex, session.candidateBuffer, combinedAnswer, isSkipped);
      const promptWithAck = `${acknowledgement}\n\n${nextQ.prompt}`;

      const nextAstraTurn: OnboardingTurn = {
        id: `turn_ast_${Date.now()}`,
        sender: 'astra',
        text: promptWithAck,
        timestamp: new Date().toISOString(),
        dimension: nextQ.dimension,
        questionIndex: nextIndex,
        options: nextQ.options
      };

      session.turns.push(nextAstraTurn);
    } else {
      // Completed all 11 diagnostic dimensions!
      session.isComplete = true;
      session.currentDimension = 'completed';
      session.questionIndex = questions.length;

      // Generate full personalized Career Recommendation Report
      session.synthesizedReport = this.generatePersonalizedCareerReport(session.candidateBuffer);

      const completionTurn: OnboardingTurn = {
        id: `turn_ast_complete`,
        sender: 'astra',
        text: `✨ **Analysis Complete!** I have synthesized your educational background, natural interests, existing toolkit, and target milestones into an actionable Career Intelligence Blueprint.\n\nTake a look at your personalized diagnostic report below. When you're ready, click **"Enter Career Workspace"** to load your tailored tracks!`,
        timestamp: new Date().toISOString(),
        dimension: 'aspirations',
        questionIndex: 11
      };

      session.turns.push(completionTurn);
    }

    session.updatedAt = new Date().toISOString();
    return session;
  }

  private static extractCandidateBuffer(buffer: CandidateBuffer, questionIndex: number, text: string) {
    const lower = text.toLowerCase();
    switch (questionIndex) {
      case 0:
        buffer.yearOrSemester = text;
        if (lower.includes('1st') || lower.includes('freshman')) buffer.educationLevel = '1st Year Undergraduate';
        else if (lower.includes('2nd') || lower.includes('sophomore')) buffer.educationLevel = '2nd Year Undergraduate';
        else if (lower.includes('3rd') || lower.includes('pre-final')) buffer.educationLevel = '3rd Year Undergraduate';
        else if (lower.includes('final') || lower.includes('4th')) buffer.educationLevel = 'Final Year Undergraduate';
        else if (lower.includes('master')) buffer.educationLevel = 'Postgraduate';
        else buffer.educationLevel = 'Undergraduate';
        break;

      case 1:
        buffer.branch = text;
        if (lower.includes('computer') || lower.includes('cse') || lower.includes('it')) {
          buffer.branch = 'Computer Science & Engineering';
        } else if (lower.includes('electronic') || lower.includes('ece')) {
          buffer.branch = 'Electronics & Communication';
        } else if (lower.includes('mech')) {
          buffer.branch = 'Mechanical & Mechatronics';
        } else if (lower.includes('data')) {
          buffer.branch = 'Data Science & AI';
        }
        buffer.favoriteSubjects = [text];
        break;

      case 2:
        buffer.coreInterests = buffer.coreInterests || [];
        buffer.coreInterests.push(text);
        break;

      case 3:
        buffer.enjoyedActivities = buffer.enjoyedActivities || [];
        buffer.enjoyedActivities.push(text);
        break;

      case 4:
        buffer.knownLanguages = buffer.knownLanguages || [];
        const langMatches = ['Python', 'JavaScript', 'TypeScript', 'C++', 'C', 'Java', 'Go', 'SQL', 'HTML', 'CSS'];
        langMatches.forEach(lang => {
          if (lower.includes(lang.toLowerCase())) {
            if (!buffer.knownLanguages!.includes(lang)) buffer.knownLanguages!.push(lang);
          }
        });
        if (buffer.knownLanguages.length === 0 && !lower.includes('none') && !lower.includes('beginner')) {
          buffer.knownLanguages.push(text);
        }
        break;

      case 5:
        buffer.nonTechnicalStrengths = buffer.nonTechnicalStrengths || [];
        buffer.nonTechnicalStrengths.push(text);
        break;

      case 6:
        buffer.projectsSummary = text;
        break;

      case 7:
        buffer.careerTarget = text;
        break;

      case 8:
        buffer.targetCompanyTypes = buffer.targetCompanyTypes || [];
        buffer.targetCompanyTypes.push(text);
        break;

      case 9:
        buffer.twoToThreeYearVision = text;
        if (text.includes('Concern:')) {
          buffer.biggestCareerConcern = text.split('Concern:')[1].replace(')', '').trim();
        } else {
          buffer.biggestCareerConcern = text;
        }
        break;

      case 10:
        if (lower.includes('20+')) buffer.weeklyCommitmentHours = 20;
        else if (lower.includes('10 - 15') || lower.includes('10') || lower.includes('15')) buffer.weeklyCommitmentHours = 12;
        else buffer.weeklyCommitmentHours = 7;
        break;
    }
  }

  private static generateAstraAcknowledgement(
    prevIndex: number,
    buffer: CandidateBuffer,
    prevAnswer: string,
    skipped?: boolean
  ): string {
    if (skipped) {
      return "No worries at all! We'll keep exploring smoothly.";
    }

    switch (prevIndex) {
      case 0:
        return `Understood! ${buffer.educationLevel || 'Being at this stage'} gives you a distinct strategic timeline to build genuine competence.`;
      case 1:
        return `Got it. With your background in ${buffer.branch || 'engineering'}, having a solid mathematical and technical foundation will serve you well.`;
      case 2:
        return 'Fascinating choice. That space is expanding rapidly with tremendous demand for engineers who truly understand underlying fundamentals.';
      case 3:
        return 'That natural inclination makes a big difference. When you align your daily practice with what energizes you, consistency becomes effortless.';
      case 4:
        const langs = (buffer.knownLanguages || []).join(', ');
        return langs
          ? `Great toolkit foundation! Early familiarity with ${langs} provides a strong base to tackle real-world architecture.`
          : 'Understood. Everyone starts from zero, and our sandboxed labs are built specifically to forge syntax into second nature.';
      case 5:
        return 'Spot on. In engineering leadership and technical interviews, these exact qualities distinguish high-caliber problem solvers.';
      case 6:
        return 'Practical evidence is everything. Employers care infinitely more about code you can defend than passive certificates.';
      case 7:
        return 'A clear target anchors your learning roadmap so you spend zero time on tangential, irrelevant tutorials.';
      case 8:
        return 'Excellent. Different company tiers demand different interview bars, so we will calibrate your mock interviews accordingly.';
      case 9:
        return 'That is a very common concern among ambitious students, and one we will systematically dismantle with verifiable proof-of-work.';
      default:
        return 'Noted!';
    }
  }

  public static generatePersonalizedCareerReport(buffer: CandidateBuffer): CareerRecommendationReport {
    const branchLower = (buffer.branch || '').toLowerCase();
    const interestsLower = (buffer.coreInterests || []).join(' ').toLowerCase();
    const hours = buffer.weeklyCommitmentHours || 10;

    // Determine primary matching career
    let primaryCareerId = 'backend_developer';
    let suitability = 'Backend Systems Engineering aligns with your passion for concurrency, distributed data storage, and low-latency API architecture.';

    if (interestsLower.includes('robotics') || interestsLower.includes('hardware') || branchLower.includes('mech') || branchLower.includes('electronic')) {
      primaryCareerId = 'robotics_engineer';
      suitability = `Given your interest in physical systems and ${buffer.branch || 'engineering'}, Robotics & Embedded Systems lets you bridge software controls directly with microcontrollers and actuators.`;
    } else if (interestsLower.includes('ai') || interestsLower.includes('machine learning') || interestsLower.includes('llm') || branchLower.includes('data')) {
      primaryCareerId = 'ai_engineer';
      suitability = 'AI & Data Systems Engineering allows you to build applied LLM orchestration pipelines, vector embeddings, and production-ready inference endpoints.';
    } else if (buffer.careerTarget && buffer.careerTarget.toLowerCase().includes('higher')) {
      primaryCareerId = 'research_engineer';
      suitability = 'Research & Systems Engineering focuses on academic rigor, formal algorithm analysis, and publication-ready benchmarking suitable for MS/PhD targets.';
    }

    const primaryCareer = CAREER_PATHS.find(c => c.id === primaryCareerId) || CAREER_PATHS[0];
    const secondaryCareer = CAREER_PATHS.find(c => c.id !== primaryCareerId) || CAREER_PATHS[1];

    const recommendedCareers = [
      {
        careerId: primaryCareer.id,
        title: primaryCareer.title,
        matchScore: 94,
        suitabilityRationale: suitability,
        startingSalary: primaryCareer.approxSalaryRange
          ? `${primaryCareer.approxSalaryRange.fresherMin} – ${primaryCareer.approxSalaryRange.fresherMax} (${primaryCareer.approxSalaryRange.currency})`
          : '₹8L – ₹22L / yr',
        criticalGapsToBridge: primaryCareer.requiredSkills.slice(0, 3).map(s => s.name),
        difficultyLevel: 'Intermediate to Advanced',
        requiredSkills: primaryCareer.requiredSkills.map(s => ({ name: s.name, importance: s.importance })),
        relevantIndustries: ['High-Throughput Cloud Tech', 'FinTech & Payments', 'Distributed Infrastructure'],
        placementTimeline: 'Typically recruits during 7th semester campus & off-campus cycles (Aug - Nov).'
      },
      {
        careerId: secondaryCareer.id,
        title: secondaryCareer.title,
        matchScore: 82,
        suitabilityRationale: `A high-potential adjacent track that leverages your problem-solving foundations while offering rich cross-functional opportunities in ${secondaryCareer.category.replace(/_/g, ' ')}.`,
        startingSalary: secondaryCareer.approxSalaryRange
          ? `${secondaryCareer.approxSalaryRange.fresherMin} – ${secondaryCareer.approxSalaryRange.fresherMax} (${secondaryCareer.approxSalaryRange.currency})`
          : '₹7L – ₹18L / yr',
        criticalGapsToBridge: secondaryCareer.requiredSkills.slice(0, 3).map(s => s.name),
        difficultyLevel: 'Moderate',
        requiredSkills: secondaryCareer.requiredSkills.map(s => ({ name: s.name, importance: s.importance })),
        relevantIndustries: ['AI Platform Systems', 'Autonomous Vehicles', 'Enterprise Software'],
        placementTimeline: 'Year-round technical hiring with high winter/spring internship conversion.'
      }
    ];

    const weeklySched = [
      `Mon & Tue: 2h Core Systems Fundamentals & Concurrency in OS Lab`,
      `Wed & Thu: 2h Sandboxed DSA & Algorithmic Problem Solving`,
      `Fri: 2h Capstone Architecture & Docker/Git Tooling`,
      `Sat & Sun: 3-4h Hands-on Project Implementation & AI Viva Voce Defense`
    ];

    const dailyFocus = [
      'Day 1: Theory to Code: Process synchronization race conditions',
      'Day 2: Space/Time Complexity benchmarking in sandboxed runner',
      'Day 3: Distributed Redis caching & atomic Lua executions',
      'Day 4: Oral defense viva preparation for architecture decisions'
    ];

    return {
      studentSummary: {
        educationStage: buffer.educationLevel || buffer.yearOrSemester || 'Undergraduate Student',
        branchAndFocus: buffer.branch || 'Computer Engineering / Technology',
        identifiedStrengths: buffer.nonTechnicalStrengths?.length
          ? buffer.nonTechnicalStrengths
          : ['Fast independent learner', 'Deep analytical debugging'],
        coreInterests: buffer.coreInterests?.length
          ? buffer.coreInterests
          : ['High-throughput backend microservices', 'Distributed concurrency'],
        weeklyDedication: hours,
        primaryConcernResolved: buffer.biggestCareerConcern || 'Bridging academic theory with real-world production expectations'
      },
      identifiedInterests: buffer.coreInterests?.length
        ? buffer.coreInterests
        : ['Backend Systems & Concurrency', 'Algorithmic Problem Solving'],
      existingSkills: {
        technical: buffer.knownLanguages?.length ? buffer.knownLanguages : ['Python Basics', 'Foundational Logic'],
        nonTechnical: buffer.nonTechnicalStrengths?.length
          ? buffer.nonTechnicalStrengths
          : ['Tenacity under pressure', 'Independent research grit']
      },
      strengthsAndWeaknesses: {
        strengths: [
          `Clear affinity for ${buffer.branch || 'technical systems'}`,
          `Realistic commitment baseline of ${hours} hours/week`,
          'Willingness to build authentic proof of work rather than tutorial cloning'
        ],
        weaknesses: [
          'Theoretical campus syllabi lack production concurrency & low-latency execution',
          'Absence of cryptographically verifiable project evidence for recruiter audits'
        ]
      },
      recommendedCareers,
      skillGapsAnalysis: [
        {
          skill: primaryCareer.requiredSkills[0]?.name || 'Distributed Concurrency',
          impact: 'Critical for passing Tier-1 technical bar and preventing production deadlock',
          remedy: 'Practice Bank Balance Race Condition in the Sandboxed Debugging Arena'
        },
        {
          skill: primaryCareer.requiredSkills[1]?.name || 'Database Indexing & Query Tuning',
          impact: 'Eliminates slow table scans and high p99 latencies under load',
          remedy: 'Use the Database B-Tree visual simulator to inspect index lookups'
        }
      ],
      targetCompaniesAndTiers: [
        {
          tier: 'Tier-1 Product Tech',
          companies: ['Google', 'Microsoft', 'Amazon', 'Uber'],
          interviewFocus: 'DSA mastery, process concurrency, clean modular architecture'
        },
        {
          tier: 'High-Growth Tech Startups',
          companies: ['Razorpay', 'Postman', 'Zepto', 'CRED'],
          interviewFocus: 'Fast feature velocity, Redis caching, Docker containerization'
        }
      ],
      internshipAndOpportunities: [
        {
          title: `${primaryCareer.title} Summer Intern`,
          type: 'Summer Internship',
          stipendOrSalary: '₹45,000 – ₹1,20,000 / month',
          requirement: 'Pass algorithmic screening and defend 1 end-to-end production project'
        },
        {
          title: 'Associate Systems Engineer (New Grad)',
          type: 'Full-Time Campus / Off-Campus',
          stipendOrSalary: '₹12,00,000 – ₹24,00,000 / year',
          requirement: 'Proven understanding of distributed systems and zero-hallucination code audit'
        }
      ],
      higherEducationOptions: [
        {
          path: 'MS in Computer Science / Systems (US / Germany)',
          suitability: buffer.careerTarget?.toLowerCase().includes('higher') ? 'Primary Target' : 'Secondary Alternative',
          recommendedGateOrGre: 'GRE 320+ or GATE Score 650+ with emphasis on published technical papers'
        }
      ],
      personalizedRoadmap: [
        {
          phase: 'Phase 1: Foundations',
          title: 'CS Rigor & Concurrency Mastery',
          durationWeeks: Math.max(3, Math.round(30 / hours)),
          milestones: [
            'Process Synchronization & Deadlock Coffman conditions',
            'Time & Space Complexity budgets in V8 Sandbox',
            'Memory management & pointer discipline'
          ],
          syllabusDetails: ['Operating Systems CPU Scheduling', 'Mutual Exclusion Locks', 'TCP 3-Way Handshake']
        },
        {
          phase: 'Phase 2: Production Tooling',
          title: 'Industry Toolchains & High-Availability APIs',
          durationWeeks: Math.max(4, Math.round(40 / hours)),
          milestones: [
            'Git interactive rebase & conflict resolution',
            'Multi-stage Docker builds & minimal alpine images',
            'Relational database indexing & EXPLAIN query plans'
          ],
          syllabusDetails: ['Docker Multi-Stage Build Stages', 'Git Cherry-Pick & Interactive Rebase', 'B-Tree Indexing']
        },
        {
          phase: 'Phase 3: Proof of Work',
          title: 'Production Capstone & AI Viva Voce Defense',
          durationWeeks: Math.max(4, Math.round(45 / hours)),
          milestones: [
            'Distributed Token Bucket Rate Limiter with Redis Lua scripts',
            '10,000 req/sec stress testing and p99 latency logging',
            'AI Architecture Defense Viva to prove genuine authorship'
          ],
          syllabusDetails: ['Atomic Redis Operations', 'Latency Percentiles under Stress', 'Socratic Architecture Viva']
        },
        {
          phase: 'Phase 4: Launchpad',
          title: 'Cryptographic Skill Passport & Interview Coaching',
          durationWeeks: Math.max(2, Math.round(20 / hours)),
          milestones: [
            'Cryptographic hashing of project artifacts into Skill Passport',
            'Action-verb quantified ATS resume compilation',
            'STAR-method mock interview simulation with AI Coach'
          ],
          syllabusDetails: ['SHA-256 Badge Verification', 'STAR Scenario Articulation', 'Fraud Offer Letter Detection']
        }
      ],
      actionPlan: {
        weeklySchedule: weeklySched,
        dailyFocusPlan: dailyFocus,
        firstImmediateAction: `Launch your personalized syllabus roadmap for ${primaryCareer.title} and verify your first skill badge.`
      },
      recommendedProjects: [
        {
          title: 'High-Throughput Rate Limiting Reverse Proxy',
          techStack: ['Go / Node.js', 'Redis', 'Docker', 'Prometheus'],
          architecturalScope: 'Token bucket and sliding window rate limiter enforcing sub-2ms throttling per IP',
          vivaDefenseKeyQuestion: 'Why execute atomic Redis Lua scripts instead of standard GET followed by SET?'
        },
        {
          title: 'V8 Sandboxed Code Execution Engine',
          techStack: ['TypeScript', 'Web Workers', 'Isolation Sandboxes'],
          architecturalScope: 'Safely runs untrusted user code with hard time budgets and memory heap caps',
          vivaDefenseKeyQuestion: 'How does worker termination prevent infinite while loops from locking the thread?'
        }
      ],
      careerReadinessScore: {
        score: 68,
        rating: 'Developing Competence (Target: 85+ for Tier-1)',
        summary: `Your ${buffer.branch || 'engineering'} mindset and curiosity provide a robust anchor. Bridging the ${primaryCareer.title} skill gaps over the next 12 weeks will elevate you into top-percentile hiring contention.`
      }
    };
  }

  public static applyOnboardingToStudent(
    session: OnboardingSession,
    currentStudent: StudentProfile
  ): StudentProfile {
    const buffer = session.candidateBuffer;
    const report = session.synthesizedReport || this.generatePersonalizedCareerReport(buffer);

    const targetCareerId = report.recommendedCareers[0]?.careerId || 'backend_developer';

    // Merge skills
    const newSkills = [...currentStudent.skills];
    if (buffer.knownLanguages && buffer.knownLanguages.length > 0) {
      buffer.knownLanguages.forEach((lang, idx) => {
        const exists = newSkills.find(s => s.name.toLowerCase() === lang.toLowerCase());
        if (!exists) {
          newSkills.push({
            skillId: `sk_onb_${idx}_${Date.now()}`,
            name: lang,
            category: 'Programming',
            level: 'basic',
            verified: false,
            score: 55
          });
        }
      });
    }

    const updated: StudentProfile = {
      ...currentStudent,
      id: 'student_me',
      name: currentStudent.name && !currentStudent.name.includes('Patel') && !currentStudent.name.includes('Sundaram') && !currentStudent.name.includes('Deshmukh') && !currentStudent.name.includes('Kulkarni') && !currentStudent.name.includes('Sengupta')
        ? currentStudent.name
        : 'Student Engineer',
      branch: buffer.branch || currentStudent.branch,
      degree: buffer.educationLevel || currentStudent.degree,
      interests: buffer.coreInterests && buffer.coreInterests.length > 0 ? buffer.coreInterests : currentStudent.interests,
      learningHoursPerWeek: buffer.weeklyCommitmentHours || currentStudent.learningHoursPerWeek || 10,
      targetCareerId,
      skills: newSkills,
      isOnboarded: true,
      onboardingSummary: report,
      updatedAt: new Date().toISOString()
    };

    return updated;
  }
}
