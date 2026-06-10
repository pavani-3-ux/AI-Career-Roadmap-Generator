# 🌌 AetherPath: AI Career Odyssey

> From Career Chaos to Core Clarity. Bridge design aesthetics with advanced, predictable generative roadmap models.

AetherPath is an advanced, production-grade AI Career Architect and roadmap simulator built using a full-stack unified architecture. It replaces generic templates with continuous, deeply insightful career projections, ATS resume optimization scores, structured behavioral simulators, and direct code-sandbox template generators powered by the Google Gemini API.

---

## 🎨 Visual Identity & Architecture Theme

- **Cosmic Slate Styling**: Designed with a bespoke, futuristic deep-space palette featuring eye-safe off-black canvases (`#030712`), glowing glassmorphism tiles, sharp border alignments, and responsive fluid grids.
- **Micro-Animations**: Uses `motion/react` (Framer Motion) to orchestrate smooth, staggered entries, sliding side navigation indicators, and visual timeline updates.
- **Typography Pairings**: Pairings of **Inter** display headers with **JetBrains Mono** data readouts, highlighting readiness indicators, Scarcity ratios, and terminal snippets.

---

## 🤖 Feature Deep Dive

### 1. Unified Core Profiler (Onboarding)
- Multi-step wizard aligning personal credentials, target peek desires, bracket seniority levels, and professional archetypes.
- Supports LinkedIn/Bio copy-paste parsing inputs to extract key STAR metric history dynamically.

### 2. Live Roadmap timelines & "What-If" Predictor
- Generates 3 cohesive tiers of career milestones: Short-term (0-6mo), Mid (6-18mo), and Strategic peak (2-5yrs).
- Clickable nodes expanding into core checklists, estimated pricing targets, and trending catalyst indicators.
- **The "What-If" Simulator**: Type custom career redirects (e.g., "Pivot into High-Frequency Quant Trading") to send existing timelines back to Gemini, causing milestones to restructure in real time.

### 3. Syllabi Gap Index & Active Starters
- Sorts structural deficits into prioritized levels (High, Medium, Low).
- Integrates course curriculum overlays and bestseller text references.
- **Starter Template Generators**: Generates complete, functional code controllers (React, Node, Python, rust) matching selected learning projects. Renders inside integrated explorer sheets with copy-to-clipboard actions.

### 4. Interactive Interview Arena
- Mock behavioral and technical interview channels targeted to your destination.
- Submit strategic paragraphs and receive instant grading gauges, highlighted critiques, and perfect ideal response guides.

### 5. ATS Resume optimizer
- Paste work history to compute match efficiency percentages against target roles.
- Side-by-side comparison panels demonstrating "Original" vs. "ATS-Optimized" bullets with action-oriented verbiage.

### 6. Market Scarcity Intelligence
- Outlines projected demand trajectory growth, talent saturation ratios, average compensation bounds, and future-proofing advice.

---

## ⚡ Tech Stack & Engineering Standards

- **React 18+ & Vite 6**: High-speed frontend compiler and page compiler.
- **Express Backend Middleware**: Full proxy layers supporting completely customized API routes (`/api/*`) to keep model credentials entirely concealed from browser networks.
- **Google GenAI modern SDK**: Uses the newer `@google/genai` named import libraries with unified server constraints.
- **Tailwind CSS v4**: Utility-first grid alignments and custom styles.
- **TypeScript Type Safety**: Strongly-typed structures for seamless compiles under strict zero-emit settings.

---

## 🔧 Easy Setup & Installation

### 1. Set environment parameters
Add a `.env` file at the root containing:
```env
GEMINI_API_KEY="YOUR_OFFICIAL_API_KEY"
PORT=3000
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development controllers
```bash
npm run dev
```

### 4. Compile production bundles
```bash
npm run build
npm start
```
