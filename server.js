// Simple local static server — no npm install or API connection needed
// Run: node server.js
// Then open: http://localhost:3000

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

// ── Static file helper ───────────────────────────────────────────────────────
const MIME = { ".html": "text/html", ".css": "text/css", ".js": "application/javascript" };
const RESTRICTED_PREFIXES = ["scripts", "python_app", "tests", "docs", "src", "node_modules"];
const RESTRICTED_FILES = new Set([
  "package.json",
  "package-lock.json",
  "pyproject.toml",
  "tsconfig.json",
  "requirements-dev.txt",
  "requirements-dev.lock",
  "server.js",
  "build.js",
  "start.bat",
]);

function isRestrictedPath(relativePath) {
  const normalized = relativePath.replace(/\\/g, "/");
  const segments = normalized.split("/").filter(Boolean);
  if (segments.some((segment) => segment.startsWith("."))) {
    return true;
  }
  if (segments.length > 0 && RESTRICTED_PREFIXES.includes(segments[0])) {
    return true;
  }
  if (segments.length === 1 && (RESTRICTED_FILES.has(segments[0]) || segments[0].endsWith(".zip"))) {
    return true;
  }
  return false;
}

function resolveSafePath(rootDir, rawUrl) {
  const urlPath = rawUrl === "/" ? "/index.html" : String(rawUrl || "/index.html");
  const normalizedRequest = urlPath.replace(/\\/g, "/");
  const rawSegments = normalizedRequest.split("/").filter(Boolean);
  if (rawSegments.some((segment) => segment === ".." || segment.toLowerCase().includes("%2e%2e"))) {
    return { allowed: false, filePath: null };
  }

  const cleanRelative = path.posix.normalize(normalizedRequest).replace(/^\/+/, "");
  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(resolvedRoot, cleanRelative);
  const relative = path.relative(resolvedRoot, resolvedTarget);

  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    return { allowed: false, filePath: null };
  }
  if (isRestrictedPath(relative)) {
    return { allowed: false, filePath: null };
  }
  return { allowed: true, filePath: resolvedTarget };
}

function serveStatic(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "text/plain" });
    res.end(data);
  });
}

function handleRequest(rootDir = __dirname) {
  return (req, res) => {
    const rawUrl = req.url || "/";
    const { allowed, filePath } = resolveSafePath(rootDir, rawUrl);
    if (!allowed || !filePath) {
      res.writeHead(403, { "Content-Type": "text/plain" });
      res.end("Forbidden");
      return;
    }
    serveStatic(res, filePath);
  };
}

function createAppServer(rootDir = __dirname) {
  return http.createServer(handleRequest(rootDir));
}

if (require.main === module) {
  createAppServer(__dirname).listen(PORT, () => {
    console.log(`✅ Server running → http://localhost:${PORT}`);
  });
}

module.exports = {
  createAppServer,
  handleRequest,
  resolveSafePath,
  isRestrictedPath,
};
