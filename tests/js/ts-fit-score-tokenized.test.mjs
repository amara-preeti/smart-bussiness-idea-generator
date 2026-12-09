import test from "node:test";
import assert from "node:assert/strict";
import { scoreIdeaFit } from "../../src/fit-score.ts";

test("scoreIdeaFit matches comma-separated TypeScript skill tokens", () => {
  const idea = {
    title: "Tech Starter Studio",
    description: "Helps founders automate workflows using TypeScript.",
    industry: "Tech",
    difficulty: "Easy",
    revenueModel: "Packages",
    marketPotential: "B2B",
    nextSteps: ["Deliver pilot"],
  };
  const score = scoreIdeaFit(idea, {
    skills: "marketing, typescript, sales",
    budget: "under $1,000",
    industry: "Tech",
    audience: "founders",
    context: "",
  });
  assert.equal(score, 95);
});
