const test = require("node:test");
const assert = require("node:assert/strict");
const { filterSavedIdeas, removeSavedIdea } = require("../../app.js");

test("filterSavedIdeas matches title, description, and industry case-insensitively", () => {
  const ideas = [
    { id: "a", title: "Health Studio", description: "Care services", industry: "Health" },
    { id: "b", title: "Food Kit", description: "Meal prep", industry: "Food" },
  ];

  assert.deepEqual(
    filterSavedIdeas(ideas, "HEALTH").map((item) => item.id),
    ["a"]
  );
  assert.deepEqual(
    filterSavedIdeas(ideas, "meal").map((item) => item.id),
    ["b"]
  );
  assert.equal(filterSavedIdeas(ideas, "   ").length, 2);
});

test("removeSavedIdea removes exact item by id even when rendered from filtered view", () => {
  const saved = [
    { id: "id-1", title: "Alpha", industry: "Tech" },
    { id: "id-2", title: "Beta", industry: "Health" },
    { id: "id-3", title: "Gamma", industry: "Health" },
  ];

  // Filtered view for "Health" has "id-2" at filtered index 0 and "id-3" at filtered index 1.
  const filtered = filterSavedIdeas(saved, "Health");
  assert.equal(filtered[0].id, "id-2");

  // Removing the first filtered result must remove id-2, not id-1.
  const updated = removeSavedIdea(saved, filtered[0].id);
  assert.deepEqual(
    updated.map((item) => item.id),
    ["id-1", "id-3"]
  );
});

test("removeSavedIdea falls back to array index for legacy saved entries without id", () => {
  const legacy = [
    { title: "Legacy First" },
    { title: "Legacy Second" },
  ];

  const updated = removeSavedIdea(legacy, "1");
  assert.deepEqual(
    updated.map((item) => item.title),
    ["Legacy First"]
  );
});

test("removeSavedIdea leaves array unchanged when key is missing", () => {
  const saved = [{ id: "only", title: "Only Idea" }];
  assert.deepEqual(removeSavedIdea(saved, "missing"), saved);
});
