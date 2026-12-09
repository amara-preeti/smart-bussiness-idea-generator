const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { handleRequest } = require("../../server.js");

const ROOT_DIR = path.resolve(__dirname, "../..");

function dispatch(handler, method, requestUrl = "/") {
  return new Promise((resolve) => {
    const res = {
      statusCode: 200,
      headers: {},
      writeHead(status, headers = {}) {
        this.statusCode = status;
        this.headers = headers;
      },
      end(body = "") {
        resolve({ status: this.statusCode, headers: this.headers, body: body ? String(body) : "" });
      },
    };
    handler({ url: requestUrl, method }, res);
  });
}

test("server rejects non-GET/HEAD requests with 405 and supports HEAD without body", async () => {
  const handler = handleRequest(ROOT_DIR);

  const postRes = await dispatch(handler, "POST", "/");
  assert.equal(postRes.status, 405);
  assert.equal(postRes.headers.Allow, "GET, HEAD");

  const headRes = await dispatch(handler, "HEAD", "/");
  assert.equal(headRes.status, 200);
  assert.equal(headRes.body, "");
});
