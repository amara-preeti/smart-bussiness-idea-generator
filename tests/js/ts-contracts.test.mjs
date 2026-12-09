import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("src/contracts.ts declares SavedIdea, ScoredIdea, ValidationResult, and PortfolioSummary", () => {
  const src = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/contracts.ts"), "utf8");
  for (const symbol of ["SavedIdea", "ScoredIdea", "ValidationResult", "PortfolioSummary"]) {
    assert.match(src, new RegExp(`export interface ${symbol}\\b`));
  }
});
