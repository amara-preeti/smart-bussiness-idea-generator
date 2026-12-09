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
  const rawString = String(rawUrl || "/");
  const pathOnly = rawString.split("?")[0].split("#")[0] || "/";
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathOnly);
  } catch {
    return { allowed: false, badRequest: true, filePath: null };
  }

  const urlPath = decodedPath === "/" ? "/index.html" : decodedPath;
  const normalizedRequest = urlPath.replace(/\\/g, "/");
  const rawSegments = normalizedRequest.split("/").filter(Boolean);
  if (rawSegments.some((segment) => segment === "..")) {
    return { allowed: false, badRequest: false, filePath: null };
  }

  const cleanRelative = path.posix.normalize(normalizedRequest).replace(/^\/+/, "");
  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(resolvedRoot, cleanRelative);
  const relative = path.relative(resolvedRoot, resolvedTarget);

  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    return { allowed: false, badRequest: false, filePath: null };
  }
  if (isRestrictedPath(relative)) {
    return { allowed: false, badRequest: false, filePath: null };
  }
  return { allowed: true, badRequest: false, filePath: resolvedTarget };
}

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'",
};

function serveStatic(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": MIME[path.extname(filePath)] || "text/plain; charset=utf-8",
    });
    res.end(data);
  });
}

function handleRequest(rootDir = __dirname) {
  return (req, res) => {
    const rawUrl = req.url || "/";
    const { allowed, badRequest, filePath } = resolveSafePath(rootDir, rawUrl);
    if (badRequest) {
      res.writeHead(400, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
      res.end("Bad Request");
      return;
    }
    if (!allowed || !filePath) {
      res.writeHead(403, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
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
  SECURITY_HEADERS,
  createAppServer,
  handleRequest,
  resolveSafePath,
  isRestrictedPath,
};
