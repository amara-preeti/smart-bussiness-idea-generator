const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

function buildAssets(root = __dirname) {
  const output = path.join(root, "dist");
  const assets = ["index.html", "style.css", "app.js"];

  execFileSync(process.execPath, ["--check", "app.js"], { cwd: root, stdio: "inherit" });
  execFileSync(process.execPath, ["--check", "server.js"], { cwd: root, stdio: "inherit" });
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });
  for (const asset of assets) {
    fs.copyFileSync(path.join(root, asset), path.join(output, asset));
  }
  return { output, assets };
}

if (require.main === module) {
  const { output, assets } = buildAssets(__dirname);
  console.log(`Built ${assets.length} browser assets in ${path.relative(__dirname, output)}/`);
}

module.exports = { buildAssets };
