const test = require("node:test");
const assert = require("node:assert/strict");
const { generateLocalIdeas } = require("../../app.js");

test("generateLocalIdeas incorporates budget context and reorders for larger budgets", () => {
  const starter = generateLocalIdeas({
    skills: "coding",
    budget: "under $1,000",
    industry: "Tech",
    audience: "founders",
    context: "",
    count: 3,
  });
  assert.equal(starter[0].difficulty, "Easy");
  assert.match(starter[0].description, /under \$1,000/);

  const larger = generateLocalIdeas({
    skills: "coding",
    budget: "$50,000+",
    industry: "Tech",
    audience: "founders",
    context: "",
    count: 3,
  });
  assert.notEqual(larger[0].difficulty, "Easy");
  assert.match(larger[0].description, /\$50,000\+/);
});
