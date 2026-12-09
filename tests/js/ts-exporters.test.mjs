import test from "node:test";
import assert from "node:assert/strict";
import { ideasAsJson, ideasAsMarkdown } from "../../src/exporters.ts";

test("ideasAsJson and ideasAsMarkdown format idea lists accurately", () => {
  const ideas = [
    {
      title: "Edu Studio",
      description: "Tutoring workflow service",
      industry: "Education",
      difficulty: "Easy",
      revenueModel: "Packages",
      marketPotential: "Schools",
      nextSteps: ["Interview teachers", "Run pilot"],
    },
  ];

  const parsed = JSON.parse(ideasAsJson(ideas));
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].title, "Edu Studio");

  const md = ideasAsMarkdown(ideas);
  assert.match(md, /## Idea 1: Edu Studio/);
  assert.match(md, /- Industry: Education/);
  assert.match(md, /  - Interview teachers/);
});
