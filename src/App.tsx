/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Compass, AlertCircle, RefreshCw, Layers } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Onboarding from "./components/Onboarding";
import DashboardHome from "./components/DashboardHome";
import RoadmapView from "./components/RoadmapView";
import SkillsHub from "./components/SkillsHub";
import InterviewArena from "./components/InterviewArena";
import ResumeForge from "./components/ResumeForge";
import MarketInsightsModule from "./components/MarketInsights";

import { FullCareerOdyssey } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("profiler");
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [odyssey, setOdyssey] = useState<FullCareerOdyssey | null>(null);

  // Load initialized cache state on mount
  useEffect(() => {
    try {
      const cached = localStorage.getItem("aetherpath_odyssey_v1");
      if (cached) {
        const parsed = JSON.parse(cached);
        setOdyssey(parsed);
        setActiveTab("dashboard");
      }
    } catch (e) {
      console.warn("Storage syncing not supported in iframe context:", e);
    }
  }, []);

  // Save changes to local caches for persistence on updates
  const handleUpdateOdyssey = (updated: FullCareerOdyssey) => {
    setOdyssey(updated);
    try {
      localStorage.setItem("aetherpath_odyssey_v1", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleOnboardingComplete = (newOdyssey: FullCareerOdyssey) => {
    handleUpdateOdyssey(newOdyssey);
    setActiveTab("dashboard");
  };

  // Toggle checklist milestones status in real time
  const handleMilestoneToggle = (phaseIndex: number, milestoneId: string) => {
    if (!odyssey) return;

    const updatedPhases = [...odyssey.phases];
    const phase = updatedPhases[phaseIndex];
    
    if (phase) {
      phase.milestones = phase.milestones.map((m) => {
        if (m.id === milestoneId) {
          const nextStatus = m.status === "completed" ? "not_started" : "completed";
          return { ...m, status: nextStatus };
        }
        return m;
      });
      
      // Calculate dynamic scores based on percentage goals
      const totalGoal = updatedPhases.reduce((acc, p) => acc + p.milestones.length, 0);
      const completedCount = updatedPhases.reduce(
        (acc, p) => acc + p.milestones.filter((m) => m.status === "completed").length,
        0
      );
      
      const skillsProgressPercent = totalGoal > 0 
        ? Math.round((completedCount / totalGoal) * 100) 
        : 0;

      // Adjust persona readiness metrics and mastery accordingly
      const updatedPersona = {
        ...odyssey.persona,
        keyMetrics: {
          ...odyssey.persona.keyMetrics,
          skillsMastery: Math.max(30, Math.min(100, Math.round(40 + (skillsProgressPercent * 0.6)))),
          readinessScore: Math.max(40, Math.min(100, Math.round(50 + (skillsProgressPercent * 0.5))))
        }
      };

      handleUpdateOdyssey({
        ...odyssey,
        persona: updatedPersona,
        phases: updatedPhases
      });
    }
  };

  // Instant pre-seed load for immediate workspace evaluation
  const handleLoadDemoPlan = () => {
    const demoOdyssey: FullCareerOdyssey = {
      profile: {
        name: "Devon Sterling",
        currentRole: "Mid Frontend Developer",
        targetRole: "Executive AI Systems Architect",
        experienceLevel: "Mid",
        coreSkills: ["React", "TypeScript", "Vite", "Node.js", "Tailwind CSS"],
        careerPersonality: "The Strategist",
        passions: ["AI Agent Systems", "UX Design", "Framer Motion", "Cloud Integration"]
      },
      persona: {
        roleTitle: "Executive AI Systems Architect",
        tagline: "Unifying Autonomous Agent Graphs with Pixel Aesthetics",
        archetype: "Apex Sovereign Architect",
        summary: "Devon has spent their mid-level career mastering the visual layers of Web client technology. To scale into deep tech architecture leadership, they are currently engineering robust backend Express API proxy routers, integrating Pinecone vector embedding databases, and conducting STAR behavior-led executive scenario audits.",
        strengths: [
          "Interactive Web application architecture using Vite compilation",
          "Advanced state orchestration and hook-level memoization patterns",
          "Aesthetics-led UI pacing and responsive styling systems"
        ],
        growthAreas: [
          "Scalable vector search and indexing parameters in Pincone db",
          "Server-side authentication authorization flow protocols",
          "High throughput multi-agent task execution graphs"
        ],
        keyMetrics: {
          readinessScore: 62,
          marketDemandScore: 94,
          skillsMastery: 55,
          opportunityRatio: 90
        }
      },
      phases: [
        {
          title: "Phase 1: Scale Server-Side Proxies",
          timelineRange: "0 - 6 Months",
          milestones: [
            {
              id: "demo-m1",
              title: "Deploy Express API route architectures",
              description: "Move key algorithmic computations to Node proxy nodes, concealing secrets on the server.",
              estimatedTimeline: "Month 1-2",
              status: "in_progress",
              actionPlan: [
                "Implement secure dotenv parameters across sandbox frames",
                "Integrate @google/genai named import constructors",
                "Measure query latencies over remote channels"
              ],
              salaryProjection: "$110,000",
              marketTrendIndicator: "Critical focus of modern security pipelines"
            },
            {
              id: "demo-m2",
              title: "Establish local vectors embedding caches",
              description: "Build semantic search layers for local project profiles using Pinecone databases.",
              estimatedTimeline: "Month 3-4",
              status: "not_started",
              actionPlan: [
                "Configure recursive text parsing hooks",
                "Measure spatial similarity distributions",
                "Optimize memory allocation bounds"
              ],
              salaryProjection: "$125,000",
              marketTrendIndicator: "Strong expansion of enterprise knowledge graphs"
            }
          ]
        },
        {
          title: "Phase 2: Master Leader Capabilities",
          timelineRange: "6 - 18 Months",
          milestones: [
            {
              id: "demo-m3",
              title: "Lead engineering release migrations",
              description: "Govern continuous performance monitoring scopes and conduct team architectural audits.",
              estimatedTimeline: "Year 1",
              status: "not_started",
              actionPlan: [
                "Map team KPI standards and performance matrix audits",
                "Architect server-side render pipelines",
                "Modernize structural build bundles"
              ],
              salaryProjection: "$145,000",
              marketTrendIndicator: "Scarcity of hybrid engineering directors"
            }
          ]
        },
        {
          title: "Phase 3: peak sovereign trajectory",
          timelineRange: "2 - 5 Years",
          milestones: [
            {
              id: "demo-m4",
              title: "Publish reference orchestration open-source frameworks",
              description: "Direct global AI agent scaling architectures and present results in leadership boards.",
              estimatedTimeline: "Years 2-3",
              status: "not_started",
              actionPlan: [
                "Construct standardized multi-agent graph adapters",
                "Deliver keynote presentations on next-gen UI integration",
                "Coordinate corporate secure systems migrations"
              ],
              salaryProjection: "$180,005+",
              marketTrendIndicator: "Supreme leadership ceiling inside elite enterprise parameters"
            }
          ]
        }
      ],
      skillsGap: [
        {
          skillName: "AI SDK Integration & Proxy",
          priority: "High",
          currentLevel: 4,
          targetLevel: 9,
          gapDescription: "Knows basic prompts, but requires experience in managing server-side controllers and setting up telemetry headers.",
          learningPath: {
            courses: [
              { title: "AI Engineering & Vector Pipeline", provider: "DeepLearning.AI", url: "https://www.deeplearning.ai", duration: "10 hours" }
            ],
            books: ["Generative Models in Javascript Projects"],
            projects: [
              {
                title: "Semantic Enterprise Search Interface",
                description: "An Express server proxy that accepts user inquiries, requests vector completions, and highlights matches with custom transitions.",
                difficulty: "Intermediate",
                technologies: ["Node.js", "Express", "Vite", "TypeScript"],
                deliverables: ["Modular route controllers", "Local client timeline display"]
              }
            ]
          }
        },
        {
          skillName: "Vector Storage & Memory Optimization",
          priority: "High",
          currentLevel: 3,
          targetLevel: 8,
          gapDescription: "Needs practical knowledge in chunk partition calculations and index setup.",
          learningPath: {
            courses: [
              { title: "Vector DB administration", provider: "Coursera", url: "https://www.coursera.org", duration: "4 weeks" }
            ],
            books: ["Mastering High Density Vector Data Tables"],
            projects: [
              {
                title: "Local Database Document Ingestion Pipe",
                description: "A console script partitioning text elements and inserting them to a remote Pinecone index.",
                difficulty: "Advanced",
                technologies: ["TypeScript", "Pinecone", "Express"],
                deliverables: ["Ingestion script with error bounds", "Latency analytics charts"]
              }
            ]
          }
        }
      ]
    };
    handleOnboardingComplete(demoOdyssey);
  };

  const handleResetProfile = () => {
    if (confirm("Are you sure you want to reset your career blueprint? This will wipe your simulated path settings.")) {
      setOdyssey(null);
      localStorage.removeItem("aetherpath_odyssey_v1");
      setActiveTab("profiler");
    }
  };

  return (
    <div className="flex bg-[#030712] min-h-screen text-slate-100 font-sans selection:bg-cyan-500/25 selection:text-white" id="aether-app-container">
      
      {/* Collapsible Sidebar Navigation Panel */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        collapsed={collapsed} 
        setCollapsed={setCollapsed}
        hasProfile={!!odyssey}
      />

      {/* Main Content Stage */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        
        {/* Top Minimal Dashboard Header */}
        <header className="h-16 border-b border-slate-900/60 bg-[#1b2652] backdrop-blur-md px-6 flex justify-between items-center z-30 sticky top-0">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest hidden sm:inline">
              AETHERPATH DEPLOYMENT NODE
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            {odyssey ? (
              <div className="flex items-center gap-3">
                <span className="text-slate-450 hidden md:inline">
                  ARCHITECT: <span className="text-white font-semibold">{odyssey.profile.name}</span>
                </span>
                
                <button
                  id="reset-profile-btn"
                  onClick={handleResetProfile}
                  className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 font-sans hover:text-red-400 hover:border-red-950/40 text-[10.5px] cursor-pointer transition-colors"
                >
                  Reset Path
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] text-slate-500 animate-pulse uppercase">Blueprint Not Loaded</span>
                <button 
                  id="demo-pre-load-btn"
                  onClick={handleLoadDemoPlan}
                  className="px-3 py-1 bg-gradient-to-r from-amber-500 to-amber-450 text-slate-950 font-sans font-semibold rounded hover:opacity-90 transition-opacity text-[10.5px] cursor-pointer"
                >
                  Load Demo Blueprint
                </button>
              </div>
            )}
          </div>
        </header>

        {/* View Router Stage with animated transitions */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              {/* Core Profiler Onboarding */}
              {activeTab === "profiler" && (
                <Onboarding 
                  onOnboardingComplete={handleOnboardingComplete}
                  initialData={odyssey?.profile}
                />
              )}

              {/* Odyssey command Home Dashboard */}
              {activeTab === "dashboard" && odyssey && (
                <DashboardHome 
                  odyssey={odyssey}
                  setActiveTab={setActiveTab}
                  onMilestoneToggle={handleMilestoneToggle}
                />
              )}

              {/* Visual timeline Explorer */}
              {activeTab === "roadmap" && odyssey && (
                <RoadmapView 
                  odyssey={odyssey}
                  onUpdateOdyssey={handleUpdateOdyssey}
                  onMilestoneToggle={handleMilestoneToggle}
                />
              )}

              {/* Skills and project template compiler */}
              {activeTab === "skills" && odyssey && (
                <SkillsHub odyssey={odyssey} />
              )}

              {/* Interview grading sandbox */}
              {activeTab === "interview" && odyssey && (
                <InterviewArena odyssey={odyssey} />
              )}

              {/* ATS resume optimizer and forge */}
              {activeTab === "resume" && odyssey && (
                <ResumeForge odyssey={odyssey} />
              )}

              {/* Global market intelligence and growth charts */}
              {activeTab === "insights" && odyssey && (
                <MarketInsightsModule odyssey={odyssey} />
              )}

              {/* Lock screen alert warning if they try to browse empty profile */}
              {!odyssey && activeTab !== "profiler" && (
                <div className="h-full flex flex-col justify-center items-center p-8 bg-slate-900/10 border border-slate-805 rounded-2xl max-w-lg mx-auto py-24 text-center space-y-4">
                  <AlertCircle className="w-12 h-12 text-slate-650" />
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Odyssey Coordinates Required</h3>
                  <p className="text-xs text-slate-450 leading-relaxed font-sans">
                    You haven't initialized your career odyssey profile yet. Click below to load our standard high-fidelity Demo blueprint or construct your own!
                  </p>
                  <div className="flex gap-3 justify-center pt-2">
                    <button
                      id="unlock-profiler-btn"
                      onClick={() => setActiveTab("profiler")}
                      className="px-4 py-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-sans font-semibold rounded-lg text-xs cursor-pointer shadow-md shadow-cyan-400/5 transition-colors"
                    >
                      Core Profiler Form
                    </button>
                    <button
                      id="unlock-demo-btn"
                      onClick={handleLoadDemoPlan}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-350 font-sans rounded-lg text-xs border border-slate-700 cursor-pointer transition-colors"
                    >
                      Instant Demo Map
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

    </div>
  );
}

