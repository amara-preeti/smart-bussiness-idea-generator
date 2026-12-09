const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.resolve(__dirname, "../../index.html"), "utf8");

test("index.html provides skip link, main landmark, and generator form", () => {
  assert.match(html, /class="skip-link"\s+href="#main-content"/);
  assert.match(html, /<main\s+id="main-content">/);
  assert.match(html, /<\/main>/);
  assert.match(html, /<form\s+id="generator-form"/);
  assert.match(html, /<\/form>/);
});
