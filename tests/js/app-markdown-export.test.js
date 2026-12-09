const test = require("node:test");
const assert = require("node:assert/strict");
const { exportIdeasMarkdown } = require("../../app.js");

test("exportIdeasMarkdown renders full idea metadata and next steps", () => {
  const md = exportIdeasMarkdown([
    {
      title: "Care Club",
      description: "Peer accountability",
      industry: "Health",
      difficulty: "Medium",
      revenueModel: "Membership",
      marketPotential: "Steady demand",
      nextSteps: ["Invite founding members"],
    },
  ]);
  assert.match(md, /## Care Club/);
  assert.match(md, /- Revenue Model: Membership/);
  assert.match(md, /- Market Potential: Steady demand/);
  assert.match(md, /  - Invite founding members/);
});
