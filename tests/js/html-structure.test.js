const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const htmlPath = path.resolve(__dirname, "../../index.html");
const html = fs.readFileSync(htmlPath, "utf8");

test("index.html has balanced document tags and valid label associations", () => {
  assert.match(html, /<!DOCTYPE html>/i);
  assert.match(html, /<\/body>\s*<\/html>\s*$/i);
  assert.doesNotMatch(html, /<label\s+for="count"/);
  assert.match(html, /id="count-label"/);
  assert.match(html, /aria-labelledby="count-label"/);
});

test("all static buttons declare explicit type attribute", () => {
  const buttons = html.match(/<button\b[^>]*>/g) || [];
  assert.ok(buttons.length > 0);
  for (const tag of buttons) {
    assert.match(tag, /\btype="(button|submit)"/, `Missing explicit type attribute on ${tag}`);
  }
});
