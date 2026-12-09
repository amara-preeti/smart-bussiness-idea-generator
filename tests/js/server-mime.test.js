const test = require("node:test");
const assert = require("node:assert/strict");
const { MIME } = require("../../server.js");

test("server MIME map includes UTF-8 text types and vector/icon assets", () => {
  assert.equal(MIME[".html"], "text/html; charset=utf-8");
  assert.equal(MIME[".js"], "application/javascript; charset=utf-8");
  assert.equal(MIME[".svg"], "image/svg+xml");
  assert.equal(MIME[".json"], "application/json; charset=utf-8");
  assert.equal(MIME[".ico"], "image/x-icon");
});
