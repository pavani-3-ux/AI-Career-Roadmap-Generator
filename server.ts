import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

// Standard system seed fallback for stable mock/offline experience
const SEED_CAREER_COSMOS = {
  profile: {
    name: "Alex Thompson",
    currentRole: "Junior Frontend Engineer",
    targetRole: "Full Stack AI SaaS Architect",
    experienceLevel: "Mid" as "Mid",
    coreSkills: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
    careerPersonality: "The Creator",
    passions: ["AI Agent Systems", "UX Design", "Framer Motion", "Personal Productivity"]
  },
  persona: {
    roleTitle: "Full Stack AI SaaS Architect",
    tagline: "The Visionary Synergy Architect",
    archetype: "Apex Creator",
    summary: "Alex is a hyper-creative, UI-focused engineering pioneer positioned to bridge the gap between human-centric design aesthetics and autonomous neural engines. Focused on modular product structures and modern visual interaction.",
    strengths: [
      "Pixel-perfect interface design using tailwind utility systems",
      "Robust state control patterns in modern web layouts",
      "Empathetic user orientation and visual pacing"
    ],
    growthAreas: [
      "Distributed server setups and DB concurrency protection",
      "Model fine-tuning and token context optimization",
      "Data pipeline orchestration for large model structures"
    ],
    keyMetrics: {
      readinessScore: 54,
      marketDemandScore: 92,
      skillsMastery: 60,
      opportunityRatio: 88
    }
  },
  phases: [
    {
      title: "Phase 1: Deepening the Full-Stack Node",
      timelineRange: "0 - 6 Months",
      milestones: [
        {
          id: "m1",
          title: "Master Backend Concurrency and SQL Relations",
          description: "Establish a deep foundation in SQL query structures, Express middlewares, and ACID storage designs.",
          estimatedTimeline: "Month 1-2",
          status: "in_progress" as "in_progress",
          actionPlan: [
            "Build 3 high-throughput server APIs to handle nested query trees",
            "Learn PostgreSQL index optimization techniques and locking patterns",
            "Complete an end-to-end user storage ledger"
          ],
          salaryProjection: "$85,000 - $95,000",
          marketTrendIndicator: "High Demand (Full Stack scalability remains critical)"
        },
        {
          id: "m2",
          title: "Incorporate Vector Database Pipelines",
          description: "Integrate vector embeddings (Pinecone/Chroma) and semantic similarity search mechanisms for custom data retrieval.",
          estimatedTimeline: "Month 3-4",
          status: "not_started" as "not_started",
          actionPlan: [
            "Learn text chunking strategies for optimal token storage",
            "Deploy a RAG (Retrieval Augmented Generation) search hub",
            "Measure cosine-similarity latencies under load"
          ],
          salaryProjection: "$95,000 - $110,000",
          marketTrendIndicator: "Exponential Surge (AI enablement is standard)"
        }
      ]
    },
    {
      title: "Phase 2: Productization and Autonomous Flows",
      timelineRange: "6 - 18 Months",
      milestones: [
        {
          id: "m3",
          title: "Deploy Agentic Multi-Step Workflow Orchestration",
          description: "Transition from simple prompt-response interactions to long-running autonomous agent graphs with tool execution capabilities.",
          estimatedTimeline: "Month 7-10",
          status: "not_started" as "not_started",
          actionPlan: [
            "Design custom state recovery mechanism for server loops",
            "Connect external agent execution tools (web scraper, code compiler)",
            "Deploy parallel task pipelines"
          ],
          salaryProjection: "$120,000 - $140,000",
          marketTrendIndicator: "Strategic focus of global enterprise hubs"
        }
      ]
    },
    {
      title: "Phase 3: Deep Technical Leadership",
      timelineRange: "2 - 5 Years",
      milestones: [
        {
          id: "m4",
          title: "Scale Core Architecture to High Consistency",
          description: "Transition into lead engineering parameters, establishing technical standards for safe context parsing, performance telemetry, and team workflow systems.",
          estimatedTimeline: "Years 2-3",
          status: "not_started" as "not_started",
          actionPlan: [
            "Publish open-source starter frameworks for agent control",
            "Direct engineering migrations to edge computing nodes",
            "Conduct micro-frontend performance audits"
          ],
          salaryProjection: "$160,000+",
          marketTrendIndicator: "Elite leadership role as digital ecosystems expand"
        }
      ]
    }
  ],
  skillsGap: [
    {
      skillName: "SQL & DB Concurrency",
      priority: "High" as "High",
      currentLevel: 4,
      targetLevel: 8,
      gapDescription: "Familiar with basic queries but lacks experience in structuring concurrent relational transactions, complex indexing, and live connection scaling.",
      learningPath: {
        courses: [
          { title: "PostgreSQL Depth Charge", provider: "Udemy Professional", url: "https://www.udemy.com", duration: "18 hours" },
          { title: "Database Internals & Optimization", provider: "Coursera / Stanford", url: "https://www.coursera.org", duration: "6 weeks" }
        ],
        books: ["Designing Data-Intensive Applications by Martin Kleppmann"],
        projects: [
          {
            title: "Relational Multi-Tenant Invoicing Engine",
            description: "A secure Express backend supporting workspace separation, concurrent transactions with transaction isolation parameters, and daily batch statistics.",
            difficulty: "Intermediate" as "Intermediate",
            technologies: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM"],
            deliverables: ["Modular SQL schemas", "Concurrency test harness", "Exportable query reports"]
          }
        ]
      }
    },
    {
      skillName: "Vector Databases & Semantic Embeddings",
      priority: "High" as "High",
      currentLevel: 3,
      targetLevel: 9,
      gapDescription: "Understands model concepts theoretically, but needs hands-on skill mapping text fragments into vector spaces and configuring index parameters.",
      learningPath: {
        courses: [
          { title: "Vector Embeddings & Semantic Search", provider: "DeepLearning.AI", url: "https://www.deeplearning.ai", duration: "4 hours" }
        ],
        books: ["Natural Language Processing and Embeddings in Action"],
        projects: [
          {
            title: "Semantic Enterprise Codebase Q&A search",
            description: "An offline service parsing public code repositories, partitioning them into semantic segments, generating vector representations, and providing instant multi-modal search overlay.",
            difficulty: "Advanced" as "Advanced",
            technologies: ["TypeScript", "@google/genai", "Pinecone", "Vite"],
            deliverables: ["Recursive code ingestion script", "Interactive search timeline view"]
          }
        ]
      }
    }
  ]
};

