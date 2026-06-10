export interface OnboardingData {
  name: string;
  currentRole: string;
  targetRole: string;
  experienceLevel: "Entry" | "Mid" | "Senior" | "Executive";
  coreSkills: string[];
  careerPersonality: string; // e.g. "The Strategist", "The Creator", "The Builder", "The Researcher"
  passions: string[];
  resumeText?: string;
}

export interface Course {
  title: string;
  provider: string;
  url: string;
  duration: string;
}

export interface CodeTemplate {
  filename: string;
  language: string;
  code: string;
  explanation: string;
}

export interface StarterProject {
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  technologies: string[];
  deliverables: string[];
  codeTemplate?: CodeTemplate;
}

export interface SkillGapItem {
  skillName: string;
  priority: "High" | "Medium" | "Low";
  currentLevel: number; // 0 to 10
  targetLevel: number; // 0 to 10
  gapDescription: string;
  learningPath: {
    courses: Course[];
    books: string[];
    projects: StarterProject[];
  };
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  estimatedTimeline: string; // e.g., "Month 1-2"
  status: "not_started" | "in_progress" | "completed";
  actionPlan: string[];
  salaryProjection?: string;
  marketTrendIndicator?: string;
}

export interface RoadmapPhase {
  title: string; // e.g., "Short-term: Foundational Adaptation"
  timelineRange: string; // e.g., "0 - 6 Months"
  milestones: RoadmapMilestone[];
  isLocked?: boolean;
}

export interface CareerPersona {
  roleTitle: string;
  tagline: string;
  archetype: string; // e.g. "Apex Innovator"
  summary: string;
  strengths: string[];
  growthAreas: string[];
  keyMetrics: {
    readinessScore: number; // 0-100
    marketDemandScore: number; // 0-100
    skillsMastery: number; // 0-100
    opportunityRatio: number; // 0-100
  };
}

export interface FullCareerOdyssey {
  profile: OnboardingData;
  persona: CareerPersona;
  phases: RoadmapPhase[];
  skillsGap: SkillGapItem[];
  careerPivotLog?: string[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  type: "technical" | "behavioral";
  expectedKeywords: string[];
}

export interface InterviewFeedback {
  score: number; // 0-100
  conceptualStrength: string;
  areasToImprove: string;
  idealResponse: string;
}

export interface ResumeATSReport {
  matchScore: number; // 0-100
  missingKeywords: string[];
  formattingCritique: string;
  bulletRevisionDrafts: { original: string; optimized: string }[];
  summaryCritique: string;
}

export interface MarketInsights {
  roleName: string;
  growthIndicator: string; // e.g., "+32% projected growth"
  automationRisk: number; // 0-100
  automationRiskExplanation: string;
  averageSalaryUSD: { min: string; median: string; max: string };
  competitorSaturation: "Low" | "Moderate" | "Intense";
  growthDrivers: string[];
  futureProofTip: string;
}
