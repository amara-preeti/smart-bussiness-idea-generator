const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("index.html and app.js contain zero inline onclick attributes", () => {
  const html = fs.readFileSync(path.resolve(__dirname, "../../index.html"), "utf8");
  const js = fs.readFileSync(path.resolve(__dirname, "../../app.js"), "utf8");
  assert.doesNotMatch(html, /\bonclick=/i);
  assert.doesNotMatch(js, /\bonclick=/i);
});
