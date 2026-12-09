export type Difficulty = "Easy" | "Medium" | "Hard";

export interface IdeaProfile {
  skills: string;
  budget: string;
  industry: string;
  audience: string;
  context: string;
}

export interface BusinessIdea {
  title: string;
  description: string;
  industry: string;
  difficulty: Difficulty;
  revenueModel: string;
  marketPotential: string;
  nextSteps: string[];
}

export interface SavedIdea extends BusinessIdea {
  id: string;
  savedAt: string;
}

export interface ScoredIdea {
  idea: BusinessIdea;
  score: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export interface PortfolioSummary {
  total: number;
  difficultyCounts: Record<Difficulty, number>;
  industryCounts: Record<string, number>;
  averageSteps: number;
}
