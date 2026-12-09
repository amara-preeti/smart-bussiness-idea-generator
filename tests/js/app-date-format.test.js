const test = require("node:test");
const assert = require("node:assert/strict");
const { formatSavedDate } = require("../../app.js");

test("formatSavedDate returns fallback for missing or invalid dates", () => {
  assert.equal(formatSavedDate(undefined), "Recently");
  assert.equal(formatSavedDate(""), "Recently");
  assert.equal(formatSavedDate("not-a-date"), "Recently");
  assert.notEqual(formatSavedDate("2026-10-22T10:00:00Z"), "Invalid Date");
});
