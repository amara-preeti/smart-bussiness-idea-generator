const test = require("node:test");
const assert = require("node:assert/strict");
const { clearHistoryState } = require("../../app.js");

test("clearHistoryState requires two-step confirmation without blocking confirm dialog", () => {
  const initial = [{ id: "1", title: "Idea A" }];
  const firstStep = clearHistoryState(initial, false);
  assert.equal(firstStep.cleared, false);
  assert.equal(firstStep.ideas.length, 1);

  const confirmed = clearHistoryState(initial, true);
  assert.equal(confirmed.cleared, true);
  assert.deepEqual(confirmed.ideas, []);
});
