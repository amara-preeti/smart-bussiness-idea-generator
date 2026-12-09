const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.resolve(__dirname, "../../style.css"), "utf8");

test("style.css defines responsive toolbar, secondary buttons, and toast styles", () => {
  assert.match(css, /\.history-tools select\b/);
  assert.match(css, /\.btn-secondary\b/);
  assert.match(css, /\.toast-banner\b/);
  assert.match(css, /@media\s*\(max-width:\s*640px\)/);
});
