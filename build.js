const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

function buildAssets(root = __dirname) {
  const output = path.join(root, "dist");
  const assets = ["index.html", "style.css", "app.js"];

  for (const asset of assets) {
    if (!fs.existsSync(path.join(root, asset))) {
      throw new Error(`Missing required browser asset: ${asset}`);
    }
  }

  execFileSync(process.execPath, ["--check", "app.js"], { cwd: root, stdio: "inherit" });
  execFileSync(process.execPath, ["--check", "server.js"], { cwd: root, stdio: "inherit" });
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });

  const manifest = { assets: {} };
  for (const asset of assets) {
    const src = path.join(root, asset);
    const dst = path.join(output, asset);
    fs.copyFileSync(src, dst);
    const content = fs.readFileSync(dst);
    manifest.assets[asset] = {
      bytes: content.length,
      sha256: crypto.createHash("sha256").update(content).digest("hex"),
    };
  }
  fs.writeFileSync(path.join(output, "manifest.json"), JSON.stringify(manifest, null, 2));
  return { output, assets, manifest };
}

if (require.main === module) {
  const { output, assets } = buildAssets(__dirname);
  console.log(`Built ${assets.length} browser assets in ${path.relative(__dirname, output)}/`);
}

module.exports = { buildAssets };
