import { motion } from "motion/react";
import { 
  Award, 
  TrendingUp, 
  Gauge, 
  Layers, 
  Flame, 
  Quote, 
  CheckCircle2, 
  Briefcase, 
  CircleDot, 
  Compass, 
  ArrowUpRight 
} from "lucide-react";
import { FullCareerOdyssey, RoadmapMilestone } from "../types";

interface DashboardProps {
  odyssey: FullCareerOdyssey;
  setActiveTab: (tab: string) => void;
  onMilestoneToggle: (phaseIndex: number, milestoneId: string) => void;
}

export default function DashboardHome({ 
  odyssey, 
  setActiveTab, 
  onMilestoneToggle 
}: DashboardProps) {
  
  const { persona, phases } = odyssey;

  // Track daily streak (local mock calculation)
  const streak = 6;

  // Local static oracle tarot quotes mapping
  const oracleQuotes = [
    { text: "Your technical core is robust, but the true paradigm shift occurs when you orchestrate separate systems autonomously rather than writing simple components. Push into APIs today.", author: "AetherPath Oracle" },
    { text: "Market scarcity is your leverage. Relational lockups are expensive—optimize your indexed transaction concurrency and design for failover bounds.", author: "AetherPath Oracle" },
    { text: "AI is not replacing constructors; it is replacing non-adaptive executors. Position your persona as the orchestrator of neural agent graphs.", author: "AetherPath Oracle" },
    { text: "The cleanest template is not the one with the most lines of code, but the one that aligns modules seamlessly under peak pressure.", author: "AetherPath Oracle" }
  ];

  // Pick quote based on hash of target name to keep it consistent yet unique
  const quoteIndex = (odyssey.profile.name.charCodeAt(0) || 0) % oracleQuotes.length;
  const activeQuote = oracleQuotes[quoteIndex];

  // Accumulate all milestones to show immediate action steps (Phase 1, incomplete milestones)
  const immediateDirectives: { phaseIndex: number; milestone: RoadmapMilestone }[] = [];
  phases.forEach((phase, phaseIdx) => {
    phase.milestones.forEach((milestone) => {
      if (milestone.status !== "completed") {
        immediateDirectives.push({ phaseIndex: phaseIdx, milestone });
      }
    });
  });

  // Limit list to top 3 for optimal visual density
  const visibleDirectives = immediateDirectives.slice(0, 3);

  // Quick total percentage milestone progress calculation
  const totalMilestones = phases.reduce((acc, p) => acc + p.milestones.length, 0);
  const completedMilestones = phases.reduce(
    (acc, p) => acc + p.milestones.filter(m => m.status === "completed").length, 
    0
  );
  const overallProgressPercent = totalMilestones > 0 
    ? Math.round((completedMilestones / totalMilestones) * 100) 
    : 0;

  return (
    <div className="space-y-6" id="dashboard-home-view">
      
      {/* Top Welcome Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Archetype & Bio Card */}
        <div id="archetype-hero-card" className="lg:col-span-2 bg-slate-900/45 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 via-transparent to-transparent rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/25 rounded-md text-[10px] text-cyan-400 font-mono uppercase tracking-widest">
                Archetype: {persona.archetype}
              </span>
              
              <div className="flex items-center gap-1.5 text-amber-400 font-mono text-xs">
                <Flame className="w-4 h-4 fill-amber-500/20 animate-bounce" />
                <span>STREAK: {streak} DAYS</span>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-4">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-300">{odyssey.profile.name}</span>
            </h1>

            <p className="text-slate-400 text-sm mt-3 leading-relaxed max-w-2xl font-sans">
              {persona.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-800/60">
            <div>
              <span className="text-[10px] text-slate-500 font-mono uppercase">Key Strengths</span>
              <ul className="space-y-1.5 mt-2">
                {persona.strengths.slice(0, 2).map((str, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-center gap-2 font-sans truncate">
                    <CircleDot className="w-3 h-3 text-cyan-400 shrink-0" />
                    {str}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-mono uppercase">Growth Vectors</span>
              <ul className="space-y-1.5 mt-2">
                {persona.growthAreas.slice(0, 2).map((area, i) => (
                  <li key={i} className="text-xs text-slate-300 flex items-center gap-2 font-sans truncate">
                    <Compass className="w-3 h-3 text-teal-400 shrink-0" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* AI Tarot advice card */}
        <div id="ai-tarot-card" className="bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-16 -right-16 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex justify-between items-center">
            <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
              <Quote className="w-4 h-4 text-amber-400" />
            </div>
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">Active Oracle Reading</span>
          </div>

          <div className="my-6">
            <p className="text-xs font-serif italic text-slate-200 leading-normal leading-[19px] relative z-10">
              "{activeQuote.text}"
            </p>
          </div>

          <div className="border-t border-slate-800/60 pt-3 flex justify-between items-center">
            <span className="text-[10px] text-slate-500 font-mono">{activeQuote.author}</span>
            <button
              id="goto-insights-btn"
              onClick={() => setActiveTab("insights")}
              className="text-[10px] text-cyan-400 hover:text-cyan-300 font-mono uppercase flex items-center gap-1 cursor-pointer"
            >
              Analyze Trends <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row Grid  */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="dashboard-metrics-grid">
        {/* Metric 1 */}
        <div className="bg-slate-905 border border-slate-800/60 rounded-xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-[10px] font-mono uppercase tracking-wider">Readiness Score</span>
            <Gauge className="w-4 h-4 text-cyan-450" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-white tracking-tight">{persona.keyMetrics.readinessScore}%</span>
            <span className="text-[10px] text-emerald-400 font-mono">+4% this wk</span>
          </div>
          <div className="w-full bg-slate-800 h-1 mt-3 rounded-full overflow-hidden">
            <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${persona.keyMetrics.readinessScore}%` }} />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-slate-905 border border-slate-800/60 rounded-xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-[10px] font-mono uppercase tracking-wider">Skills Mastery</span>
            <Layers className="w-4 h-4 text-teal-450" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-white tracking-tight">{persona.keyMetrics.skillsMastery}%</span>
            <span className="text-[10px] text-cyan-400 font-mono">2 modules left</span>
          </div>
          <div className="w-full bg-slate-800 h-1 mt-3 rounded-full overflow-hidden">
            <div className="bg-teal-400 h-full rounded-full" style={{ width: `${persona.keyMetrics.skillsMastery}%` }} />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-slate-905 border border-slate-800/60 rounded-xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-[10px] font-mono uppercase tracking-wider">Market Demand</span>
            <TrendingUp className="w-4 h-4 text-amber-450" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-white tracking-tight">{persona.keyMetrics.marketDemandScore}%</span>
            <span className="text-[10px] text-amber-400 font-mono">Strong Surge</span>
          </div>
          <div className="w-full bg-slate-800 h-1 mt-3 rounded-full overflow-hidden">
            <div className="bg-amber-450 h-full rounded-full" style={{ width: `${persona.keyMetrics.marketDemandScore}%` }} />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-slate-905 border border-slate-800/60 rounded-xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-[10px] font-mono uppercase tracking-wider">Scarcity Premium</span>
            <Award className="w-4 h-4 text-emerald-450" />
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-white tracking-tight">{persona.keyMetrics.opportunityRatio}%</span>
            <span className="text-[10px] text-emerald-400 font-mono">Tier 1 Scarcity</span>
          </div>
          <div className="w-full bg-slate-800 h-1 mt-3 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${persona.keyMetrics.opportunityRatio}%` }} />
          </div>
        </div>
      </div>

      {/* Main Mid Section: Immediate Action Items VS Project Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Core Checklist Directives */}
        <div className="lg:col-span-3 bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-800/50">
            <div>
              <h2 className="text-base font-bold text-white">Interactive Action Directives</h2>
              <p className="text-xs text-slate-400 font-mono mt-0.5">ACTIVE MILISTONES TO COMPLETE</p>
            </div>
            <button
              id="goto-roadmap-btn"
              onClick={() => setActiveTab("roadmap")}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-mono uppercase font-semibold cursor-pointer"
            >
              Examine Full Tree
            </button>
          </div>

          <div className="space-y-3.5 pt-1" id="active-directives-list">
            {visibleDirectives.length > 0 ? (
              visibleDirectives.map(({ phaseIndex, milestone }) => (
                <div 
                  key={milestone.id}
                  className="p-4 bg-slate-950 border border-slate-850 hover:border-slate-800 rounded-xl transition-all flex items-start gap-4 cursor-pointer"
                  onClick={() => onMilestoneToggle(phaseIndex, milestone.id)}
                >
                  <button 
                    id={`toggle-milestone-${milestone.id}`}
                    className="mt-0.5 w-5 h-5 rounded border border-slate-750 flex items-center justify-center shrink-0 text-cyan-400 hover:bg-cyan-500/10 cursor-pointer"
                  >
                    {milestone.status === "completed" && <CheckCircle2 className="w-4 h-4 text-cyan-400 fill-cyan-400/10" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] text-slate-500 font-mono block uppercase">{milestone.estimatedTimeline}</span>
                    <h3 className={`text-xs font-semibold mt-1 tracking-normal ${milestone.status === "completed" ? "line-through text-slate-500" : "text-slate-200"}`}>
                      {milestone.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 lines-clamp-2">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs py-12">
                All outstanding parameters resolved! Your profile is configured for peak trajectory.
              </div>
            )}
          </div>
        </div>

        {/* Interactive Stats progress view */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Odyssey Calibration</h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">MILESTONE DENSITY DISTRIBUTION</p>
            
            <div className="mt-8 flex justify-center items-center relative">
              {/* Custom SVG Dial */}
              <svg className="w-36 h-36 transform -rotate-90">
                <circle cx="72" cy="72" r="54" className="stroke-slate-800 stroke-2 fill-none" />
                <motion.circle 
                  cx="72" 
                  cy="72" 
                  r="54" 
                  className="stroke-cyan-400 stroke-[5px] fill-none" 
                  strokeDasharray="339.29" 
                  initial={{ strokeDashoffset: 339.29 }}
                  animate={{ strokeDashoffset: 339.29 - (339.29 * overallProgressPercent) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl md:text-2xl font-bold text-white tracking-tighter">{overallProgressPercent}%</span>
                <span className="text-[9px] text-slate-550 font-mono uppercase">Full Progress</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-6 border-t border-slate-800/60 mt-6 text-xs text-slate-400">
            <div className="flex justify-between">
              <span>Completed Goals:</span>
              <span className="font-mono text-white text-xs">{completedMilestones} / {totalMilestones}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Duration to Peak:</span>
              <span className="font-mono text-white text-xs">2.5 Years Baseline</span>
            </div>
            <div className="flex justify-between">
              <span>Next Core Assessment:</span>
              <span className="font-mono text-amber-400 text-xs flex items-center gap-1 font-semibold">
                Skills Audit Pending
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
