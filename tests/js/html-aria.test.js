const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.resolve(__dirname, "../../index.html"), "utf8");

test("index.html defines aria-live regions and accessible stepper labels", () => {
  assert.match(html, /aria-label="Decrease idea count"/);
  assert.match(html, /aria-label="Increase idea count"/);
  assert.match(html, /id="error-box"[^>]*aria-live="polite"/);
  assert.match(html, /id="results-section"[^>]*aria-live="polite"/);
});
