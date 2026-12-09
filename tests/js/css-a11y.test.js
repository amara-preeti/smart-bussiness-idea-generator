const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.resolve(__dirname, "../../style.css"), "utf8");

test("style.css includes focus-visible outlines, skip-link styles, and reduced-motion query", () => {
  assert.match(css, /\.skip-link:focus\b/);
  assert.match(css, /:focus-visible\b/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});
