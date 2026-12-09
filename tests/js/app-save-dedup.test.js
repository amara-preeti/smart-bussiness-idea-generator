const test = require("node:test");
const assert = require("node:assert/strict");
const { isIdeaSaved, toggleSavedIdea } = require("../../app.js");

test("toggleSavedIdea deduplicates by title and industry and toggles cleanly", () => {
  const techStudio = { title: "Starter Studio", industry: "Tech" };
  const foodStudio = { title: "Starter Studio", industry: "Food" };

  const first = toggleSavedIdea([], techStudio);
  assert.equal(first.saved, true);
  assert.equal(first.ideas.length, 1);
  assert.equal(isIdeaSaved(first.ideas, techStudio), true);
  assert.equal(isIdeaSaved(first.ideas, foodStudio), false);

  const second = toggleSavedIdea(first.ideas, foodStudio);
  assert.equal(second.saved, true);
  assert.equal(second.ideas.length, 2);

  const toggledOff = toggleSavedIdea(second.ideas, techStudio);
  assert.equal(toggledOff.saved, false);
  assert.equal(toggledOff.ideas.length, 1);
  assert.equal(toggledOff.ideas[0].industry, "Food");
});
