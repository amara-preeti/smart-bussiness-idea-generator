const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.resolve(__dirname, "../../index.html"), "utf8");

test("context textarea enforces 1000-character limit and binds counter description", () => {
  assert.match(html, /id="context"[^>]*maxlength="1000"/);
  assert.match(html, /aria-describedby="context-counter"/);
  assert.match(html, /id="context-counter"/);
});
