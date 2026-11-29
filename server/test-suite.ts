const BASE = 'http://localhost:3001/api';

async function runTests() {
  console.log('====================================================');
  console.log('ASCENDR AI — AUTOMATED COMPREHENSIVE TEST SUITE');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  async function test(name: string, fn: () => Promise<void>) {
    try {
      process.stdout.write(`Testing: ${name}... `);
      await fn();
      console.log('PASSED ✓');
      passed++;
    } catch (e: any) {
      console.log(`FAILED ✗ (${e.message})`);
      failed++;
    }
  }

  // 1. Health
  await test('Health Check Endpoint', async () => {
    const res = await fetch(`${BASE}/health`);
    const data = await res.json();
    if (data.status !== 'online') throw new Error('Status not online');
  });

  // 2. Student Profile
  await test('Student Profile Retrieval', async () => {
    const res = await fetch(`${BASE}/student`);
    const data = await res.json();
    if (!data.id || !data.name) throw new Error('Missing student profile data');
  });

  // 3. Career Recommendations
  await test('AI Career Recommendations Ranking', async () => {
    const res = await fetch(`${BASE}/careers/recommendations`);
    const data = await res.json();
    if (!data.rankedCareers || data.rankedCareers.length === 0) throw new Error('No ranked careers returned');
    if (!data.rankedCareers[0].matchPercentage) throw new Error('Missing match percentage');
  });

  // 4. Skill Gap Matrix
  await test('AI Skill Gap Analysis', async () => {
    const res = await fetch(`${BASE}/skill-gaps?careerId=backend_developer`);
    const data = await res.json();
    if (!data.gaps || data.gaps.length === 0) throw new Error('No skill gaps found');
    if (!data.gaps[0].gapPriority) throw new Error('Missing gap priority');
  });

  // 5. Dynamic Roadmap
  await test('Dynamic Roadmap Generation', async () => {
    const res = await fetch(`${BASE}/roadmap/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ careerId: 'backend_developer' })
    });
    const tasks = await res.json();
    if (!tasks || tasks.length === 0) throw new Error('Roadmap tasks not generated');
  });

  // 6. AI Tutor Anti-Dependency
  await test('AI Tutor Anti-Dependency Socratic Response', async () => {
    const res = await fetch(`${BASE}/tutor/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'give me code for two sum', mode: 'socratic' })
    });
    const data = await res.json();
    if (!data.hintOnly) throw new Error('Expected anti-dependency hintOnly to be true');
  });

  // 7. Coding Lab Sandboxed Execution
  await test('Coding Lab Sandboxed Test Runner', async () => {
    const problemsRes = await fetch(`${BASE}/coding-lab/problems`);
    const problems = await problemsRes.json();
    const prob = problems[0];

    const runRes = await fetch(`${BASE}/coding-lab/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        problemId: prob.id,
        code: prob.starterCode.javascript,
        language: 'javascript'
      })
    });
    const result = await runRes.json();
    if (!result.results || result.results.length === 0) throw new Error('No test execution results');
    if (!result.allPassed) throw new Error('Default solution failed test cases');
  });

  // 8. Debugging Arena Verification
  await test('AI Code Audit Arena Verification', async () => {
    const res = await fetch(`${BASE}/debugging/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        challengeId: 'dbg_ai_hallucination_01',
        proposedExplanation: 'AI hallucinated list.distinct() which does not exist in Python'
      })
    });
    const data = await res.json();
    if (!data.success || !data.remedyCode) throw new Error('Failed to verify debugging challenge');
  });

  // 9. Project Studio Architecture Viva
  await test('Project Studio Architecture Defense Viva', async () => {
    const res = await fetch(`${BASE}/projects/proj_01/viva`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        qaPairs: [
          {
            question: 'Why did you select Redis token bucket instead of PostgreSQL for rate limiting?',
            studentAnswer: 'PostgreSQL disk writes create IO bottlenecks at 10,000 req/sec. Redis in-memory atomic Lua scripts provide sub-2ms latency with zero lock contention.'
          }
        ]
      })
    });
    const data = await res.json();
    if (!data.vivaResult || typeof data.vivaResult.score !== 'number') throw new Error('Invalid viva evaluation');
  });

  // 10. AI Resume & ATS
  await test('AI Resume ATS Scanner', async () => {
    const res = await fetch(`${BASE}/resume/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const data = await res.json();
    if (typeof data.score !== 'number') throw new Error('Invalid ATS score');
    if (!data.keywordMatches || !data.missingKeywords) throw new Error('Missing keyword report');
  });

  // 11. ScamShield Threat Detection
  await test('ScamShield Fraud & Upfront Fee Auditor', async () => {
    const res = await fetch(`${BASE}/scam-shield/audit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: 'Pay a refundable security deposit of Rs 2500 for your internship to hr@gmail.com',
        type: 'offer_letter'
      })
    });
    const data = await res.json();
    if (data.result.riskLevel !== 'CRITICAL' && data.result.riskLevel !== 'HIGH') {
      throw new Error(`Expected HIGH or CRITICAL risk, got ${data.result.riskLevel}`);
    }
  });

  // 12. Career Digital Twin Simulator
  await test('Career Digital Twin What-If Simulator', async () => {
    const res = await fetch(`${BASE}/simulator/pathways`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetPathId: 'backend_developer',
        alternativePathId: 'ai_engineer'
      })
    });
    const data = await res.json();
    if (!data.transferableSkills || !data.newSkillsNeeded) throw new Error('Missing pathway transition skills');
  });

  // 13. Test Personas & Switching (Persona A-E)
  await test('Persona Retrieval and Dynamic Switching', async () => {
    const personasRes = await fetch(`${BASE}/personas`);
    const personas = await personasRes.json();
    if (!Array.isArray(personas) || personas.length < 5) throw new Error('Expected 5 test personas');

    const switchRes = await fetch(`${BASE}/student/persona/persona_b`, { method: 'POST' });
    const switchData = await switchRes.json();
    if (switchData.student.id !== 'persona_b') throw new Error('Failed to switch to persona_b');
  });

  // 14. Career Decision Report & Compare
  await test('Career Decision Report & Friction Comparison', async () => {
    const reportRes = await fetch(`${BASE}/careers/decision-report`);
    const report = await reportRes.json();
    if (!report.primaryPath || !report.strengths) throw new Error('Invalid career decision report');

    const compareRes = await fetch(`${BASE}/careers/compare?careerA=backend_developer&careerB=ai_engineer`);
    const compare = await compareRes.json();
    if (!Array.isArray(compare) || compare.length !== 2) throw new Error('Expected 2 compared careers');
  });

  // 15. Company Intelligence & Prep Plan
  await test('Company Intelligence & Prep Plans', async () => {
    const compRes = await fetch(`${BASE}/companies`);
    const companies = await compRes.json();
    if (!companies.length) throw new Error('No company profiles found');

    const prepRes = await fetch(`${BASE}/companies/comp_google/prep`);
    const prep = await prepRes.json();
    if (typeof prep.overallReadinessIndex !== 'number') throw new Error('Missing company readiness index');
  });

  // 16. Higher Education & Research Guidance
  await test('Higher Education Guidance & University Matching', async () => {
    const univRes = await fetch(`${BASE}/higher-ed/universities`);
    const universities = await univRes.json();
    if (!universities.length) throw new Error('No university programs returned');

    const planRes = await fetch(`${BASE}/higher-ed/plan`);
    const plan = await planRes.json();
    if (!plan.matchedPrograms || !plan.sopChecklist) throw new Error('Missing higher ed plan data');
  });

  // 17. Duolingo-style Mission Map
  await test('12-Node Mission Map Progression', async () => {
    const msnRes = await fetch(`${BASE}/missions`);
    const missions = await msnRes.json();
    if (!Array.isArray(missions) || missions.length < 12) throw new Error('Expected 12 sequential missions');

    const compRes = await fetch(`${BASE}/missions/${missions[0].id}/complete`, { method: 'POST' });
    const compData = await compRes.json();
    if (compData.mission.status !== 'completed') throw new Error('Failed to complete mission node');
  });

  // 18. Daily & Weekly Multi-Tier Planner
  await test('Multi-Tier Daily & Weekly Planner', async () => {
    const dailyRes = await fetch(`${BASE}/planner/daily`);
    const daily = await dailyRes.json();
    if (!daily.blocks || daily.blocks.length === 0) throw new Error('Missing daily schedule blocks');

    const weeklyRes = await fetch(`${BASE}/planner/weekly`);
    const weekly = await weeklyRes.json();
    if (!Array.isArray(weekly) || weekly.length === 0) throw new Error('Missing weekly plans');
  });

  // 19. Conversational Turn-by-Turn Interview Simulator
  await test('Conversational Turn-by-Turn AI Interview Simulator', async () => {
    const startRes = await fetch(`${BASE}/interview/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companyId: 'comp_google', role: 'SWE Intern', roundType: 'technical' })
    });
    const session = await startRes.json();
    if (!session.sessionId || session.turns.length === 0) throw new Error('Failed to start interview session');

    const respondRes = await fetch(`${BASE}/interview/respond`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: session.sessionId,
        userTranscript: 'In my project, I implemented an event-driven queue using Redis Streams to handle concurrent requests under high latency constraints.'
      })
    });
    const result = await respondRes.json();
    if (!result.turn.evaluation || typeof result.turn.evaluation.score !== 'number') {
      throw new Error('Missing interview turn evaluation');
    }
  });

  // 20. Source-Grounded Research Engine
  await test('Source-Grounded Research Engine Citations', async () => {
    const res = await fetch(`${BASE}/research/query?q=google`);
    const data = await res.json();
    if (!data.sources || data.sources.length === 0) throw new Error('No verified citations returned');
    if (!data.sources[0].url) throw new Error('Missing citation URL');
  });

  // 21. Conversational Career Guide Onboarding: Initial Greeting & Dimension A
  let onboardingSessionId = '';
  await test('Conversational AI Career Guide: Initial Greeting & Question 1', async () => {
    const res = await fetch(`${BASE}/onboarding/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    const data = await res.json();
    if (!data.session || !data.session.sessionId) throw new Error('Missing onboarding session');
    onboardingSessionId = data.session.sessionId;

    const initialTurn = data.session.turns[0];
    if (!initialTurn || initialTurn.sender !== 'astra') throw new Error('Turn 0 is not from Astra');
    if (!initialTurn.text.includes("Hello! I'm your AI Career Guide. Before recommending a career path, I'd like to understand you, your interests, your strengths and what you want to achieve.")) {
      throw new Error('Missing exact required greeting message');
    }
    if (initialTurn.dimension !== 'education') throw new Error('First question must be in education dimension');
    if (!Array.isArray(initialTurn.options) || initialTurn.options.length === 0) throw new Error('Missing quick-select options');
  });

  // 22. Conversational Career Guide Onboarding: Sequential Dynamic Progression
  await test('Conversational AI Career Guide: Sequential Dynamic Questioning', async () => {
    // Answer Q0 (education: year)
    const turn1Res = await fetch(`${BASE}/onboarding/turn`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: onboardingSessionId,
        selectedOption: '2nd Year (Sophomore)',
        answerText: '2nd Year CS student'
      })
    });
    const data1 = await turn1Res.json();
    if (data1.session.questionIndex !== 1) throw new Error(`Expected questionIndex 1, got ${data1.session.questionIndex}`);
    const astraTurn1 = data1.session.turns[data1.session.turns.length - 1];
    if (!astraTurn1.text.includes('Understood!') && !astraTurn1.text.includes('branch')) {
      throw new Error('Astra did not acknowledge previous answer');
    }

    // Answer Q1 (education: branch)
    const turn2Res = await fetch(`${BASE}/onboarding/turn`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: onboardingSessionId,
        selectedOption: 'Computer Science & Engineering (CSE / IT)',
        answerText: 'I love Data Structures & Systems'
      })
    });
    const data2 = await turn2Res.json();
    if (data2.session.currentDimension !== 'interests') {
      throw new Error(`Expected dimension 'interests', got ${data2.session.currentDimension}`);
    }
  });

  // 23. Conversational Career Guide Onboarding: Full Completion & Blueprint Synthesis
  await test('Conversational AI Career Guide: Full Completion & Synthesis Report', async () => {
    const answers = [
      { option: 'Backend Systems, Concurrency & High-Scale APIs', text: 'Distributed concurrency' }, // Q2: interests
      { option: 'Solving tough algorithmic logic and data structure puzzles', text: 'Coding labs' }, // Q3: interests
      { option: 'Python', text: 'Also familiar with Go and C++' }, // Q4: skills
      { option: 'Fast independent learner with deep curiosity', text: 'Debugging grit' }, // Q5: skills
      { option: 'Personal side projects hosted on GitHub', text: 'Built a rate limiter in Go' }, // Q6: experience
      { option: 'Targeting on-campus placements in tier-1 product companies', text: 'Google or Amazon' }, // Q7: goals
      { option: 'Top Tier Product Companies (Google, Microsoft, Amazon, Uber)', text: 'Tier-1 firms' }, // Q8: goals
      { option: 'L2/Mid-level Software Engineer (Concern: System design & tough interviews)', text: 'Concurrency trade-offs' }, // Q9: aspirations
      { option: '10 - 15 hours / week (Focused Career Acceleration)', text: 'Dedicated 12h/wk' } // Q10: aspirations
    ];

    let currentSession: any = null;
    for (const ans of answers) {
      const res = await fetch(`${BASE}/onboarding/turn`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: onboardingSessionId,
          selectedOption: ans.option,
          answerText: ans.text
        })
      });
      const data = await res.json();
      currentSession = data.session;
    }

    if (!currentSession.isComplete) throw new Error('Session should be marked complete after 11 questions');
    if (!currentSession.synthesizedReport) throw new Error('Missing synthesizedReport upon completion');
    const report = currentSession.synthesizedReport;
    if (!report.recommendedCareers || report.recommendedCareers.length === 0) throw new Error('Missing recommended careers in report');
    if (!report.personalizedRoadmap || report.personalizedRoadmap.length === 0) throw new Error('Missing roadmap in report');
    if (report.studentSummary.weeklyDedication !== 12) throw new Error('Weekly dedication hours not calibrated');
  });

  // 24. Conversational Career Guide Onboarding: Finalize & Student Profile Persistence
  await test('Conversational AI Career Guide: Finalize & Profile Update', async () => {
    const res = await fetch(`${BASE}/onboarding/finalize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: onboardingSessionId })
    });
    const data = await res.json();
    if (!data.student || !data.student.isOnboarded) throw new Error('Student profile not updated with isOnboarded');
    if (!data.student.targetCareerId) throw new Error('Student targetCareerId not set');
    if (data.student.learningHoursPerWeek !== 12) throw new Error('Student learningHoursPerWeek not synchronized');
  });

  console.log('\n====================================================');
  console.log(`TOTAL TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log('====================================================');

  if (failed > 0) process.exit(1);
}

runTests();
