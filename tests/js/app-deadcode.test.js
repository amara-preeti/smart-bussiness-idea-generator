const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("app.js does not retain dead AI JSON fallback parsers", () => {
  const source = fs.readFileSync(path.resolve(__dirname, "../../app.js"), "utf8");
  assert.doesNotMatch(source, /function parseIdeas\b/);
  assert.doesNotMatch(source, /function extractIdeasFallback\b/);
});
