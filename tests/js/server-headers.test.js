const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { handleRequest } = require("../../server.js");

const ROOT_DIR = path.resolve(__dirname, "../..");

function dispatch(handler, requestUrl) {
  return new Promise((resolve) => {
    const res = {
      statusCode: 200,
      headers: {},
      writeHead(status, headers = {}) {
        this.statusCode = status;
        this.headers = headers;
      },
      end(body = "") {
        resolve({ status: this.statusCode, headers: this.headers, body: String(body) });
      },
    };
    handler({ url: requestUrl, method: "GET" }, res);
  });
}

test("server attaches security headers on 200, 403, and 404 responses", async () => {
  const handler = handleRequest(ROOT_DIR);
  for (const url of ["/", "/.git/config", "/missing.html"]) {
    const res = await dispatch(handler, url);
    assert.equal(res.headers["X-Content-Type-Options"], "nosniff");
    assert.equal(res.headers["X-Frame-Options"], "DENY");
    assert.equal(res.headers["Referrer-Policy"], "no-referrer");
    assert.ok(res.headers["Content-Security-Policy"]);
  }
});
