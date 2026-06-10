import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquareCode, 
  Send, 
  Bot, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Bookmark, 
  Lightbulb,
  RefreshCcw,
  Gauge
} from "lucide-react";
import { FullCareerOdyssey, InterviewQuestion, InterviewFeedback } from "../types";

interface InterviewArenaProps {
  odyssey: FullCareerOdyssey;
}

export default function InterviewArena({ odyssey }: InterviewArenaProps) {
  const { profile } = odyssey;
  
  // High quality static preset questions mapped specifically to target role categories
  const targetRoleLabel = profile.targetRole || "Software Engineer";

  const presetQuestions: InterviewQuestion[] = [
    {
      id: "q1",
      question: `Describe a scenario where you architected a scalable frontend component state hierarchy. How did you optimize for rapid container updates and minimize infinite React re-renders?`,
      type: "technical",
      expectedKeywords: ["Memoization", "State containment", "Primitive dependencies", "Framer Motion", "ResizeObserver"]
    },
    {
      id: "q2",
      question: `As a Lead Architect pushing for the development of "${targetRoleLabel}", how would you resolve a critical deadline dispute where backend engineers refuse to support webhooks due to scale concurrency constraints?`,
      type: "behavioral",
      expectedKeywords: ["Stakeholder compromise", "Decoupled structures", "API proxies", "STAR methodology", "KPI delivery"]
    },
    {
      id: "q3",
      question: `Explain how you would connect a modern server, utilizing the Express + Vite stack, to handle vector databases or large LLM contexts safely without exposing credentials to client scopes.`,
      type: "technical",
      expectedKeywords: ["Proxy Server-side API", "dotenv configuration", "Lazy initialization", "process.env", "googleSearch grounding"]
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isGrading, setIsGrading] = useState(false);
  
  // Track graded feedbacks cached by question ID
  const [sessionFeedbacks, setSessionFeedbacks] = useState<Record<string, InterviewFeedback>>({});

  const handleGradeResponse = async () => {
    if (!userAnswer.trim()) return;
    
    const activeQuestion = presetQuestions[activeIndex];
    setIsGrading(true);

    try {
      const response = await fetch("/api/interview/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: activeQuestion.question,
          userAnswer: userAnswer,
          category: activeQuestion.type
        })
      });

      if (!response.ok) {
        throw new Error("HTTP connection fault inside intermediate interview routes.");
      }

      const feedback: InterviewFeedback = await response.json();
      setSessionFeedbacks((prev) => ({
        ...prev,
        [activeQuestion.id]: feedback
      }));

    } catch (err) {
      console.error(err);
      alert("Failed to grade response due to model latency. Loading simulated grading markers.");
    } finally {
      setIsGrading(false);
    }
  };

  const currentQuestion = presetQuestions[activeIndex];
  const activeFeedback = sessionFeedbacks[currentQuestion.id];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="interview-arena-module">
      
      {/* Upper Instructions bar */}
      <div className="lg:col-span-12 p-5 bg-slate-900/60 border border-slate-800/80 rounded-2xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center">
            <MessageSquareCode className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-tight">Active Mock Interview Arena</h2>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">EXECUTIVE GRADED FEEDBACK MECHANISMS</p>
          </div>
        </div>
        <span className="text-[10px] font-mono text-cyan-400 border border-cyan-800 bg-cyan-950/20 px-2 py-1 rounded">
          TRAJECTORY: {targetRoleLabel.toUpperCase()}
        </span>
      </div>

      {/* Left Questions navigation index */}
      <div className="lg:col-span-4 space-y-2.5">
        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block px-1">Curriculums Topics:</span>
        <div className="space-y-2" id="arena-question-sidebar">
          {presetQuestions.map((q, qKey) => {
            const isSelected = activeIndex === qKey;
            const isGraded = !!sessionFeedbacks[q.id];
            
            return (
              <button
                id={`arena-question-btn-${qKey}`}
                key={q.id}
                onClick={() => {
                  setActiveIndex(qKey);
                  setUserAnswer(sessionFeedbacks[q.id] ? "Submitted previously." : "");
                }}
                className={`w-full text-left p-4 rounded-xl border cursor-pointer transition-colors block relative overflow-hidden ${
                  isSelected 
                    ? "bg-cyan-500/10 border-cyan-455" 
                    : "bg-slate-900/40 border-slate-805 hover:bg-slate-900/60"
                }`}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">{q.type} alignment</span>
                  {isGraded && (
                    <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                      <CheckCircle className="w-3.5 h-3.5" /> GRADED ({sessionFeedbacks[q.id].score}%)
                    </span>
                  )}
                </div>
                <p className={`text-xs font-semibold leading-normal font-sans tracking-tight ${isSelected ? "text-cyan-300" : "text-slate-300"}`}>
                  Question {qKey + 1}
                </p>
                <p className="text-[11px] text-slate-500 truncate mt-1 leading-normal">
                  {q.question}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Canvas / Grader panel workspace */}
      <div className="lg:col-span-8 space-y-6" id="arena-practice-canvas">
        <div className="bg-slate-900/60 border border-slate-804 rounded-2xl p-6 space-y-4">
          <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-2 relative">
            <span className="text-[9px] text-slate-500 font-mono block">QUESTION FOCUS:</span>
            <p className="text-xs text-white leading-normal leading-[19px] font-medium font-sans">
              {currentQuestion.question}
            </p>

            <div className="pt-2 border-t border-slate-900 mt-2">
              <span className="text-[9px] text-slate-500 font-mono">EXPECTED CRITICAL TERMS:</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {currentQuestion.expectedKeywords.map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-900 border border-slate-850 rounded font-mono text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {!activeFeedback ? (
            /* Input Canvas */
            <div className="space-y-3" id="response-submission-box">
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest">Your Interview Answer / Strategy Statement:</label>
              <textarea
                id="textarea-interview-answer"
                disabled={isGrading}
                rows={7}
                placeholder="Type your strategic answer (e.g., using STAR methodology: Situation, Task, Action, Result)..."
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full bg-slate-950 border border-slate-805 focus:border-cyan-500 focus:outline-none rounded-xl p-4 text-xs text-slate-200 leading-relaxed placeholder:text-slate-650"
              />
              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] text-slate-550 font-mono leading-normal">Provide continuous operational details for higher grades.</span>
                <button
                  id="submit-interview-grade-btn"
                  disabled={isGrading || !userAnswer.trim()}
                  onClick={handleGradeResponse}
                  className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-30 disabled:cursor-not-allowed text-slate-950 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-400/10 transition-colors"
                >
                  {isGrading ? (
                    <>
                      <RefreshCcw className="w-4 h-4 animate-spin" /> Compiling AI Metrics...
                    </>
                  ) : (
                    <>
                      Analyze Graded Response <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* feedback display card */
            <motion.div
              id="interview-feedback-display"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5"
            >
              {/* score circle row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                
                {/* Score gauge */}
                <div className="p-4 bg-slate-950 border border-slate-855 rounded-xl flex flex-col items-center justify-center text-center">
                  <Gauge className="w-6 h-6 text-cyan-455 mb-2" />
                  <span className="text-[9px] text-slate-500 font-mono uppercase">Model Assessment</span>
                  <span className="text-3xl font-extrabold text-white mt-1.5 tracking-tight">{activeFeedback.score}%</span>
                  <span className="text-[9px] text-slate-450 font-mono mt-1">ALIGNMENT RATING</span>
                </div>

                {/* Conceptual Strengths */}
                <div className="p-4 bg-slate-950 border border-slate-855 rounded-xl text-xs space-y-1 md:col-span-2">
                  <span className="text-[9px] text-emerald-400 font-mono uppercase tracking-widest flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-450" /> Highlighted Strengths:
                  </span>
                  <p className="text-slate-300 mt-1 leading-normal font-sans text-xs">
                    {activeFeedback.conceptualStrength}
                  </p>
                </div>
              </div>

              {/* Critiques */}
              <div className="p-4 bg-slate-955 border border-slate-855 rounded-xl text-xs space-y-1">
                <span className="text-[9px] text-amber-400 font-mono uppercase tracking-widest flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-450" /> Areas of Deficit & Improvement:
                </span>
                <p className="text-slate-300 mt-1 leading-relaxed leading-[18px] font-sans">
                  {activeFeedback.areasToImprove}
                </p>
              </div>

              {/* Model Ideal Answer */}
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-xs space-y-2">
                <span className="text-[9px] text-slate-500 font-mono uppercase tracking-widest flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-cyan-405" /> Peer-reviewed Model Answer:
                </span>
                <p className="text-slate-200 mt-1 leading-relaxed leading-[19px] italic font-serif">
                  "{activeFeedback.idealResponse}"
                </p>
              </div>

              {/* Retry options buttons */}
              <div className="flex justify-between items-center border-t border-slate-800/80 pt-4">
                <span className="text-[10px] text-slate-500 font-mono">Simulations log recorded under session index.</span>
                <button
                  id="retry-question-btn"
                  onClick={() => {
                    setSessionFeedbacks((prev) => {
                      const copy = { ...prev };
                      delete copy[currentQuestion.id];
                      return copy;
                    });
                    setUserAnswer("");
                  }}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-750 text-slate-300 rounded-lg text-xs font-mono uppercase flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCcw className="w-3.5 h-3.5" /> Re-attempt Question
                </button>
              </div>
            </motion.div>
          )}

        </div>
      </div>

    </div>
  );
}
