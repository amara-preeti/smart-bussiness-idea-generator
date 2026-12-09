import test from "node:test";
import assert from "node:assert/strict";
import { ideasAsCsv } from "../../src/exporters.ts";

test("ideasAsCsv neutralizes formula prefixes and escapes commas/quotes", () => {
  const csv = ideasAsCsv([
    {
      title: "=CMD()",
      description: 'Includes "quotes", and commas',
      industry: "+Finance",
      difficulty: "Easy",
      revenueModel: "@Service",
      marketPotential: "Growing",
      nextSteps: ["Step 1"],
    },
  ]);

  const lines = csv.split("\n");
  assert.equal(lines[0], "title,industry,difficulty,revenue_model,description");
  assert.match(lines[1], /^'=CMD\(\),'\+Finance,Easy,'@Service,"Includes ""quotes"", and commas"$/);
});
