const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { buildAssets } = require("../../build.js");

test("buildAssets emits dist/manifest.json with byte counts and sha256 hashes", () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "ideaforge-manifest-"));
  try {
    for (const file of ["index.html", "style.css", "app.js", "server.js"]) {
      fs.copyFileSync(path.resolve(__dirname, "../..", file), path.join(tempRoot, file));
    }
    const { output, manifest } = buildAssets(tempRoot);
    const diskManifest = JSON.parse(fs.readFileSync(path.join(output, "manifest.json"), "utf8"));
    assert.equal(diskManifest.assets["app.js"].sha256, manifest.assets["app.js"].sha256);
    assert.match(diskManifest.assets["index.html"].sha256, /^[0-9a-f]{64}$/);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});
