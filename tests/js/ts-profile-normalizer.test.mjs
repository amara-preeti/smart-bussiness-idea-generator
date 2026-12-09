import test from "node:test";
import assert from "node:assert/strict";
import { normalizeProfile } from "../../src/profile-normalizer.ts";

test("normalizeProfile trims fields and defaults missing keys to empty strings", () => {
  const normalized = normalizeProfile({
    skills: "  python, design ",
    industry: "\thealth\n",
  });

  assert.deepEqual(normalized, {
    skills: "python, design",
    budget: "",
    industry: "health",
    audience: "",
    context: "",
  });
});
