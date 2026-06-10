import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  DollarSign, 
  FlameKindling, 
  Bot, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  RefreshCcw, 
  Lightbulb 
} from "lucide-react";
import { FullCareerOdyssey, RoadmapMilestone, RoadmapPhase } from "../types";

interface RoadmapProps {
  odyssey: FullCareerOdyssey;
  onUpdateOdyssey: (updated: FullCareerOdyssey) => void;
  onMilestoneToggle: (phaseIndex: number, milestoneId: string) => void;
}

export default function RoadmapView({ 
  odyssey, 
  onUpdateOdyssey,
  onMilestoneToggle 
}: RoadmapProps) {
  
  const { phases } = odyssey;
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);
  
  const [pivotQuery, setPivotQuery] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);
  
  const handleToggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedMilestone(expandedMilestone === id ? null : id);
  };

  const triggerWhatIfPivot = async () => {
    if (!pivotQuery.trim()) return;
    
    setIsSimulating(true);
    try {
      const response = await fetch("/api/profile/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          odyssey: odyssey,
          pivotScenario: pivotQuery
        })
      });

      if (!response.ok) {
        throw new Error("Pivot response failed inside API server route.");
      }

      const mutatedOdyssey = await response.json();
      onUpdateOdyssey(mutatedOdyssey);
      setPivotQuery("");
    } catch (err) {
      console.error(err);
      alert("Strategic pivot network failed. Attempting offline simulated parameters.");
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="space-y-6" id="roadmap-view-tab">
      
      {/* Top Banner & Pivot Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Intro */}
        <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-widest bg-cyan-900/20 px-2 py-0.5 rounded border border-cyan-800/40">
              Interactive Blueprint
            </span>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white mt-3">
              Your Professional Career Odyssey Map
            </h1>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Below is your custom generative timeline, parsed by our executive HR neural models. Click milestones below to examine exact action logs, estimated salaries, and curriculum priorities. Checking milestones updates your Command Dashboard readiness scores.
            </p>
          </div>

          <div className="flex gap-4 mt-6 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>Phases Active: {phases.length}</span>
            </div>
            {odyssey.careerPivotLog && odyssey.careerPivotLog.length > 0 && (
              <div className="flex items-center gap-1.5 text-amber-400">
                <RefreshCcw className="w-3 h-3 animate-spin" style={{ animationDuration: "14s" }} />
                <span>Pivots Run: {odyssey.careerPivotLog.length}</span>
              </div>
            )}
          </div>
        </div>

        {/* Pivot Simulator widget */}
        <div id="whatif-simulator-widget" className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -bottom-12 -right-16 w-32 h-32 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-mono text-amber-400 uppercase tracking-widest">"What-If" Pivot Simulator</h3>
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5 leading-normal">
              Type any career redirect (e.g. "Pivot directly to Rust WebAssembly Core Dev" or "Transition into AI Agents Product Director") to see the model re-project your modules instantly!
            </p>
          </div>

          <div className="mt-4 space-y-2">
            <input
              id="input-pivot-query"
              disabled={isSimulating}
              type="text"
              placeholder="e.g. Pivot to smart contract engineer..."
              value={pivotQuery}
              onChange={(e) => setPivotQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && triggerWhatIfPivot()}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-650"
            />
            <button
              id="submit-pivot-btn"
              disabled={isSimulating || !pivotQuery.trim()}
              onClick={triggerWhatIfPivot}
              className="w-full py-2 bg-slate-800 hover:bg-slate-750 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 hover:border-amber-500 text-slate-300 font-mono text-xs rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              {isSimulating ? (
                <>
                  <RefreshCcw className="w-3.5 h-3.5 animate-spin" /> Simulating Realignment...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Run Pathway Simulation
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Career pivot logs if present */}
      {odyssey.careerPivotLog && odyssey.careerPivotLog.length > 0 && (
        <div className="bg-slate-950 border border-amber-500/15 p-4 rounded-xl text-xs space-y-1">
          <span className="text-[10px] text-amber-400 font-mono block uppercase tracking-wider">Simulation Sandbox Active Ledger:</span>
          {odyssey.careerPivotLog.map((logStr, key) => (
            <p key={key} className="text-slate-400 font-mono text-[11px]">→ {logStr}</p>
          ))}
        </div>
      )}

      {/* Main Roadmap Timeline Phases */}
      <div className="space-y-8 relative pl-4 md:pl-8 before:absolute before:inset-y-0 before:left-7 md:before:left-11 before:w-[1px] before:bg-slate-800/80" id="timeline-phases-container">
        
        {phases.map((phase, phaseIdx) => (
          <div key={phaseIdx} className="relative space-y-4">
            
            {/* Timeline Phase Node Marker */}
            <div className="flex items-center gap-4 relative -left-6 md:-left-10 z-10">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-900 border border-slate-750 flex items-center justify-center text-cyan-400 shadow-md">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{phase.timelineRange}</span>
                <h2 className="text-sm md:text-base font-bold text-slate-100 mt-0.5">{phase.title}</h2>
              </div>
            </div>

            {/* Milestones inside this Phase */}
            <div className="space-y-4 pt-1 pl-4 md:pl-6">
              {phase.milestones.map((milestone) => {
                const isExpanded = expandedMilestone === milestone.id;
                const isCompleted = milestone.status === "completed";
                const isInProgress = milestone.status === "in_progress";

                return (
                  <motion.div
                    key={milestone.id}
                    id={`milestone-node-${milestone.id}`}
                    layout="position"
                    onClick={(e) => handleToggleExpand(milestone.id, e)}
                    className={`p-5 rounded-xl border transition-all text-left block w-full relative overflow-hidden cursor-pointer ${
                      isCompleted 
                        ? "bg-slate-900/30 border-slate-800/40 opacity-70" 
                        : isInProgress
                          ? "bg-cyan-950/10 border-cyan-500/35 shadow-lg shadow-cyan-500/5"
                          : "bg-slate-900/60 border-slate-800/80 hover:border-slate-750"
                    }`}
                  >
                    {/* Status side indicators */}
                    <div className="flex justify-between items-start gap-4">
                      
                      <div className="flex items-start gap-3.5">
                        <button
                          id={`milestone-action-btn-${milestone.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onMilestoneToggle(phaseIdx, milestone.id);
                          }}
                          className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                            isCompleted 
                              ? "bg-cyan-500 border-cyan-400 text-slate-900" 
                              : "border-slate-700 text-slate-500 hover:neutral-800 active:neutral-900 hover:text-cyan-400"
                          }`}
                        >
                          {isCompleted && <CheckCircle2 className="w-4 h-4 text-slate-950" />}
                        </button>
                        
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] text-slate-500 font-mono uppercase">{milestone.estimatedTimeline}</span>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-mono font-bold ${
                              isCompleted 
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-900/40" 
                                : isInProgress
                                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-900/40"
                                  : "bg-slate-800 text-slate-400"
                            }`}>
                              {milestone.status.replace("_", " ")}
                            </span>
                          </div>
                          
                          <h3 className={`text-sm font-semibold tracking-normal mt-1.5 ${isCompleted ? "line-through text-slate-500" : "text-white"}`}>
                            {milestone.title}
                          </h3>
                          
                          <p className="text-xs text-slate-400 mt-1 leading-normal max-w-2xl font-sans">
                            {milestone.description}
                          </p>
                        </div>
                      </div>

                      <button 
                        id={`milestone-chevron-${milestone.id}`}
                        onClick={(e) => handleToggleExpand(milestone.id, e)}
                        className="text-slate-500 hover:text-slate-350 p-1 cursor-pointer shrink-0"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                    </div>

                    {/* Expandable sub logs containing learning plans / metrics */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-5 pt-5 border-t border-slate-800/80 space-y-4 text-xs overflow-hidden"
                        >
                          {/* Granular checklist actions */}
                          <div>
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-2.5">Specific Action Checklist:</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                              {milestone.actionPlan.map((stepStr, stepKey) => (
                                <div key={stepKey} className="flex gap-2 p-2.5 bg-slate-950 border border-slate-850 rounded-lg">
                                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                                  <span className="text-slate-300 leading-normal leading-[17px] font-sans">{stepStr}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Salary and Trends row */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono">
                            {milestone.salaryProjection && (
                              <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg flex items-center gap-2.5">
                                <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
                                <div>
                                  <span className="text-[9px] text-slate-500 block uppercase">Estimated Salary Lift</span>
                                  <span className="text-slate-200 text-xs font-semibold">{milestone.salaryProjection}</span>
                                </div>
                              </div>
                            )}

                            {milestone.marketTrendIndicator && (
                              <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg flex items-center gap-2.5">
                                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0" />
                                <div>
                                  <span className="text-[9px] text-slate-500 block uppercase">Strategic Catalyst Note</span>
                                  <span className="text-slate-200 text-[11px] leading-tight block">{milestone.marketTrendIndicator}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.div>
                );
              })}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
