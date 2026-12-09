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

test("handleRequest strips query strings and rejects malformed percent encoding", async () => {
  const handler = handleRequest(ROOT_DIR);

  const ok = await dispatch(handler, "/index.html?v=123#generator");
  assert.equal(ok.status, 200);
  assert.match(ok.body, /IdeaForge/);

  const bad = await dispatch(handler, "/%E0%A4%A");
  assert.equal(bad.status, 400);

  const encodedTraversal = await dispatch(handler, "/%2e%2e/package.json");
  assert.equal(encodedTraversal.status, 403);
});
