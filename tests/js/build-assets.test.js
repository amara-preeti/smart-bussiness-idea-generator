const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { buildAssets } = require("../../build.js");

test("buildAssets copies browser files into clean dist directory", () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "ideaforge-build-"));
  try {
    for (const file of ["index.html", "style.css", "app.js", "server.js"]) {
      fs.copyFileSync(path.resolve(__dirname, "../..", file), path.join(tempRoot, file));
    }
    const staleDir = path.join(tempRoot, "dist");
    fs.mkdirSync(staleDir, { recursive: true });
    fs.writeFileSync(path.join(staleDir, "stale.txt"), "old");

    const result = buildAssets(tempRoot);
    assert.deepEqual(result.assets, ["index.html", "style.css", "app.js"]);
    assert.equal(fs.existsSync(path.join(staleDir, "stale.txt")), false);
    for (const asset of result.assets) {
      assert.equal(fs.existsSync(path.join(staleDir, asset)), true);
    }
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});