// Safe Gemini API Initialization
let ai: GoogleGenAI | null = null;
const api_key = process.env.GEMINI_API_KEY;

if (api_key && api_key !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: api_key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
    console.log("AetherPath: Server-side Gemini API initialized successfully.");
  } catch (error) {
    console.error("AetherPath: Error setting up Gemini SDK:", error);
  }
} else {
  console.warn("AetherPath: No valid GEMINI_API_KEY detected. Server will operate in beautiful simulation/demo mode.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ extended: true, limit: "15mb" }));

  // API ROUTES (Must go BEFORE Vite middlewares)
  
  // 1. GENERATE CAREER ROADMAP & PERSONA
  app.post("/api/profile/generate", async (req, res) => {
    try {
      const data = req.body;
      if (!data || !data.name) {
        return res.status(400).json({ error: "Missing onboarding profile criteria." });
      }

      if (!ai) {
        console.log("Serving high-fidelity seed baseline (mock mode no API key)");
        const customized = JSON.parse(JSON.stringify(SEED_CAREER_COSMOS));
        customized.profile = { ...customized.profile, ...data };
        customized.persona.roleTitle = data.targetRole || customized.persona.roleTitle;
        return res.json(customized);
      }

      const prompt = `
        You are "AetherPath AI", an executive career architect, master UI product strategist, and world-class technical HR consultant.
        Given the following candidate onboarding profile, you must compile a deeply insightful, highly custom Career Odyssey in valid JSON.
        
        ONBOARDING CANDIDATE PROFILE:
        - Name: ${data.name}
        - Current Role: ${data.currentRole}
        - Target Role / North Star: ${data.targetRole}
        - Experience Level: ${data.experienceLevel}
        - Core Skills: ${JSON.stringify(data.coreSkills)}
        - Core Professional Personality Type: ${data.careerPersonality}
        - Personal Passion Triggers: ${JSON.stringify(data.passions)}
        ${data.resumeText ? `- Attached Resume Excerpts:\n${data.resumeText}` : ""}

        You MUST generate a strictly formatted JSON object matching the FullCareerOdyssey TypeScript structure defined. Do NOT wrap output in markdown code blocks, do not output anything other than raw parseable JSON.
        Ensure your career insight is continuous, realistic, deeply personalized, considering modern AI disruptions, emerging architectural paradigms, and clear visual/technical milestones.

        JSON structure to follow:
        {
          "profile": {
            "name": "${data.name}",
            "currentRole": "${data.currentRole}",
            "targetRole": "${data.targetRole}",
            "experienceLevel": "${data.experienceLevel}",
            "coreSkills": ${JSON.stringify(data.coreSkills)},
            "careerPersonality": "${data.careerPersonality}",
            "passions": ${JSON.stringify(data.passions)}
          },
          "persona": {
            "roleTitle": "target-oriented elegant title",
            "tagline": "A highly inspiring 4-6 word professional manifesto tagline",
            "archetype": "creative title like Apex Sovereign Architect, Pixel Tactician, Dynamic System Integrator",
            "summary": "Deep 3-4 sentence professional SWOT summary bridging current competencies with future ambitions, emphasizing current tech climate.",
            "strengths": ["strength item 1", "strength item 2", "strength item 3"],
            "growthAreas": ["gap focus 1", "gap focus 2", "gap focus 3"],
            "keyMetrics": {
              "readinessScore": 45 to 70 (integer out of 100 representing current readiness for target role),
              "marketDemandScore": 75 to 98 (demand score for target role),
              "skillsMastery": 30 to 65 (current skills percentage match),
              "opportunityRatio": 60 to 95 (scarcity high value modifier)
            }
          },
          "phases": [
            {
              "title": "Phase 1: Foundation and Realignment",
              "timelineRange": "0 - 6 Months",
              "milestones": [
                {
                  "id": "p1-m1",
                  "title": "high-impact milestone title",
                  "description": "2-sentence clear, high-contrast action statement",
                  "estimatedTimeline": "Month 1-2",
                  "status": "not_started",
                  "actionPlan": ["granular action step A", "granular action step B", "granular action step C"],
                  "salaryProjection": "estimated local currency range suitable for role",
                  "marketTrendIndicator": "highly compelling trend detail"
                }
              ]
            },
            {
              "title": "Phase 2: Productization and Acceleration",
              "timelineRange": "6 - 18 Months",
              "milestones": [ ... ]
            },
            {
              "title": "Phase 3: Strategic Leadership and Scaling",
              "timelineRange": "2 - 5 Years",
              "milestones": [ ... ]
            }
          ],
          "skillsGap": [
            {
              "skillName": "specific critical high-value skill missing or weak",
              "priority": "High" or "Medium" or "Low",
              "currentLevel": 1 to 5,
              "targetLevel": 7 to 10,
              "gapDescription": "detailed breakdown of candidate deficiency",
              "learningPath": {
                "courses": [
                  { "title": "high quality real course title", "provider": "Coursera or Udemy or Pluralsight", "url": "https://www.coursera.org", "duration": "approx duration" }
                ],
                "books": ["actual top industry bestseller book name"],
                "projects": [
                  {
                    "title": "highly impressive GitHub-grade project title",
                    "description": "very specific description of what the project achieves to stand out in resumes",
                    "difficulty": "Intermediate" or "Advanced",
                    "technologies": ["React", "Python", "Node", "Tailwind", "Postgres"],
                    "deliverables": ["deliverable 1", "deliverable 2"]
                  }
                ]
              }
            }
          ]
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from career model.");
      }

      const parsedOdyssey = JSON.parse(responseText.trim());
      res.json(parsedOdyssey);
    } catch (error: any) {
      console.error("Error generating Career Odyssey:", error);
      res.status(500).json({
        error: "Failed to generate AI career roadmap. Using sandbox safety fallback.",
        details: error?.message || ""
      });
    }
  });

  // 2. SIMULATE WHAT-IF PIVOT
  app.post("/api/profile/simulate", async (req, res) => {
    try {
      const { odyssey, pivotScenario } = req.body;
      if (!odyssey || !pivotScenario) {
        return res.status(400).json({ error: "Missing existing career odyssey map or pivot instructions." });
      }

      if (!ai) {
        // Mock simulator response
        const mutated = JSON.parse(JSON.stringify(odyssey));
        mutated.persona.roleTitle = `${pivotScenario} specialist`;
        mutated.persona.tagline = `Pivoted to: ${pivotScenario}`;
        mutated._simulated = true;
        if (!mutated.careerPivotLog) mutated.careerPivotLog = [];
        mutated.careerPivotLog.push(`Simulated shift to: ${pivotScenario} on ${new Date().toISOString().substring(0, 10)}`);
        
        // Add one quick milestone representing the pivot
        if (mutated.phases && mutated.phases[0]) {
          mutated.phases[0].milestones.unshift({
            id: "pivot-" + Date.now(),
            title: `Pivot Alignment for ${pivotScenario}`,
            description: "Assess fundamental tooling overlaps, transfer skill portfolios, and minimize core switching friction.",
            estimatedTimeline: "First 4 Weeks",
            status: "in_progress",
            actionPlan: [
              "Conduct visual timeline realignment gaps",
              "Refactor current project architecture goals",
              "Initiate focus study modules"
            ],
            salaryProjection: "Transition adaptive pacing",
            marketTrendIndicator: "Emerging trend driven by rapid industry recalculations"
          });
        }
        return res.json(mutated);
      }

      const prompt = `
        You are "AetherPath AI", directing a critical real-time Career Pivot simulation.
        The user has decided to execute a 'What-If Shift'. They want to adapt their existing career architecture to fit this new path:
        
        NEW PIVOT SCENARIO: "${pivotScenario}"
        
        EXISTING ODYSSEY MAP:
        ${JSON.stringify(odyssey, null, 2)}

        You must adjust their CareerPersona metrics, summary, strengths/weaknesses, and modify their 3 roadmap phases to reflect this strategic redirection.
        Inject specialized pivot milestones, add missing skill gaps appropriate for "${pivotScenario}", and re-estimate salary and timeline ranges to align with the pivot.
        Maintain high professional accuracy, and append a short string note about this pivot event to the "careerPivotLog" array.

        Return a strictly formatted JSON object matching the FullCareerOdyssey TypeScript structure. Do not output conversational markdown explanation, return ONLY raw parseable JSON.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.3
        }
      });

      const responseText = response.text;
      if (!responseText) throw new Error("Empty simulation result from Gemini model");

      const pivotedData = JSON.parse(responseText.trim());
      if (!pivotedData.careerPivotLog) pivotedData.careerPivotLog = [];
      pivotedData.careerPivotLog.push(`Strategic shift to: ${pivotScenario} (${new Date().toISOString().substring(0, 10)})`);
      res.json(pivotedData);
    } catch (error: any) {
      console.error("Simulation error:", error);
      res.status(500).json({ error: "Failed to simulate pivot pathway.", details: error?.message || "" });
    }
  });

  // 3. GENERATE STARTER PROJECT CODE
  app.post("/api/skills/project-code", async (req, res) => {
    try {
      const { skillName, projectTitle, difficulty } = req.body;
      if (!skillName || !projectTitle) {
        return res.status(400).json({ error: "Missing skill parameters." });
      }

      if (!ai) {
        return res.json({
          filename: "main.tsx",
          language: "typescript",
          code: `// Creative Starter Code for ${projectTitle}\n// Skill: ${skillName} (${difficulty || "Intermediate"})\n\nexport function setupPortfolio() {\n  console.log("Welcome to ${projectTitle} Odyssey!");\n  // Initialize mock connection state\n  const telemetry = {\n    active: true,\n    skill: "${skillName}",\n    version: "2026.1"\n  };\n  return telemetry;\n}`,
          explanation: "This mock template initializes an interactive frontend application container demonstrating real-time browser logging. Configure your API endpoint hooks inside `setupPortfolio()` to synchronize content dynamically with external database channels."
        });
      }

      const prompt = `
        You are an elite developer and expert software architect.
        Generate a fully working, clean, and elegant starter code template for a high-priority software engineering project:
        - Project Title: "${projectTitle}"
        - Targeted Skill Gap: "${skillName}"
        - Difficulty Tier: "${difficulty || "Intermediate"}"

        You must return a raw JSON object containing the files, explanation, and optimal starter structure.
        The JSON MUST possess strictly this structure:
        {
          "filename": "name of the primary file, e.g. server.py, WidgetContainer.tsx, index.js",
          "language": "name of code language: typescript, javascript, python, rust, html, shell",
          "code": "A fully-commented, complete, production-grade starter code block with real implementation logic. Write at least 20-40 lines of robust code, avoiding simple console logs. Ensure it has real functional value (e.g. state management, API routes, SQL tables, calculations).",
          "explanation": "A concise 2-sentence breakdown of what this starter template implements, how to run it, and key technical performance benchmarks or design patterns utilized."
        }

        Do NOT wrap the response in markdown blocks or backticks. Return ONLY raw JSON text.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      const parsedCodeObj = JSON.parse(response.text.trim());
      res.json(parsedCodeObj);
    } catch (error: any) {
      console.error("Code gen error:", error);
      res.status(500).json({ error: "Failed to generate starter workspace code code." });
    }
  });

  // 4. MOCK INTERVIEW ARENA GRADER
  app.post("/api/interview/grade", async (req, res) => {
    try {
      const { question, userAnswer, category } = req.body;
      if (!question || !userAnswer) {
        return res.status(400).json({ error: "Missing interview question parameters." });
      }

      if (!ai) {
        const score = Math.floor(Math.random() * 20) + 70; // 70 to 90
        return res.json({
          score: score,
          conceptualStrength: "Strong engagement with core concepts, elegant articulation, and clean structure.",
          areasToImprove: "Could offer more specific operational performance metrics or cost calculations from earlier project delivery states.",
          idealResponse: "A complete professional answer focusing on optimal resource management, continuous delivery setups, and direct business ROI statistics."
        });
      }

      const prompt = `
        You are a highly selective, deeply technical Principal HR Architect and technical mock interviewer.
        Evaluate the user's interview response for high accuracy, professional structure, depth, and communication tone.
        
        - Question: "${question}"
        - Answer Provided: "${userAnswer}"
        - Category: "${category || "technical"}"

        Based on this, grade the response out of 100 on competency metrics. Provide constructive, executive-level insights.
        Return a raw JSON object matching this structure:
        {
          "score": integer score between 30 and 100 based on standard industry criteria,
          "conceptualStrength": "1-2 sentences highlighting what they explained correctly",
          "areasToImprove": "1-2 sentences highlighting key missing terms, technical terminology, or logic flaws to watch out for",
          "idealResponse": "A fully drafted, highly polished, model response (3-4 sentences) that would easily score a 100 in front of an executive committee."
        }

        Return only raw JSON.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      res.json(JSON.parse(response.text.trim()));
    } catch (error: any) {
      console.error("Interview grader error:", error);
      res.status(500).json({ error: "Failed to calculate interview grading feedback." });
    }
  });

  // 5. RESUME & COVER LETTER ATS OPTIMIZER
  app.post("/api/resume/score", async (req, res) => {
    try {
      const { resumeText, targetRole } = req.body;
      if (!resumeText || !targetRole) {
        return res.status(400).json({ error: "Missing resume or target target role text." });
      }

      if (!ai) {
        return res.json({
          matchScore: 68,
          missingKeywords: ["CI/CD Pipeline orchestration", "Concurrence handling", "ACID database constraints", "Latency optimization"],
          formattingCritique: "The header is clean, but resume lacks quantifiable metric bullets (e.g. percent improvements). Recommend structuring with STAR format.",
          bulletRevisionDrafts: [
            { original: "Worked on updating web pages and designing styles using React", optimized: "Engineered and refactored modular React components using styling system classes, accelerating initial view load performance by 22%." },
            { original: "Made databases and built basic backend API routes in node", optimized: "Architected relational PostgreSQL data layers and multi-threaded Node Express endpoints, introducing state validation which zeroed out processing faults." }
          ],
          summaryCritique: "Your summary statement is generic. Target it specifically to showcase core interest in autonomous structures and micro-frontend optimizations."
        });
      }

      const prompt = `
        You are an elite ATS (Applicant Tracking System) parser and silicon-valley recruitment agency director.
        Evaluate the following resume text against the target career tier trajectory: "${targetRole}"

        RESUME TEXT EXCERPT:
        ${resumeText}

        Analyze key terms, alignment ratios, layout formatting, and quantifiable bullet achievements. Complete your checklist and output a detailed structured report.
        Return matching JSON with this structure:
        {
          "matchScore": integer from 20 to 100 representing ATS match efficiency,
          "missingKeywords": ["keyword 1", "keyword 2", "keyword 3", "keyword 4"],
          "formattingCritique": "Critique and suggestions regarding bullet metrics and resume visual structure.",
          "bulletRevisionDrafts": [
            { "original": "original bullet or typical phrasing from resume", "optimized": "restructured recruiter-attractive bullet with metrics starting with strong action verbs" }
          ],
          "summaryCritique": "Detailed critique of their professional summary, proposing precise edits."
        }

        Return only raw JSON.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      res.json(JSON.parse(response.text.trim()));
    } catch (error: any) {
      console.error("Resume optimizer error:", error);
      res.status(500).json({ error: "Failed to compile ATS scanner score." });
    }
  });

  // VITE OR STATIC PUBLIC FILES MIDDLEWARE CONFIGURATION
  if (process.env.NODE_ENV !== "production") {
    console.log("Serving application in Vite Development Handoff Mode.");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving application under compiled production static nodes.");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AetherPath Server] running perfectly on: http://localhost:${PORT}`);
  });
}

startServer();
