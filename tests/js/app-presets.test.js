const test = require("node:test");
const assert = require("node:assert/strict");
const { getSamplePreset } = require("../../app.js");

test("getSamplePreset provides non-empty valid profile fields", () => {
  const preset = getSamplePreset();
  assert.ok(preset.skills.length > 0);
  assert.ok(preset.industry.length > 0);
  assert.ok(preset.audience.length > 0);
  assert.ok(preset.context.length <= 1000);
});
