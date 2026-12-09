const test = require("node:test");
const assert = require("node:assert/strict");
const { loadSavedIdeas, persistSavedIdeas } = require("../../app.js");

test("loadSavedIdeas returns empty array on invalid JSON or throwing storage", () => {
  const brokenJsonStorage = {
    getItem() {
      return "{bad-json";
    },
  };
  assert.deepEqual(loadSavedIdeas(brokenJsonStorage), []);

  const nonArrayStorage = {
    getItem() {
      return '{"unexpected": true}';
    },
  };
  assert.deepEqual(loadSavedIdeas(nonArrayStorage), []);

  const throwingStorage = {
    getItem() {
      throw new Error("SecurityError");
    },
  };
  assert.deepEqual(loadSavedIdeas(throwingStorage), []);
});

test("persistSavedIdeas returns false instead of throwing when storage quota fails", () => {
  const quotaExceededStorage = {
    setItem() {
      throw new Error("QuotaExceededError");
    },
  };
  assert.equal(persistSavedIdeas([{ title: "Idea" }], quotaExceededStorage), false);
});
