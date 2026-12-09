import type { BusinessIdea, IdeaProfile } from "./contracts";

function extractTerms(raw: string): string[] {
  if (!raw) return [];
  const parts = raw
    .split(/[,;/]+/)
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set(parts)];
}

export function scoreIdeaFit(idea: BusinessIdea, profile: IdeaProfile): number {
  let score = 35;
  const searchable = `${idea.title} ${idea.description} ${idea.industry}`.toLowerCase();
  for (const field of [profile.skills, profile.industry, profile.audience]) {
    const terms = extractTerms(field);
    if (terms.length > 0 && terms.some((term) => searchable.includes(term))) {
      score += 15;
    }
  }
  if (profile.budget.trim() && idea.difficulty === "Easy") score += 10;
  if (idea.nextSteps.length > 0) score += 5;
  return Math.min(score, 100);
}
