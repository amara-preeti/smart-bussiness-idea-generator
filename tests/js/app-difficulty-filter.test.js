const test = require("node:test");
const assert = require("node:assert/strict");
const { filterSavedIdeas } = require("../../app.js");

test("filterSavedIdeas filters by query and difficulty together", () => {
  const saved = [
    { id: "1", title: "Health Hub", description: "Care", industry: "Health", difficulty: "Easy" },
    { id: "2", title: "Health Match", description: "Care", industry: "Health", difficulty: "Hard" },
  ];
  assert.deepEqual(
    filterSavedIdeas(saved, "health", "easy").map((i) => i.id),
    ["1"]
  );
  assert.deepEqual(
    filterSavedIdeas(saved, "", "hard").map((i) => i.id),
    ["2"]
  );
});
