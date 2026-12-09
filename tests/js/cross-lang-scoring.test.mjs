import test from "node:test";
import assert from "node:assert/strict";
import { scoreIdeaFit } from "../../src/fit-score.ts";

test("TypeScript fit scorer matches canonical single-term baseline rules", () => {
  const idea = {
    title: "Food Starter Studio",
    description: "Helps parents solve meal planning using cooking.",
    industry: "Food",
    difficulty: "Easy",
    revenueModel: "Service packages",
    marketPotential: "Local groups",
    nextSteps: ["Interview five parents"],
  };
  const profile = {
    skills: "cooking",
    budget: "under $1,000",
    industry: "Food",
    audience: "parents",
    context: "",
  };
  // Base 35 + skills(15) + industry(15) + audience(15) + easy budget(10) + nextSteps(5) = 95
  assert.equal(scoreIdeaFit(idea, profile), 95);
});
