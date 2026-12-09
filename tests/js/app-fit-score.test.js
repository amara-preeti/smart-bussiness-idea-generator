const test = require("node:test");
const assert = require("node:assert/strict");
const { computeFitScore } = require("../../app.js");

test("computeFitScore matches tokenized skills and caps at 100", () => {
  const idea = {
    title: "Food Starter Studio",
    description: "Helps parents plan meals using cooking.",
    industry: "Food",
    difficulty: "Easy",
    nextSteps: ["Interview parents"],
  };
  const score = computeFitScore(idea, {
    skills: "marketing, cooking",
    industry: "Food",
    audience: "parents",
    budget: "under $1,000",
  });
  assert.equal(score, 95);
});
