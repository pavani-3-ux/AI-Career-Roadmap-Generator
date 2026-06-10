import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  BookOpen, 
  ExternalLink, 
  Cpu, 
  Copy, 
  Check, 
  RefreshCcw, 
  Rocket, 
  CheckCircle,
  HelpCircle,
  GraduationCap
} from "lucide-react";
import { FullCareerOdyssey, SkillGapItem, StarterProject, CodeTemplate } from "../types";

interface SkillsHubProps {
  odyssey: FullCareerOdyssey;
}

export default function SkillsHub({ odyssey }: SkillsHubProps) {
  const { skillsGap } = odyssey;
  
  const [selectedSkillIndex, setSelectedSkillIndex] = useState<number>(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);
  const [generatedTemplates, setGeneratedTemplates] = useState<Record<string, CodeTemplate>>({});
  const [copied, setCopied] = useState(false);

  const activeSkill: SkillGapItem | undefined = skillsGap[selectedSkillIndex];

  const handleFetchCode = async (project: StarterProject) => {
    const trackingKey = `${activeSkill?.skillName}-${project.title}`;
    
    // Check if we've already generated and cached this template
    if (generatedTemplates[trackingKey]) {
      return;
    }

    setIsGeneratingCode(true);
    try {
      const response = await fetch("/api/skills/project-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skillName: activeSkill?.skillName,
          projectTitle: project.title,
          difficulty: project.difficulty
        })
      });

      if (!response.ok) {
        throw new Error("Failed to compile project starter templates.");
      }

      const codeTemplate: CodeTemplate = await response.json();
      setGeneratedTemplates((prev) => ({
        ...prev,
        [trackingKey]: codeTemplate
      }));
    } catch (err) {
      console.error(err);
      alert("Code engine is resolving system pathways. Let's retry in a second.");
    } finally {
      setIsGeneratingCode(false);
    }
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="skills-hub-module">
      {/* Left List of priority skills */}
      <div className="lg:col-span-4 space-y-3.5">
        <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl">
          <h2 className="text-sm font-bold text-white tracking-tight">Technical Deficit Indices</h2>
          <p className="text-[10px] text-slate-400 font-mono mt-0.5">PRIORITIZED GAP SPECTRUM</p>
        </div>

        <div className="space-y-2.5" id="skill-gap-list">
          {skillsGap.map((gap, index) => {
            const isSelected = selectedSkillIndex === index;
            return (
              <button
                id={`skill-gap-node-${index}`}
                key={gap.skillName}
                onClick={() => {
                  setSelectedSkillIndex(index);
                  setActiveProjectIndex(0);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer block relative overflow-hidden ${
                  isSelected 
                    ? "bg-cyan-500/10 border-cyan-405 shadow-md shadow-cyan-400/5" 
                    : "bg-slate-900/40 border-slate-800/60 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                    gap.priority === "High" 
                      ? "bg-red-500/15 text-red-400 border border-red-900/20" 
                      : gap.priority === "Medium"
                        ? "bg-amber-500/15 text-amber-400 border border-amber-900/20"
                        : "bg-teal-500/15 text-teal-400 border border-teal-900/20"
                  }`}>
                    {gap.priority} Priority
                  </span>
                  
                  <span className="text-[10px] text-slate-500 font-mono">
                    GAP: {gap.targetLevel - gap.currentLevel} LEVELS
                  </span>
                </div>

                <h3 className={`text-xs font-bold mt-2.5 ${isSelected ? "text-cyan-300" : "text-slate-250"}`}>
                  {gap.skillName}
                </h3>

                {/* Progress Mini Graph bar of skill current vs target */}
                <div className="mt-3.5 space-y-1">
                  <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                    <span>Level: {gap.currentLevel}/10</span>
                    <span>Goal: {gap.targetLevel}/10</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden flex">
                    <div className="bg-slate-700 h-full" style={{ width: `${gap.currentLevel * 10}%` }} />
                    <div className="bg-cyan-500 h-full opacity-60" style={{ width: `${(gap.targetLevel - gap.currentLevel) * 10}%` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right details workspace panel */}
      <div className="lg:col-span-8 space-y-6" id="skills-details-workspace">
        {activeSkill ? (
          <>
            {/* Core Gap detail report */}
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center">
                  <Cpu className="w-4.5 h-4.5 text-cyan-400" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white tracking-tight">{activeSkill.skillName} Detailed Gaps</h2>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">STRATEGIC SYLLABI REBALANCING</p>
                </div>
              </div>

              <p className="text-xs text-slate-350 mt-4 leading-relaxed font-sans pb-4 border-b border-slate-800/40">
                {activeSkill.gapDescription}
              </p>

              {/* Recommended Coursework & Books row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
                {/* Courses */}
                <div className="space-y-2.5">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-cyan-450" /> Curated Syllabus Links:
                  </span>
                  <div className="space-y-1.5">
                    {activeSkill.learningPath.courses.map((course, cIdx) => (
                      <a
                        key={cIdx}
                        href={course.url}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="p-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-lg flex justify-between items-center text-xs group transition-colors"
                      >
                        <div className="min-w-0 pr-2">
                          <span className="text-[10px] text-slate-500 font-mono uppercase">{course.provider} • {course.duration}</span>
                          <span className="block text-slate-300 font-medium truncate mt-0.5">{course.title}</span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Books */}
                <div className="space-y-2.5">
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-teal-450" /> Industry Master Reference Books:
                  </span>
                  <div className="space-y-1.5">
                    {activeSkill.learningPath.books.map((book, bIdx) => (
                      <div
                        key={bIdx}
                        className="p-2.5 bg-slate-950 border border-slate-850 rounded-lg text-xs flex gap-2.5"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                        <span className="text-slate-300 leading-normal font-sans">{book}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Suggested Starter Project Workspace */}
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Rocket className="w-4.5 h-4.5 text-amber-400" /> AI Suggested Recruiter Portfolio Projects
                </h3>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">BUILD THESE PROJECTS TO DOCK METRICS IN RESUMES</p>
              </div>

              {/* Projects toggle selectors */}
              <div className="flex gap-2.5 border-b border-slate-800 pb-3" id="portfolio-projects-toggles">
                {activeSkill.learningPath.projects.map((proj, idx) => (
                  <button
                    id={`project-toggle-btn-${idx}`}
                    key={idx}
                    onClick={() => setActiveProjectIndex(idx)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-sans cursor-pointer transition-colors ${
                      activeProjectIndex === idx
                        ? "bg-amber-400/10 border-amber-405 text-amber-300"
                        : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    {proj.title}
                  </button>
                ))}
              </div>

              {/* Active project card breakdown */}
              {activeSkill.learningPath.projects[activeProjectIndex] && (
                <div className="space-y-4" id="project-breakdown-card">
                  <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h4 className="text-xs font-bold text-white">{activeSkill.learningPath.projects[activeProjectIndex].title}</h4>
                        <span className="text-[9px] text-slate-500 font-mono">DIFFICULTY: {activeSkill.learningPath.projects[activeProjectIndex].difficulty.toUpperCase()}</span>
                      </div>
                      
                      {/* Interactive starter script query button */}
                      <button
                        id="generate-starter-code-btn"
                        disabled={isGeneratingCode}
                        onClick={() => handleFetchCode(activeSkill.learningPath.projects[activeProjectIndex])}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-45 border border-slate-750 text-[10px] text-cyan-400 font-mono uppercase rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {isGeneratingCode ? (
                          <>
                            <RefreshCcw className="w-3.5 h-3.5 animate-spin" /> Compiling Code...
                          </>
                        ) : (
                          <>
                            <Terminal className="w-3.5 h-3.5" /> Request AI Starter Templates
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed font-sans pt-1">
                      {activeSkill.learningPath.projects[activeProjectIndex].description}
                    </p>

                    <div>
                      <span className="text-[9px] text-slate-500 font-mono block mb-1.5">STACK TARGETS:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSkill.learningPath.projects[activeProjectIndex].technologies.map((t) => (
                          <span key={t} className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-800 rounded font-mono text-slate-350">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Render generated code block card */}
                  <AnimatePresence>
                    {(() => {
                      const trackingKey = `${activeSkill?.skillName}-${activeSkill.learningPath.projects[activeProjectIndex].title}`;
                      const template = generatedTemplates[trackingKey];
                      
                      if (!template) return null;

                      return (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="border border-slate-800 rounded-xl bg-slate-950 overflow-hidden text-xs"
                          id="workspace-code-block"
                        >
                          {/* Code Frame Header */}
                          <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center text-slate-400 font-mono text-[11px]">
                            <div className="flex items-center gap-2">
                              <Terminal className="w-4 h-4 text-cyan-405" />
                              <span className="font-semibold text-slate-200">{template.filename}</span>
                              <span className="text-slate-550 opacity-60">({template.language})</span>
                            </div>

                            <button
                              id="copy-template-code-btn"
                              onClick={() => handleCopyCode(template.code)}
                              className="px-2 py-1 bg-slate-950 border border-slate-800 text-slate-350 hover:text-white rounded hover:border-slate-650 flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              {copied ? <Check className="w-3.5 h-3.5 text-emerald-450" /> : <Copy className="w-3.5 h-3.5" />}
                              {copied ? "Copied" : "Copy Code"}
                            </button>
                          </div>

                          {/* Code Display container */}
                          <div className="p-4 overflow-x-auto max-h-[350px] bg-slate-950 font-mono text-xs leading-relaxed text-slate-300">
                            <pre className="whitespace-pre"><code>{template.code}</code></pre>
                          </div>

                          {/* Architect Critique footer */}
                          <div className="p-3.5 border-t border-slate-900 bg-slate-900/30 text-slate-400 font-sans leading-relaxed leading-[17px] text-[11px] border-b border-slate-800">
                            <span className="font-semibold text-slate-300 block mb-1">Architect Deployment Recommendation:</span>
                            {template.explanation}
                          </div>
                        </motion.div>
                      );
                    })()}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="p-12 bg-slate-900/10 border border-slate-800 rounded-2xl text-center text-xs text-slate-550 py-24">
            Select an engineering deficiency index on the left to activate syllabus realignment.
          </div>
        )}
      </div>
    </div>
  );
}
