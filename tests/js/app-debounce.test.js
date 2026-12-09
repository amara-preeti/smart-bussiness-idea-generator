const test = require("node:test");
const assert = require("node:assert/strict");
const { debounce } = require("../../app.js");

test("debounce collapses rapid calls into a single invocation", async () => {
  let calls = 0;
  let lastArg = null;
  const debounced = debounce((val) => {
    calls += 1;
    lastArg = val;
  }, 25);

  debounced("first");
  debounced("second");
  debounced("third");

  await new Promise((resolve) => setTimeout(resolve, 70));
  assert.equal(calls, 1);
  assert.equal(lastArg, "third");
});
