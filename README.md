# 🌌 ASCENDR.AI — Autonomous Student Career Operating System
> **From College Classroom to High-Bar Industry Engineering: Discover. Build. Verify. Ascend.**

---

[![License: MIT](https://img.shields.io/badge/License-MIT-amber.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19.3-06b6d4.svg?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite-8.x-646cff.svg?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/TailwindCSS-v4-38bdf8.svg?logo=tailwindcss)](https://tailwindcss.com/)
[![Google Gemini API](https://img.shields.io/badge/Google%20Gemini-2.0%20Flash-4285f4.svg?logo=google)](https://aistudio.google.com/)
[![Tavily Web Research](https://img.shields.io/badge/Tavily-Live%20Citations-10b981.svg)](https://tavily.com/)
[![Budget](https://img.shields.io/badge/API%20Budget-%E2%82%B90%20(Zero%20Cost)-emerald.svg)](#-zero-budget-ai-implementation)

---

## 📖 Table of Contents
1. [What is Ascendr AI?](#-what-is-ascendr-ai)
2. [Visual Design Identity: Boot.dev + Codédex Fusion](#-visual-design-identity)
3. [System Architecture & Tech Stack](#-system-architecture--tech-stack)
4. [Project Directory Structure](#-project-directory-structure)
5. [End-to-End Student Workflow (The Ascendr Odyssey)](#-end-to-end-student-workflow)
6. [Core Platform Modules](#-core-platform-modules)
7. [The Real AI Career Intelligence Agent (₹0 Budget)](#-the-real-ai-career-intelligence-agent)
8. [Getting Started & Installation](#-getting-started--installation)
9. [API Reference](#-api-reference)
10. [Automated Verification & Testing](#-automated-verification--testing)
11. [Trust, Privacy & Student Principles](#-trust-privacy--student-principles)

---

## 💡 What is Ascendr AI?

Most college students—especially those studying in Tier-2, Tier-3, or regional colleges—face a painful reality: **college degrees teach outdated theory, while modern technology companies demand production-grade proof of work.**

Traditional ed-tech platforms make this problem worse by selling passive video courses and printing certificates that hiring managers ignore.

**Ascendr AI** is an autonomous, gamified career operating system built directly for students. It replaces passive video watching with:
- **Conversational 1-on-1 AI Diagnostic**: An interactive interview with **Astra** (your AI Career Guide) that analyzes your branch, skills, and goals before building a custom curriculum.
- **Hands-On V8 Sandboxed Lab**: Code data structures and algorithms in an in-browser sandbox with strict time and memory complexity limits.
- **Core Computer Science Simulators**: Interactive visual models of Operating System CPU scheduling, Database B-Tree index searches, and TCP 3-way handshakes.
- **Project Studio with AI Oral Viva Defense**: Build real capstones and defend your architectural decisions in an AI viva to prove you actually wrote your code.
- **Cryptographic Skill Passport**: Verified badge stamps with cryptographic hashes that recruiters and mentors can audit independently.
- **Real AI Career Research Agent**: A hybrid of ChatGPT reasoning and Perplexity live web search powered by the Google Gemini API and Tavily API on a **₹0 budget**.
- **ScamShield™ Fraud Guard**: An AI security tool that audits offer letters and internship postings to protect students from upfront fee scams.

---

## 🎨 Visual Design Identity

Ascendr synthesizes two distinct design worlds into an entirely original visual identity:

```
  ┌──────────────────────────────────┐        ┌──────────────────────────────────┐
  │             BOOT.DEV             │        │            CODÉDEX.IO            │
  │ • Classical Serif Display Titles │        │ • 16-Bit Retro Pixel Adventures  │
  │ • Ornate Golden Guild Crest      │        │ • CRT Computer Mascot (Astra)    │
  │ • Ambient Gold Underglow         │   +    │ • Chunky 3D Arcade Buttons       │
  │ • Deep Obsidian Stone Background │        │ • Retro Pixel Font Badges        │
  │ • No-Nonsense Engineering Rigor  │        │ • Black Starfield Header Bar     │
  └─────────────────┬────────────────┘        └─────────────────┬────────────────┘
                    │                                           │
                    └─────────────────────┬─────────────────────┘
                                          │
                                          ▼
  ╔═════════════════════════════════════════════════════════════════════════════╗
  ║                              ASCENDR CAREER OS                              ║
  ║  • Arcane Shield Crest: Hand-crafted gold filigree with sapphire crystal.   ║
  ║  • High-Contrast Typography: Cinzel display serif + Pixelify Sans badges.   ║
  ║  • Tactile 3D Buttons: Responsive click-down physics and ambient halo.      ║
  ║  • CRT Mascot Astra: Expressive visor faces, scanlines, blossom antenna.    ║
  ║  • Balanced Bento Grid: 2-3-3-2 symmetrical layout with class color-coding. ║
  ╚═════════════════════════════════════════════════════════════════════════════╝
```

### Key Design Tokens
- **Typography**: `Cinzel` (authoritative display headers), `Plus Jakarta Sans` (clean body readability), `JetBrains Mono` (terminal telemetry), and `Pixelify Sans` (retro gaming badges).
- **Surface Palette**: Deep Space Obsidian (`#060911`), Celestial Void (`#090d16`), Cyber Cyan (`#06b6d4`), Astral Amber (`#f59e0b`), and Emerald Seal (`#10b981`).
- **Tactile Physics**: Buttons have 3D bottom bevels (`active:translate-y-0.5`) that physically depress when clicked, accompanied by glowing radial halos.

---

## 🏗️ System Architecture & Tech Stack

Ascendr is built with a fast, modern TypeScript stack designed to run locally with zero latency, zero third-party database dependencies, and a ₹0 cloud cost.

```mermaid
flowchart TD
    subgraph Frontend["Frontend Client (React 19 + Vite 8)"]
        UI[User Interface & Views]
        Context[StudentContext & State Store]
        ApiClient[Unified API Client /src/services/api.ts]
        Mascot[Astra CRT Automaton Component]
        Bento[Responsive Bento Grid System]
        UI --> Context
        Context --> ApiClient
        UI --> Mascot
        UI --> Bento
    end

    subgraph Backend["Backend API Server (Express 5 + Node.js)"]
        Router[REST API Endpoints /api/*]
        DB[(Atomic JSON Database db.ts)]
        AiEngine[AiService Core Engine]
        AgentEngine[AgentService Research Engine]
        Router --> DB
        Router --> AiEngine
        Router --> AgentEngine
    end

    subgraph External["External AI & Web Providers (Free Tier)"]
        Gemini[Google Gemini 2.0 / 1.5 Flash API]
        Tavily[Tavily Live Web Search API]
        Fallback[Local High-Fidelity Heuristic Fallback]
        AgentEngine --> Gemini
        AgentEngine --> Tavily
        AgentEngine --> Fallback
    end

    ApiClient <==>|HTTP / JSON| Router
```

### Technology Breakdown
- **Frontend Framework**: React 19 with TypeScript, powered by Vite 8 for sub-second hot module reloading.
- **Styling**: Tailwind CSS v4 with custom keyframe animations (`animate-float`, `animate-pulse-glow`, `animate-terminal-blink`).
- **Icons & Polish**: Lucide React icons, Canvas Confetti for gamified milestone celebrations.
- **Backend Server**: Express 5 on Node.js using `tsx` for direct TypeScript execution.
- **Data Persistence**: Atomic, thread-safe JSON disk database (`server/data/database.json`) storing profiles, roadmaps, code submissions, viva records, scam audits, and chat sessions with zero data loss.
- **Zero-Budget AI Integration**: Google Gemini API for multi-turn reasoning and Tavily API for live web search, supported by an offline intelligence engine when API keys are not configured.

---

## 📁 Project Directory Structure

```
ascendr-career-os/
├── index.html                   # HTML entry point with Google Fonts (Cinzel, Pixelify Sans, etc.)
├── package.json                 # Project dependencies and operational scripts
├── tsconfig.json                # TypeScript workspace configuration
├── vite.config.ts               # Vite bundler configuration with Tailwind CSS plugin
├── .env.example                 # Example environment variables for free-tier API keys
├── .env                         # Local environment variables (GEMINI_API_KEY, TAVILY_API_KEY)
│
├── server/                      # Full-stack backend application
│   ├── index.ts                 # Express 5 server with all REST API routes
│   ├── db.ts                    # Atomic JSON database manager with auto-save & disk persistence
│   ├── types.ts                 # Complete TypeScript schema definitions for all 24 entities
│   ├── aiService.ts             # Socratic tutoring, scam detection, roadmap generators
│   ├── agentService.ts          # Gemini + Tavily research agent with 1-click action proposals
│   ├── test-suite.ts            # Automated end-to-end integration test runner
│   └── data/
│       └── database.json        # Persisted database state on disk
│
└── src/                         # Frontend React application
    ├── main.tsx                 # React DOM mount point
    ├── App.tsx                  # Master application shell and view router
    ├── App.css                  # Component-level styles
    ├── index.css                # Master Tailwind CSS tokens, 3D buttons & keyframe animations
    │
    ├── assets/                  # Static media, icons, and logos
    ├── context/
    │   └── StudentContext.tsx   # Global student state, active tab, XP, streak, and notifications
    ├── services/
    │   └── api.ts               # Type-safe frontend fetch client for all backend endpoints
    │
    ├── components/              # Shared visual components
    │   ├── BrandLogo.tsx        # Heraldic arcane shield crest with sapphire gem & Cinzel wordmark
    │   ├── AstraMascot.tsx      # Codédex-inspired retro CRT monitor companion with speech bubbles
    │   ├── Sidebar.tsx          # Collapsible navigation drawer with XP progress bar & streak pill
    │   ├── TopHeader.tsx        # Breadcrumb header, persona switcher, and quick action bar
    │   └── Icons.tsx            # Custom SVG icon collection
    │
    └── views/                   # 24 Functional Platform Views
        ├── LandingPageView.tsx  # Hero landing page with Codédex promo bar & 2-3-3-2 bento grid
        ├── OnboardingView.tsx   # 1-on-1 conversational AI diagnostic interview with Astra
        ├── DashboardView.tsx    # Student Workspace mission control and daily quest tracker
        ├── TutorView.tsx        # Real AI Career Research Agent (Gemini + Tavily + Citations)
        ├── DiscoveryView.tsx    # Career Explorer with market demand and salary reality checks
        ├── RoadmapView.tsx      # Semester-aware syllabus roadmap with pacing controls
        ├── CodingLabView.tsx    # V8 sandboxed in-browser code runner with complexity limits
        ├── SimulatorsView.tsx   # Core CS visual simulators (CPU Scheduling, B-Tree, TCP)
        ├── ProjectStudioView.tsx# Production capstones with AI Oral Architecture Viva Defense
        ├── SkillPassportView.tsx# Cryptographically verified proof-of-work passport
        ├── ResumeBuilderView.tsx# Action-verb ATS resume builder with keyword score scanner
        ├── ScamShieldView.tsx   # AI fraud detector auditing offer letters and job postings
        ├── SkillGapView.tsx     # Prioritized critical skill gap matrix with hours estimates
        ├── DebuggingArenaView.tsx# Code audit arena catching hallucinations and race conditions
        ├── WorkflowView.tsx     # Interactive Git linear rebase and Docker multi-stage visualizer
        ├── AssessmentsView.tsx  # Adaptive technical MCQs and code challenge assessments
        ├── PortfolioView.tsx    # Live portfolio generator with custom themes
        ├── InterviewsView.tsx   # STAR structured technical and behavioral mock interview coach
        ├── OpportunitiesView.tsx# Opportunity Radar with zero ghost jobs
        ├── TrackerView.tsx      # Application Kanban tracker with feedback loops
        ├── DigitalTwinView.tsx  # Career pathway simulation comparing effort and risk deltas
        └── ProfileView.tsx      # Student academic credentials, settings, and persona manager
```

---

## 🚀 End-to-End Student Workflow

The student journey through Ascendr is structured into a 5-phase career progression:

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Astra as Astra AI Guide
    participant OS as Ascendr Core
    participant Lab as V8 Lab & Simulators
    participant Viva as Project Viva Voce
    participant Passport as Verified Skill Passport
    participant Agent as AI Research Agent

    Note over Student, Astra: Phase 1: Conversational Discovery
    Student->>Astra: Clicks "Start Your Journey"
    Astra->>Student: Conducts 1-on-1 interview (Semester, Branch, Goals, Skills)
    Astra->>OS: Generates 15-Point Personalized Career Blueprint
    OS->>Student: Unlocks customized Student Workspace

    Note over Student, Lab: Phase 2: Systems Mastery & Practice
    Student->>OS: Opens Semester Roadmap
    Student->>Lab: Solves Algorithmic Challenges (O(N) Complexity Budget)
    Student->>Lab: Interacts with OS CPU Scheduler & B-Tree Simulators
    Lab-->>OS: Stamps verified skill completions (+XP & Level Up)

    Note over Student, Viva: Phase 3: Project Capstone & Defense
    Student->>OS: Builds Production Capstone in Project Studio
    Student->>Viva: Defends Architectural Trade-Offs in AI Oral Viva
    Viva-->>OS: Evaluates genuine code authorship (Score: 88/100)

    Note over Student, Passport: Phase 4: Proof of Work Evidence
    OS->>Passport: Stamps Cryptographic Verified Badges (SHA-256 Hash)
    Student->>Passport: Exports shareable Skill Passport for recruiters

    Note over Student, Agent: Phase 5: Live Intelligence & Placement
    Student->>Agent: Asks "Top 3 skills for Google SWE internship?"
    Agent->>Student: Synthesizes live web citations + 1-click action proposals
    Student->>Agent: Clicks "Add to Roadmap" (Instantly saved to database)
```

### Detailed Phase Breakdown

#### Phase 1: Conversational AI Career Discovery
Instead of presenting overwhelming dashboards or pre-selected forms, Astra greets the student directly:
1. Asks questions **one at a time**: college branch, current semester, subjects enjoyed, hours available per week, and target career direction.
2. Synthesizes an exhaustive **15-Point Career Blueprint** detailing suitability score, market salary reality check, critical skill gaps, and a semester timeline.
3. Automatically populates the student's roadmap and workspace.

#### Phase 2: Foundational Engineering & Sandboxed Practice
Students master core systems through interactive exploration:
- **V8 Sandboxed Code Lab**: Solve real problems with automated test suites checking both correctness and algorithmic complexity (e.g. strict $O(N)$ runtime).
- **Interactive CS Simulators**: Visually witness Round-Robin CPU process preemption, compare B-Tree index lookups against slow full-table scans, and step through TCP handshake packet exchanges.

#### Phase 3: Capstone Projects & Oral Viva Defense
Employers reject generic tutorial clones. Ascendr requires authentic project evidence:
- Students build un-clonable capstones (e.g., high-throughput reverse proxy, thread-safe task queue).
- Before receiving verification, students must pass an **AI Oral Architecture Viva Defense**, answering unprompted technical questions regarding their design decisions, edge cases, and concurrency trade-offs.

#### Phase 4: Cryptographic Skill Passport & ATS Resume
- Passing assessments and viva defenses stamps cryptographically hashed credentials onto the student's **Verified Skill Passport**.
- The **AI Resume Builder** formats these accomplishments using quantified action verbs and scans bullet points against real applicant tracking system (ATS) filters.

#### Phase 5: Live Career Intelligence & Opportunity Radar
- Students research hiring trends using the **AI Career Research Agent**.
- Verified internships and fresher roles are tracked across the **Application Kanban Board**.
- Any suspicious job offer or unpaid bond contract can be submitted to **ScamShield™** for instant fraud auditing.

---

## 🌟 Core Platform Modules

| Module Icon & Name | What It Does | Real-World Student Value |
| :--- | :--- | :--- |
| **🧭 AI Career Discovery** | 1-on-1 conversational diagnostic with Astra producing a 15-point career blueprint. | Stops students from guessing blindly; aligns learning with branch and strengths. |
| **🗺️ Semester Roadmaps** | Dynamic, semester-aware prerequisite chains with daily/weekly hour pacing. | Balances college exams with industry preparation so students never burn out. |
| **💻 V8 Sandboxed Code Lab** | In-browser algorithm runner with memory and time complexity gates. | Prepares students for strict technical screening rounds at top engineering firms. |
| **⚙️ Core CS Simulators** | Visual models for OS CPU Scheduling, Database B-Trees, and TCP Networking. | Turns abstract textbook theory into tangible visual understanding. |
| **📁 Project Studio & Viva** | Production capstone workspaces with mandatory AI oral viva voce defense. | Eliminates tutorial hell and proves genuine code authorship to recruiters. |
| **🛡️ Verified Skill Passport** | Cryptographically stamped credential vault with shareable verification links. | Gives students verifiable proof of work that supersedes college tier reputation. |
| **📄 AI Resume & ATS Scanner** | Single-page ATS resume builder with impact metrics and keyword analysis. | Ensures student resumes pass initial automated corporate applicant tracking systems. |
| **🎙️ STAR Interview Coach** | Multi-turn behavioral and technical simulator with STAR framework feedback. | Builds verbal communication confidence and eliminates filler-word habits. |
| **📡 Opportunity Radar** | Curated fresher opportunities, GSoC, and hackathons with zero ghost jobs. | Saves hundreds of hours spent scrolling deceptive job boards. |
| **🚨 ScamShield™ Guard** | Threat auditor scanning offer letters for upfront fees and training bonds. | Protects vulnerable students from paying fraudulent placement agencies. |

---

## 🤖 The Real AI Career Intelligence Agent

The platform includes a real-time **AI Career Research Agent** located in the **Ask AI Mentor** tab. It combines ChatGPT-style conversational reasoning with Perplexity-style live web citations on a **₹0 API budget**.

```
  ┌─────────────────────────────────────────────────────────────────────────────┐
  │                      AI CAREER RESEARCH STUDIO                              │
  ├──────────────────────┬──────────────────────────────────────────────────────┤
  │ SESSIONS DRAWER      │ RESEARCH TELEMETRY & CITATION STREAM                 │
  │                      │                                                      │
  │ [+] New Odyssey      │ ✦ Query: "Top 3 skills for Google SWE internship?"   │
  │                      │                                                      │
  │ • Backend Systems    │ [●] Analyzing query intent & student profile         │
  │ • Google SWE Prep    │ [●] Tavily web retrieval & source verification       │
  │ • Distributed Locks  │ [●] Synthesizing verified evidence & action plans    │
  │                      │                                                      │
  │ SUGGESTED PROMPTS    │ 1. Algorithmic Invariants & O(N log N) Bounds        │
  │ • 6-Month Roadmap    │ 2. Production Concurrency & Atomic Redis Lua         │
  │ • Internship Trends  │ 3. Deep B-Tree Indexing & OpenTelemetry Tracing      │
  │                      │                                                      │
  │                      │ 📚 Verified Sources:                                 │
  │                      │ ↳ Google SWE Careers Portal (Official • 2026)        │
  │                      │ ↳ Go Concurrency Documentation (Verified • 2026)     │
  │                      │                                                      │
  │                      │ ⚡ 1-Click Platform Proposal:                        │
  │                      │ [Add Task: Benchmark Distributed Lock Manager]       │
  │                      │ [EXECUTE ACTION] -> Automatically updates Roadmap    │
  └──────────────────────┴──────────────────────────────────────────────────────┘
```

### Key Agent Capabilities
1. **Multi-Turn Contextual Memory**: Remembers previous turns and injects the student's branch, semester, current skills, and target career.
2. **Real-Time Research Telemetry**: Displays live progress stages (*Analyzing query* $\rightarrow$ *Tavily search* $\rightarrow$ *Cross-referencing profile* $\rightarrow$ *Synthesizing evidence*).
3. **Clickable Citations**: Every factual claim is backed by real, clickable links with reliability badges (`OFFICIAL`, `VERIFIED`, `HIGH`).
4. **1-Click Tool Execution**: The AI can propose tangible platform actions (e.g., adding a specific task to your roadmap, saving an opportunity to your Kanban board, or initializing a capstone in Project Studio). Clicking **Execute Action** commits the item to the database instantly.
5. **Session Management & Export**: Create multiple research threads, switch between specialized research modes (*Unified*, *Deep Research*, *Company Intel*, *Jobs*, *Roadmap Planner*, *Higher Ed*), copy replies, and export reports to Markdown (`.md`).

### Zero-Budget AI Architecture
The agent is engineered to run at **₹0 cost**:
- **Primary AI**: Uses the official **Google Gemini API** (`gemini-2.0-flash` or `gemini-1.5-flash`), which offers a generous free tier.
- **Web Search**: Uses the official **Tavily API**, which provides 1,000 free searches per month.
- **In-Memory & Disk Caching**: Search queries are cached for 12 hours. Repeating a search consumes 0 API quota.
- **Graceful Local Fallback**: If no API keys are configured in `.env`, the system automatically falls back to its built-in verified intelligence engine. The platform is **100% functional out of the box**.

---

## ⚙️ Getting Started & Installation

### 1. Prerequisites
- **Node.js**: Version 18.0.0 or higher (tested on Node v26)
- **Package Manager**: `npm` (v9 or higher)

### 2. Quick Setup

```bash
# 1. Clone or navigate to the repository
cd C:\Users\Nimesh\.gemini\antigravity\scratch\ascendr-career-os

# 2. Install dependencies
npm install

# 3. Configure free API keys (Optional - platform works offline without keys)
cp .env.example .env
```

### 3. Configuring Free API Keys (Optional)
Open `.env` in any text editor:

```bash
# .env

# Google Gemini API Key (Get free from: https://aistudio.google.com/)
GEMINI_API_KEY=your_free_gemini_api_key_here

# Tavily Web Research API Key (Get free from: https://app.tavily.com/)
TAVILY_API_KEY=your_free_tavily_api_key_here

# Server Port
PORT=3001
```

### 4. Running the Application

#### Option A: Unified Full-Stack Mode (Recommended)
This compiles the React frontend and serves both the API and client from `http://localhost:3001`:

```bash
npm run build
npm run server
```
Open **`http://localhost:3001`** in your browser.

#### Option B: Development Mode (with Instant Hot Reloading)
Run the backend server and Vite frontend dev server side by side:

```bash
# Terminal 1: Backend Server (Port 3001)
npm run server

# Terminal 2: Vite Dev Server (Port 5173)
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## 📡 API Reference

The backend Express server exposes a comprehensive, type-safe REST API:

| Endpoint | Method | Purpose |
| :--- | :---: | :--- |
| `/api/health` | `GET` | Health check and server status. |
| `/api/student` | `GET` / `PUT` | Read or update the active student profile. |
| `/api/personas` | `GET` | Retrieve available demo personas for testing. |
| `/api/student/persona/:id` | `POST` | Switch active persona (Tier-1, Tier-2, MS aspirant, etc.). |
| `/api/onboarding/start` | `POST` | Initialize a new conversational onboarding session. |
| `/api/onboarding/turn` | `POST` | Submit an answer to Astra's current question and receive the next. |
| `/api/onboarding/finalize` | `POST` | Complete onboarding and generate the 15-point career blueprint. |
| `/api/careers` | `GET` | List all curated engineering career tracks. |
| `/api/agent/status` | `GET` | Check Gemini, Tavily, and zero-budget cache status. |
| `/api/agent/sessions` | `GET` | List all saved research sessions. |
| `/api/agent/sessions/new` | `POST` | Create a new research session thread. |
| `/api/agent/sessions/:id` | `DELETE` | Delete a research session thread. |
| `/api/agent/chat` | `POST` | Send a query to the AI Research Agent with telemetry stages. |
| `/api/agent/action/execute`| `POST` | Execute a 1-click action proposal into the student database. |
| `/api/coding/submit` | `POST` | Execute and evaluate code in the V8 sandbox. |
| `/api/projects/:id/viva` | `POST` | Submit an AI oral architecture viva defense response. |
| `/api/scam-shield/audit` | `POST` | Audit an offer letter or job post for upfront fee scams. |

---

## 🧪 Automated Verification & Testing

Ascendr comes with an end-to-end integration test suite verifying backend APIs, database persistence, and conversational onboarding:

```bash
# Run the automated test suite
npx tsx server/test-suite.ts
```

### Verified Test Assertions
- ✅ Server health and version telemetry
- ✅ Student profile retrieval and atomic disk updates
- ✅ Multi-persona switching across branches and career tracks
- ✅ Sequential 1-on-1 conversational onboarding turns
- ✅ AI Research Agent session creation, multi-turn chat, and citation verification
- ✅ 1-click platform action proposal execution into the student roadmap
- ✅ V8 code execution sandbox complexity analysis
- ✅ ScamShield™ fraud detection heuristic accuracy

---

## 🛡️ Trust, Privacy & Student Principles

1. **100% Free Forever for Students**: No subscription paywalls, no locked modules, and zero credit card requirements.
2. **Student Data Sovereignty**: All resumes, code submissions, assessment scores, and conversation transcripts belong exclusively to the student and are stored safely.
3. **Zero Fake Placements & Ghost Jobs**: Ascendr does not partner with third-party lead brokers. Every opportunity on Opportunity Radar is screened for authentic hiring intent.
4. **Independent of College Placement Cells**: Built for students to succeed on their own merit, regardless of whether their college has an active on-campus placement cell.
5. **Sandboxed Code Safety**: All code evaluation is performed in secure, resource-bounded sandboxes with strict execution timeouts.

---

<div align="center">
  <sub>Ascendr Career OS • Built with engineering rigor and student empathy.</sub>
</div>
