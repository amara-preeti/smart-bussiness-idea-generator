const test = require("node:test");
const assert = require("node:assert/strict");
const { exportIdeasCsv } = require("../../app.js");

test("exportIdeasCsv neutralizes formula triggers and escapes RFC-4180 delimiters", () => {
  const csv = exportIdeasCsv([
    {
      title: "=HYPERLINK()",
      industry: "Tech",
      difficulty: "Easy",
      revenueModel: "+Fees",
      description: 'Desc with "quotes", commas',
    },
  ]);
  const [header, row] = csv.split("\n");
  assert.equal(header, "title,industry,difficulty,revenue_model,description");
  assert.equal(row, `'=HYPERLINK(),Tech,Easy,'+Fees,"Desc with ""quotes"", commas"`);
});
