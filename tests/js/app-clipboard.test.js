const test = require("node:test");
const assert = require("node:assert/strict");
const { formatIdeasForClipboard, writeTextToClipboard } = require("../../app.js");

test("writeTextToClipboard rejects cleanly when clipboard API fails or is missing", async () => {
  await assert.rejects(() => writeTextToClipboard("hello", null), /unavailable/i);
  await assert.rejects(
    () =>
      writeTextToClipboard("hello", {
        writeText() {
          return Promise.reject(new Error("PermissionDenied"));
        },
      }),
    /PermissionDenied/
  );
});

test("formatIdeasForClipboard renders structured idea summary text", () => {
  const output = formatIdeasForClipboard([
    {
      title: "Care Hub",
      description: "Service platform",
      industry: "Health",
      difficulty: "Easy",
      revenueModel: "Subscriptions",
      marketPotential: "Growing",
      nextSteps: ["Interview clinics"],
    },
  ]);
  assert.match(output, /Idea #1: Care Hub/);
  assert.match(output, /→ Interview clinics/);
});
