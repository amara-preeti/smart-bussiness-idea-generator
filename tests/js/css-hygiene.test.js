const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.resolve(__dirname, "../../style.css"), "utf8");

test("style.css has balanced braces and no dead streaming-indicator rules", () => {
  const opens = (css.match(/\{/g) || []).length;
  const closes = (css.match(/\}/g) || []).length;
  assert.equal(opens, closes);
  assert.doesNotMatch(css, /\.streaming-indicator/);
  assert.doesNotMatch(css, /@keyframes\s+pulse-dot/);
});
