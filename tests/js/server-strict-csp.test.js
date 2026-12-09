const test = require("node:test");
const assert = require("node:assert/strict");
const { SECURITY_HEADERS } = require("../../server.js");

test("server Content-Security-Policy forbids unsafe-inline scripts", () => {
  const csp = SECURITY_HEADERS["Content-Security-Policy"];
  assert.match(csp, /script-src 'self'/);
  assert.doesNotMatch(csp, /script-src[^;]*'unsafe-inline'/);
  assert.match(csp, /object-src 'none'/);
});
