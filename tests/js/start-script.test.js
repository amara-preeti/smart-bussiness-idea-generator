const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("start.bat checks for node availability and opens loopback server URL", () => {
  const bat = fs.readFileSync(path.resolve(__dirname, "../../start.bat"), "utf8");
  assert.match(bat, /where node/i);
  assert.match(bat, /127\.0\.0\.1:3000/);
});
