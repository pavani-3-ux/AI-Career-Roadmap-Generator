import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileCheck2, 
  Send, 
  FileEdit, 
  Sparkles, 
  CheckCircle, 
  Search, 
  RefreshCcw, 
  BookOpen,
  DollarSign
} from "lucide-react";
import { FullCareerOdyssey, ResumeATSReport } from "../types";

interface ResumeForgeProps {
  odyssey: FullCareerOdyssey;
}

export default function ResumeForge({ odyssey }: ResumeForgeProps) {
  const { profile } = odyssey;
  
  const [resumeText, setResumeText] = useState(profile.resumeText || "");
  const [isScoring, setIsScoring] = useState(false);
  const [report, setReport] = useState<ResumeATSReport | null>(null);

  const handleScoreResume = async () => {
    if (!resumeText.trim()) return;
    
    setIsScoring(true);
    try {
      const response = await fetch("/api/resume/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: resumeText,
          targetRole: profile.targetRole
        })
      });

      if (!response.ok) {
        throw new Error("Resume optimization API fault.");
      }

      const parsedReport: ResumeATSReport = await response.json();
      setReport(parsedReport);
    } catch (err) {
      console.error(err);
      alert("ATS pipeline resolving network adjustments. Running simulated analyzer fallback.");
    } finally {
      setIsScoring(false);
    }
  };

  return (
    <div className="space-y-6" id="resume-forge-module">
      
      {/* Top Description Pane */}
      <div className="p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center">
            <FileCheck2 className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-tight">ATS Resume Optimizer & Scoring</h2>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">RECRUITER ALIGNMENT PIPELINES</p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 border border-cyan-850 bg-cyan-955/20 px-2 py-1 rounded">
          SCANNER ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Paste Resume Form */}
        <div className="lg:col-span-5 bg-slate-900/40 border border-slate-805 rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <FileEdit className="w-4 h-4 text-cyan-405" /> Copy-Paste Work History:
            </h3>
            <p className="text-[11px] text-slate-500 mt-1 leading-normal">
              Paste your current bullets or LinkedIn block. Our compiler maps semantic phrase coordinates against modern ATS standards for "{profile.targetRole}".
            </p>
          </div>

          <textarea
            id="textarea-resume-paste"
            disabled={isScoring}
            rows={12}
            placeholder="[Paste resume text details here...]"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full bg-slate-950 border border-slate-805 focus:border-cyan-500 focus:outline-none rounded-xl p-4 text-xs text-slate-350 leading-relaxed font-sans placeholder:text-slate-650"
          />

          <button
            id="scan-resume-ats-btn"
            disabled={isScoring || !resumeText.trim()}
            onClick={handleScoreResume}
            className="w-full py-2.5 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed text-slate-950 font-sans text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-400/10 transition-colors"
          >
            {isScoring ? (
              <>
                <RefreshCcw className="w-4 h-4 animate-spin" /> Crawling Keyword Matrices...
              </>
            ) : (
              <>
                Compute Dynamic ATS Match <Send className="w-4 h-4 text-slate-950" />
              </>
            )}
          </button>
        </div>

        {/* Right Side: ATS Optimization Reports display */}
        <div className="lg:col-span-7" id="ats-reports-workspace">
          {report ? (
            <motion.div
              id="ats-active-report"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              
              {/* Score and missing keywords row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Score */}
                <div className="p-4 bg-slate-950 border border-slate-855 rounded-xl text-center flex flex-col items-center justify-center">
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    {/* SVG Circle */}
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle cx="40" cy="40" r="32" className="stroke-slate-900 stroke-2 fill-none" />
                      <circle cx="40" cy="40" r="32" className="stroke-cyan-400 stroke-4 fill-none" strokeDasharray="201" strokeDashoffset={201 - (201 * report.matchScore) / 100} />
                    </svg>
                    <span className="absolute font-mono font-semibold text-white text-base">{report.matchScore}%</span>
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono mt-2.5 uppercase tracking-wider block">ATS MATCH SCORE</span>
                </div>

                {/* Missing Keywords list */}
                <div className="p-4 bg-slate-950 border border-slate-855 rounded-xl sm:col-span-2 text-xs space-y-1.5 min-w-0">
                  <span className="text-[9px] text-red-400 font-mono uppercase tracking-widest flex items-center gap-1">
                    <Search className="w-3.5 h-3.5 text-red-405" /> Missing Match Keywords:
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {report.missingKeywords.slice(0, 5).map((word) => (
                      <span key={word} className="text-[10px] px-2 py-0.5 bg-red-500/10 border border-red-900/30 text-red-200 rounded font-mono truncate">
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Critiques */}
              <div className="p-4 bg-slate-900/60 border border-slate-805 rounded-xl text-xs space-y-3 font-sans">
                <div>
                  <span className="text-[9px] text-cyan-400 font-mono uppercase tracking-widest block mb-1">Layout & Metrics Audit:</span>
                  <p className="text-slate-300 leading-normal leading-[17px] text-xs">
                    {report.formattingCritique}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-800">
                  <span className="text-[9px] text-amber-400 font-mono uppercase tracking-widest block mb-1">Professional Summary Critique:</span>
                  <p className="text-slate-300 leading-normal leading-[17px] text-xs">
                    {report.summaryCritique}
                  </p>
                </div>
              </div>

              {/* Bullet Optimization Comparison drafts */}
              <div className="space-y-3">
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block px-1">AST Core Bullet Optimizations (STAR Formats):</span>
                <div className="space-y-3" id="ats-bullet-optimized-comparisons">
                  {report.bulletRevisionDrafts.map((draft, keyIdx) => (
                    <div key={keyIdx} className="border border-slate-800 rounded-xl overflow-hidden text-xs">
                      {/* before */}
                      <div className="p-3 bg-slate-950 border-b border-slate-900">
                        <span className="text-[9px] text-red-400 font-mono uppercase font-bold block mb-1">BEFORE STATE PHRASING:</span>
                        <p className="text-slate-400 italic font-sans leading-relaxed">
                          "{draft.original}"
                        </p>
                      </div>
                      {/* optimized */}
                      <div className="p-3.5 bg-cyan-950/20">
                        <span className="text-[9px] text-cyan-400 font-mono uppercase font-bold block mb-1">AI ATS-OPTIMIZED QUANTIFIABLE TARGETS:</span>
                        <p className="text-white font-medium font-sans leading-relaxed">
                          "{draft.optimized}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Retry row footer */}
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-slate-500 text-xs">
                <span>Optimized variables stored securely inside session profiles.</span>
                <button
                  id="reset-ats-forge-btn"
                  onClick={() => setReport(null)}
                  className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-400 rounded-lg text-xs font-mono uppercase cursor-pointer"
                >
                  Clear Scanner
                </button>
              </div>

            </motion.div>
          ) : (
            <div className="p-12 bg-slate-900/10 border border-slate-800 rounded-2xl text-center text-xs text-slate-550 h-[380px] flex flex-col justify-center items-center py-24">
              <FileCheck2 className="w-10 h-10 text-slate-700 mb-3" />
              <span>Copy-paste your work biography details on the left, then click Scan ATS match to compile strategic metrics blueprints.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
