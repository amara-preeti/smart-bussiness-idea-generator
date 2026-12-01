const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { handleRequest, resolveSafePath } = require("../../server.js");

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
        resolve({
          status: this.statusCode,
          headers: this.headers,
          body: Buffer.isBuffer(body) ? body.toString("utf8") : String(body),
        });
      },
    };
    handler({ url: requestUrl, method: "GET" }, res);
  });
}

test("resolveSafePath allows root browser assets and rejects traversal or internal paths", () => {
  const ok = resolveSafePath(ROOT_DIR, "/index.html");
  assert.equal(ok.allowed, true);
  assert.equal(ok.filePath, path.resolve(ROOT_DIR, "index.html"));

  for (const blocked of [
    "/../private-data.txt",
    "/..\\..\\etc\\passwd",
    "/%2e%2e/package.json",
    "/.git/config",
    "/.env",
    "/scripts/verify_project.py",
    "/package.json",
    "/project_submission.zip",
  ]) {
    const result = resolveSafePath(ROOT_DIR, blocked);
    assert.equal(result.allowed, false, `Expected ${blocked} to be blocked`);
  }
});

test("handleRequest serves public assets and blocks path traversal and internal files", async () => {
  const handler = handleRequest(ROOT_DIR);

  const home = await dispatch(handler, "/");
  assert.equal(home.status, 200);
  assert.match(home.headers["Content-Type"], /text\/html/);
  assert.match(home.body, /IdeaForge/);

  const traversal = await dispatch(handler, "/../../Windows/win.ini");
  assert.equal(traversal.status, 403);

  const gitConfig = await dispatch(handler, "/.git/config");
  assert.equal(gitConfig.status, 403);

  const pkg = await dispatch(handler, "/package.json");
  assert.equal(pkg.status, 403);

  const missing = await dispatch(handler, "/nonexistent-asset.js");
  assert.equal(missing.status, 404);
});
