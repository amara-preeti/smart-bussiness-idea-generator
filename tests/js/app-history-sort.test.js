const test = require("node:test");
const assert = require("node:assert/strict");
const { sortSavedIdeas } = require("../../app.js");

test("sortSavedIdeas orders by newest, alphabetical title, and difficulty", () => {
  const items = [
    { id: "1", title: "Middle Hub", difficulty: "Easy", savedAt: "2026-10-01T10:00:00Z" },
    { id: "2", title: "Zebra Kit", difficulty: "Medium", savedAt: "2026-10-03T10:00:00Z" },
    { id: "3", title: "Alpha Club", difficulty: "Hard", savedAt: "2026-10-02T10:00:00Z" },
  ];

  assert.deepEqual(sortSavedIdeas(items, "newest").map((i) => i.id), ["2", "3", "1"]);
  assert.deepEqual(sortSavedIdeas(items, "title").map((i) => i.id), ["3", "1", "2"]);
  assert.deepEqual(sortSavedIdeas(items, "difficulty").map((i) => i.id), ["1", "2", "3"]);
});
