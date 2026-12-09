import type { BusinessIdea } from "./contracts";

function sanitizeCsvCell(value: string): string {
  const text = String(value);
  const trimmedStart = text.replace(/^ +/, "");
  if (/^[=+\-@\t\r]/.test(text) || /^[=+\-@]/.test(trimmedStart)) {
    return `'${text}`;
  }
  return text;
}

function escapeCsvCell(value: string): string {
  const safe = sanitizeCsvCell(value);
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function ideasAsJson(ideas: BusinessIdea[]): string {
  return JSON.stringify(ideas, null, 2);
}

export function ideasAsCsv(ideas: BusinessIdea[]): string {
  const header = "title,industry,difficulty,revenue_model,description";
  const rows = ideas.map((idea) =>
    [idea.title, idea.industry, idea.difficulty, idea.revenueModel, idea.description]
      .map(escapeCsvCell)
      .join(",")
  );
  return [header, ...rows].join("\n");
}

export function ideasAsMarkdown(ideas: BusinessIdea[]): string {
  return ideas.map((idea, index) => [
    `## Idea ${index + 1}: ${idea.title}`,
    idea.description,
    `- Industry: ${idea.industry}`,
    `- Difficulty: ${idea.difficulty}`,
    `- Revenue: ${idea.revenueModel}`,
    "- Next steps:",
    ...idea.nextSteps.map((step) => `  - ${step}`),
  ].join("\n")).join("\n\n");
}
