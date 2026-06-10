import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  User, 
  Briefcase, 
  Smile, 
  FileText, 
  BrainCircuit, 
  Layers, 
  Check, 
  Target 
} from "lucide-react";
import { OnboardingData, FullCareerOdyssey } from "../types";

interface OnboardingProps {
  onOnboardingComplete: (odyssey: FullCareerOdyssey) => void;
  initialData?: OnboardingData;
}

export default function Onboarding({ onOnboardingComplete, initialData }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPhase, setGenerationPhase] = useState(0);

  const [formData, setFormData] = useState<OnboardingData>(initialData || {
    name: "",
    currentRole: "",
    targetRole: "",
    experienceLevel: "Mid",
    coreSkills: [],
    careerPersonality: "The Creator",
    passions: [],
    resumeText: ""
  });

  const [newSkill, setNewSkill] = useState("");
  const [newPassion, setNewPassion] = useState("");

  const presetSkills = [
    "React", "TypeScript", "Tailwind CSS", "Node.js", "Python", 
    "Machine Learning", "PostgreSQL", "Next.JS", "Docker", "Go", 
    "Systems Design", "Product Management", "Data Analytics"
  ];

  const corePersonalities = [
    { name: "The Creator", desc: "Builds, codes, and pioneers highly interactive solutions, thriving in execution." },
    { name: "The Strategist", desc: "Maps macro patterns, optimizes workflow velocity, and loves market matrices." },
    { name: "The Researcher", desc: "Analyzes algorithmic complexities, token allocations, and safety boundaries." },
    { name: "The Executive", desc: "Orchestrates teams, ensures release compliance, and drives metrics." }
  ];

  const presetPassions = [
    "SaaS Architecture", "AI Agent Graphs", "UI/UX Aesthetic Micro-animations", 
    "Cloud Scale Optimization", "Semantic Vector Search", "Web3 Systems", "Open Source Support"
  ];

  const loadMessages = [
    "Structuring deep career DNA coordinates...",
    "Aligning model vectors with target market dynamics...",
    "Quantizing strategic gap nodes and recommended coursework...",
    "Architecting high-fidelity mock interview templates...",
    "Drafting customizable GitHub-grade starter repositories...",
    "AetherPath Career Odyssey generation completed!"
  ];

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 3));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  const toggleSkill = (skill: string) => {
    setFormData(prev => {
      const skills = prev.coreSkills.includes(skill)
        ? prev.coreSkills.filter(s => s !== skill)
        : [...prev.coreSkills, skill];
      return { ...prev, coreSkills: skills };
    });
  };

  const addCustomSkill = () => {
    if (newSkill.trim() && !formData.coreSkills.includes(newSkill.trim())) {
      setFormData(prev => ({ ...prev, coreSkills: [...prev.coreSkills, newSkill.trim()] }));
      setNewSkill("");
    }
  };

  const togglePassion = (passion: string) => {
    setFormData(prev => {
      const passions = prev.passions.includes(passion)
        ? prev.passions.filter(p => p !== passion)
        : [...prev.passions, passion];
      return { ...prev, passions };
    });
  };

  const addCustomPassion = () => {
    if (newPassion.trim() && !formData.passions.includes(newPassion.trim())) {
      setFormData(prev => ({ ...prev, passions: [...prev.passions, newPassion.trim()] }));
      setNewPassion("");
    }
  };

  const triggerOdysseyGeneration = async () => {
    if (!formData.name || !formData.targetRole) return;
    
    setIsGenerating(true);
    setGenerationPhase(0);
    
    // Smooth loading simulation interval
    const loadingInterval = setInterval(() => {
      setGenerationPhase(p => {
        if (p < loadMessages.length - 2) {
          return p + 1;
        }
        return p;
      });
    }, 1800);

    try {
      const response = await fetch("/api/profile/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        throw new Error("Generation failure inside Express channel.");
      }
      
      const odysseyData = await response.json();
      
      // Complete loading transition
      setGenerationPhase(loadMessages.length - 1);
      setTimeout(() => {
        clearInterval(loadingInterval);
        onOnboardingComplete(odysseyData);
        setIsGenerating(false);
      }, 1000);

    } catch (err) {
      console.error(err);
      clearInterval(loadingInterval);
      setIsGenerating(false);
      alert("Odyssey generator encountered a server path interruption. Let's proceed with offline parameters.");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4" id="onboarding-module">
      <AnimatePresence mode="wait">
        {!isGenerating ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
          >
            {/* Form Title Header */}
            <div className="p-6 md:p-8 border-b border-slate-800/60 bg-slate-950/40 relative">
              <div className="absolute top-1/2 right-8 -translate-y-1/2 w-48 h-12 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                  <BrainCircuit className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">AI Career Profiler</h1>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">STEP {step} OF 3: ALIGN YOUR PARAMETERS</p>
                </div>
              </div>

              {/* Progress Bar indicator */}
              <div className="w-full bg-slate-800 h-1 mt-6 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: "33%" }} 
                  animate={{ width: `${step * 33.3}%` }} 
                  className="bg-gradient-to-r from-cyan-400 via-teal-400 to-amber-400 h-full rounded-full"
                />
              </div>
            </div>

            {/* Inner Step Layouts */}
            <div className="p-6 md:p-8 space-y-6">
              
              {/* STEP 1: PERSONAL COORDINATES */}
              {step === 1 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                  id="step-1-coordinates"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Architect Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-500" />
                        <input
                          id="input-applicant-name"
                          type="text"
                          required
                          placeholder="e.g. Rachel Foster"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-3.5 pl-11 pr-4 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none transition-colors font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Current Title / Role</label>
                      <div className="relative">
                        <Briefcase className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-500" />
                        <input
                          id="input-current-role"
                          type="text"
                          placeholder="e.g. Junior Product Designer"
                          value={formData.currentRole}
                          onChange={(e) => setFormData(prev => ({ ...prev, currentRole: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-3.5 pl-11 pr-4 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Target Career Peak (North Star Goal)</label>
                    <div className="relative">
                      <Target className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-500" />
                      <input
                        id="input-target-role"
                        type="text"
                        required
                        placeholder="e.g. Principal AI Product Lead & Architect"
                        value={formData.targetRole}
                        onChange={(e) => setFormData(prev => ({ ...prev, targetRole: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl py-3.5 pl-11 pr-4 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none transition-colors"
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5 font-sans">What target role are you pushing for? Our AI model builds the roadmap explicitly to bridge this gap.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Experience Seniority Bracket</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {(["Entry", "Mid", "Senior", "Executive"] as OnboardingData["experienceLevel"][]).map((level) => (
                        <button
                          key={level}
                          id={`bracket-${level}`}
                          onClick={() => setFormData(prev => ({ ...prev, experienceLevel: level }))}
                          className={`py-3 px-4 rounded-xl border text-sm font-sans transition-all text-center cursor-pointer ${
                            formData.experienceLevel === level
                              ? "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-md shadow-cyan-400/5"
                              : "bg-slate-950 border-slate-800/85 hover:border-slate-750 text-slate-400"
                          }`}
                        >
                          {level} Level
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: AMBITION & ATTUNEMENT */}
              {step === 2 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                  id="step-2-ambition"
                >
                  {/* Skill Tagging */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5">Your Core Active Skills (Select & Add)</label>
                    
                    {/* Presets Grid */}
                    <div className="flex flex-wrap gap-2 mb-3 max-h-[140px] overflow-y-auto pr-2">
                      {presetSkills.map((skill) => {
                        const isSelected = formData.coreSkills.includes(skill);
                        return (
                          <button
                            key={skill}
                            onClick={() => toggleSkill(skill)}
                            className={`px-3 py-1.5 rounded-lg border text-xs cursor-pointer flex items-center gap-1.5 transition-all ${
                              isSelected
                                ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                                : "bg-slate-950 border-slate-800/80 hover:border-slate-700 text-slate-400"
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                            {skill}
                          </button>
                        );
                      })}
                    </div>

                    {/* Custom Skill Input */}
                    <div className="flex gap-2">
                      <input
                        id="custom-skill-input"
                        type="text"
                        placeholder="Add intermediate skill..."
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCustomSkill())}
                        className="bg-slate-950 border border-slate-800 focus:border-cyan-550 focus:outline-none rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 max-w-[200px]"
                      />
                      <button 
                        id="add-custom-skill-btn"
                        onClick={addCustomSkill}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-cyan-400 border border-slate-700 text-xs cursor-pointer font-medium"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Career Persona archetype selector */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Select Your Career Archetype / Personality</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {corePersonalities.map((item) => (
                        <button
                          id={`archetype-btn-${item.name.replace(/\s+/g, '-')}`}
                          key={item.name}
                          onClick={() => setFormData(prev => ({ ...prev, careerPersonality: item.name }))}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer relative flex gap-3.5 ${
                            formData.careerPersonality === item.name
                              ? "bg-cyan-550/10 border-cyan-400"
                              : "bg-slate-950 border-slate-850 hover:bg-slate-900/40 text-slate-300"
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center ${
                            formData.careerPersonality === item.name ? "bg-cyan-400/20 text-cyan-400" : "bg-slate-900 text-slate-500"
                          }`}>
                            <Smile className="w-4 h-4" />
                          </div>
                          <div>
                            <span className={`block font-semibold text-sm ${formData.careerPersonality === item.name ? "text-cyan-300" : "text-slate-100"}`}>
                              {item.name}
                            </span>
                            <span className="block text-xs text-slate-400 mt-1 leading-relaxed leading-[18px]">
                              {item.desc}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Passions mapping section */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2.5">What areas are you most passionate about?</label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {presetPassions.map((p) => {
                        const isSelected = formData.passions.includes(p);
                        return (
                          <button
                            key={p}
                            onClick={() => togglePassion(p)}
                            className={`px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
                              isSelected
                                ? "bg-amber-400/20 border-amber-400 text-amber-200"
                                : "bg-slate-950 border-slate-800/80 hover:border-slate-700 text-slate-400"
                            }`}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-2">
                      <input
                        id="custom-passion-input"
                        type="text"
                        placeholder="Add other passion..."
                        value={newPassion}
                        onChange={(e) => setNewPassion(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCustomPassion())}
                        className="bg-slate-950 border border-slate-800 focus:border-amber-450 focus:outline-none rounded-lg px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 max-w-[200px]"
                      />
                      <button 
                        id="add-custom-passion-btn"
                        onClick={addCustomPassion}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-amber-400 border border-slate-700 text-xs cursor-pointer font-medium"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: INTEGRATIVE PROFILE & RESUME IMPORT */}
              {step === 3 && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                  id="step-3-profile-paste"
                >
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex gap-3 text-amber-400 text-xs">
                    <Layers className="w-5 h-5 shrink-0" />
                    <div>
                      <p className="font-semibold">Enhance Catalyst Extraction (Recommended)</p>
                      <p className="mt-1 leading-normal opacity-85">Pastes your actual resume, previous achievements, project notes, or LinkedIn bio text inside the workspace below. Our model reads existing bullets and cross-analyzes targeted keyword structures immediately.</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Paste Resume or LinkedIn Bio</label>
                      <span className="text-[10px] text-slate-500 font-mono">Optional</span>
                    </div>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                      <textarea
                        id="textarea-resume"
                        rows={6}
                        placeholder="Paste your resume bullets or career details here..."
                        value={formData.resumeText}
                        onChange={(e) => setFormData(prev => ({ ...prev, resumeText: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-805 focus:border-cyan-500 focus:outline-none rounded-xl py-3 pl-11 pr-4 text-xs text-slate-200 placeholder:text-slate-600 leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Summary recap table */}
                  <div className="p-5 bg-slate-950 border border-slate-850 rounded-xl text-xs space-y-2.5 font-sans">
                    <h3 className="font-semibold text-slate-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> Alignment Parameters Summary
                    </h3>
                    <div className="grid grid-cols-2 gap-4 pt-2 text-slate-450 border-t border-slate-900">
                      <div>Name: <span className="text-slate-200 font-medium">{formData.name || "None Specified"}</span></div>
                      <div>Target Destination: <span className="text-cyan-400 font-medium">{formData.targetRole || "None Specified"}</span></div>
                      <div>Skills Registered: <span className="text-slate-200 font-medium">{formData.coreSkills.length} selected</span></div>
                      <div>Career Personality: <span className="text-slate-200 font-medium">{formData.careerPersonality}</span></div>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>

            {/* Wizard Navigation Footer */}
            <div className="p-5 border-t border-slate-800/60 bg-slate-950/50 flex justify-between items-center">
              {step > 1 ? (
                <button
                  id="btn-onboarding-back"
                  onClick={handlePrev}
                  className="px-4 py-2 text-xs font-sans font-medium text-slate-400 hover:text-white flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  id="btn-onboarding-next"
                  disabled={step === 1 && (!formData.name || !formData.targetRole)}
                  onClick={handleNext}
                  className="px-5 py-2 text-xs font-sans font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg flex items-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-400/10 transition-all font-semibold"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  id="btn-generate-odyssey"
                  disabled={!formData.name || !formData.targetRole}
                  onClick={triggerOdysseyGeneration}
                  className="px-6 py-2.5 text-xs font-sans font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-amber-400 hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg flex items-center gap-2 cursor-pointer shadow-xl shadow-cyan-400/10 transition-all"
                >
                  Generate AI Odyssey <Sparkles className="w-4 h-4 text-slate-950" />
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          /* IMMERSIVE LOADING PHASE LAYOUT */
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-slate-950/80 border border-slate-800 backdrop-blur-2xl rounded-2xl h-[450px] flex flex-col items-center justify-center p-8 text-center"
          >
            {/* Spinning/glowing visual core */}
            <div className="relative w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-ping" />
              <div className="absolute inset-2 rounded-full border border-teal-500/30 animate-spin border-t-cyan-400" style={{ animationDuration: "3s" }} />
              <div className="absolute inset-4 rounded-full border border-amber-500/20 animate-spin border-b-amber-400" style={{ animationDuration: "12s" }} />
              <BrainCircuit className="w-10 h-10 text-cyan-400 animate-pulse" />
            </div>

            <h2 className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent mt-8 tracking-tight">
              AetherPath AI Architect is active
            </h2>
            
            <div className="mt-4 max-w-md h-12 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={generationPhase}
                  initial={{ opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -7 }}
                  className="text-xs text-slate-400 font-mono tracking-wide"
                >
                  {loadMessages[generationPhase]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Glowing progress slider bar */}
            <div className="w-64 bg-slate-900 border border-slate-850 h-1.5 mt-6 rounded-full overflow-hidden">
              <motion.div 
                className="bg-gradient-to-r from-cyan-400 via-teal-400 to-amber-400 h-full rounded-full"
                animate={{ width: `${((generationPhase + 1) / loadMessages.length) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
            
            <span className="text-[10px] text-slate-650 font-mono tracking-wider mt-2.5">
              ANALYZING STRATEGIC ADAPTATIONS IN REAL TIME
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
