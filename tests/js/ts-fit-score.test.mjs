import test from "node:test";
import assert from "node:assert/strict";
import { scoreIdeaFit } from "../../src/fit-score.ts";

test("scoreIdeaFit rewards matching profile attributes and caps at 100", () => {
  const idea = {
    title: "Health Starter",
    description: "Helps nurses with python scheduling",
    industry: "health",
    difficulty: "Easy",
    revenueModel: "Services",
    marketPotential: "High",
    nextSteps: ["Interview five nurses"],
  };

  const highFit = scoreIdeaFit(idea, {
    skills: "python",
    budget: "under $1,000",
    industry: "health",
    audience: "nurses",
    context: "",
  });
  const lowFit = scoreIdeaFit(idea, {
    skills: "carpentry",
    budget: "",
    industry: "travel",
    audience: "pilots",
    context: "",
  });

  assert.equal(highFit, 95);
  assert.equal(lowFit, 40);
});
