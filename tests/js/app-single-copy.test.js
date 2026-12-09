const test = require("node:test");
const assert = require("node:assert/strict");
const { formatSingleIdea } = require("../../app.js");

test("formatSingleIdea formats one card cleanly with index and steps", () => {
  const out = formatSingleIdea(
    {
      title: "Book Club",
      description: "Curated summaries",
      industry: "Media",
      difficulty: "Easy",
      revenueModel: "Subscription",
      marketPotential: "Readers",
      nextSteps: ["Recruit 10 readers"],
    },
    2
  );
  assert.match(out, /^Idea #3: Book Club/);
  assert.match(out, /→ Recruit 10 readers/);
});
