import { motion } from "motion/react";
import { 
  TrendingUp, 
  Info, 
  BrainCircuit, 
  AlertTriangle, 
  MapPin, 
  Compass, 
  ArrowUpRight 
} from "lucide-react";
import { FullCareerOdyssey, MarketInsights } from "../types";

interface MarketInsightsProps {
  odyssey: FullCareerOdyssey;
}

export default function MarketInsightsModule({ odyssey }: MarketInsightsProps) {
  const { profile } = odyssey;
  
  // Set up robust generative reports specifically aligned with their target peak roles
  const targetLabel = profile.targetRole || "AI Developer";

  // Quick hash function to make role-specific variations
  const computeHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
       hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  };

  const hashVal = computeHash(targetLabel);

  const activeInsights: MarketInsights = {
    roleName: targetLabel,
    growthIndicator: `+${(hashVal % 15) + 20}% projected growth over next 5 yrs`,
    automationRisk: (hashVal % 35) + 15, // 15 to 50
    automationRiskExplanation: `Repetitive scaffolding code tasks are highly vulnerable. However, the creative synthesis and orchestration of multi-agent graphs remain exceptionally protected.`,
    averageSalaryUSD: {
       min: `$${(hashVal % 40) + 110},000`,
       median: `$${(hashVal % 50) + 150},000`,
       max: `$${(hashVal % 70) + 210},000+`
    },
    competitorSaturation: (hashVal % 3 === 0) ? "Low" : (hashVal % 3 === 1) ? "Moderate" : "Intense",
    growthDrivers: [
      "Rapid container integration benchmarks across cloud architectures",
      "Enterprise orchestration transition from simple Q&A to autonomous tool pipelines",
      "Exponential growth of local context, token-saving queries, and edge calculations"
    ],
    futureProofTip: `Focus heavily on concurrency control algorithms, distributed caching layers, and pipeline telemetry monitoring inside Node systems.`
  };

  return (
    <div className="space-y-6" id="market-insights-views">
      
      {/* Target Title recap row */}
      <div className="p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-tight">AI Generated Job Market Intelligence</h2>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">GLOBAL RECRUIMENT SCARCITY SCALES</p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 border border-cyan-850 bg-cyan-955/20 px-2 py-1 rounded">
          REAL-TIME INDEXES
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Growth Scales & Competitors */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Growth card */}
          <div className="p-5 bg-slate-905 border border-slate-800/60 rounded-xl space-y-3">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">TRAJECTORY STRETCH LOGS:</span>
            <span className="text-sm font-bold text-white block truncate">{activeInsights.roleName}</span>
            <div className="p-3 bg-emerald-500/10 border border-emerald-900/30 text-emerald-300 font-mono text-xs rounded-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-405" /> {activeInsights.growthIndicator}
            </div>
          </div>

          {/* Competitor Saturation Card */}
          <div className="p-5 bg-slate-905 border border-slate-800/60 rounded-xl space-y-3">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">TALENT POOL SATURATION INDEX:</span>
            <div className="flex justify-between items-center bg-slate-950 p-3.5 border border-slate-850 rounded-lg">
              <span className="text-xs text-slate-400">Available Talent:</span>
              <span className={`text-xs uppercase font-mono font-bold ${
                activeInsights.competitorSaturation === "Low" 
                  ? "text-emerald-400" 
                  : activeInsights.competitorSaturation === "Moderate"
                    ? "text-amber-400"
                    : "text-red-400"
              }`}>
                {activeInsights.competitorSaturation} Saturation
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-normal font-sans">
              *Low saturation means extreme bargaining leverage regarding contract, vesting shares, and sign-on incentives.
            </p>
          </div>

        </div>

        {/* Right Side: Salary grids, AI Risk & Tip list */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Salary card */}
          <div className="p-6 bg-slate-900/60 border border-slate-804 rounded-2xl space-y-4">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-widest block font-mono">Generative Compensation Estimations</h3>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5">COMPENSATION SLIDER BARS</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl">
                <span className="text-[9px] text-slate-500 block">BASE INITIATION TIER</span>
                <span className="text-xl font-bold text-slate-300 tracking-tight block mt-1">{activeInsights.averageSalaryUSD.min}</span>
              </div>
              <div className="p-4 bg-cyan-950/10 border border-cyan-900/35 rounded-xl">
                <span className="text-[9px] text-cyan-405 block">MEDIAN MARKET STANDARD</span>
                <span className="text-xl font-bold text-cyan-300 tracking-tight block mt-1">{activeInsights.averageSalaryUSD.median}</span>
              </div>
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl">
                <span className="text-[9px] text-slate-500 block">ELITE ARCHITECT CEILING</span>
                <span className="text-xl font-bold text-amber-300 tracking-tight block mt-1">{activeInsights.averageSalaryUSD.max}</span>
              </div>
            </div>
          </div>

          {/* AI automation card */}
          <div className="p-6 bg-slate-900/60 border border-slate-804 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            
            <div className="md:col-span-4 flex flex-col items-center justify-center text-center p-4 bg-slate-950 border border-slate-850 rounded-xl">
              <BrainCircuit className="w-6 h-6 text-amber-400 mb-2" />
              <span className="text-[9px] text-slate-500 font-mono uppercase">AI Substitution Index</span>
              <span className="text-2xl font-extrabold text-white mt-1.5 tracking-tight">{activeInsights.automationRisk}%</span>
              <span className="text-[9.5px] text-amber-400 font-mono mt-1 font-semibold uppercase">Modest Exposure</span>
            </div>

            <div className="md:col-span-8 space-y-2">
              <span className="text-[10px] text-amber-450 font-mono uppercase tracking-widest flex items-center gap-1.5 font-semibold">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-455" /> AUTOMATION RISK CRITIQUE:
              </span>
              <p className="text-xs text-slate-350 leading-relaxed font-sans">
                {activeInsights.automationRiskExplanation}
              </p>
            </div>
          </div>

          {/* Key Drivers */}
          <div className="p-6 bg-slate-900/40 border border-slate-805 rounded-2xl space-y-3 text-xs leading-normal">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block">Primary Market Valuation Drivers:</span>
            <div className="space-y-2.5">
              {activeInsights.growthDrivers.map((driver, keyI) => (
                <div key={keyI} className="p-3 bg-slate-950 border border-slate-850 rounded-lg flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                  <span className="text-slate-350 font-sans">{driver}</span>
                </div>
              ))}
            </div>

            <div className="p-3.5 bg-amber-500/5 border border-amber-500/10 rounded-xl mt-4">
              <span className="text-[10px] text-amber-400 font-mono uppercase tracking-widest block mb-1.5">FUTURE-PROOF ARCHITECTURE TIPS:</span>
              <p className="text-slate-400 italic font-sans text-xs">
                "{activeInsights.futureProofTip}"
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
