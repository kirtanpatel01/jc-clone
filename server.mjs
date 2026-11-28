import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3300;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".pdf": "application/pdf",
  ".webmanifest": "application/manifest+json",
};

// Load initial notes and visits
const notesFile = path.join(__dirname, "mock-notes.json");
let notesData = { notes: [] };
if (fs.existsSync(notesFile)) {
  try {
    notesData = JSON.parse(fs.readFileSync(notesFile, "utf-8"));
  } catch (_) {}
}

const visitsFile = path.join(__dirname, "mock-visits.json");
let visitsCount = 8494;
if (fs.existsSync(visitsFile)) {
  try {
    const vd = JSON.parse(fs.readFileSync(visitsFile, "utf-8"));
    if (vd.count) visitsCount = vd.count;
  } catch (_) {}
}

function sendJson(res, statusCode, data) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(payload),
    "Access-Control-Allow-Origin": "*",
  });
  res.end(payload);
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  let pathname = decodeURIComponent(urlObj.pathname);

  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  // Stub Vercel Insights analytics script
  if (pathname.includes("/_vercel/insights/script.js")) {
    res.writeHead(200, {
      "Content-Type": "text/javascript; charset=utf-8",
      "Cache-Control": "no-cache",
      "Access-Control-Allow-Origin": "*",
    });
    res.end("/* vercel insights local stub */");
    return;
  }

  // API: /api/visits
  if (pathname === "/api/visits") {
    if (req.method === "POST") {
      visitsCount++;
      fs.writeFileSync(
        visitsFile,
        JSON.stringify({ count: visitsCount }, null, 2),
      );
    }
    sendJson(res, 200, { count: visitsCount });
    return;
  }

  // API: /api/notes
  if (pathname === "/api/notes") {
    if (req.method === "GET") {
      sendJson(res, 200, notesData);
      return;
    }
    if (req.method === "POST") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });
      req.on("end", () => {
        try {
          const newNote = JSON.parse(body);
          newNote.id = "note_" + Date.now();
          newNote.at = Date.now();
          notesData.notes.unshift(newNote);
          fs.writeFileSync(notesFile, JSON.stringify(notesData, null, 2));
          sendJson(res, 200, { ok: true, note: newNote });
        } catch (e) {
          sendJson(res, 400, { error: "Invalid JSON" });
        }
      });
      return;
    }
  }

  // Rewrite any nested /v2/ request (like /work/v2/...) directly to /v2/...
  if (pathname.includes("/v2/")) {
    pathname = pathname.slice(pathname.indexOf("/v2/"));
  }

  // Normalize static file path
  let filePath = path.join(__dirname, pathname.replace(/^\//, ""));

  // If requesting root or a directory, look for index.html
  if (pathname === "/" || !path.extname(pathname)) {
    // If it's a SPA route like /work/eazydiner or section route
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(__dirname, "index.html");
    }
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback for SPA routing
      const indexFile = path.join(__dirname, "index.html");
      fs.readFile(indexFile, (err2, content) => {
        if (err2) {
          res.writeHead(404, { "Content-Type": "text/plain" });
          res.end("Not Found");
        } else {
          res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
          res.end(content);
        }
      });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stats.size,
      "Cache-Control": "no-cache",
      "Access-Control-Allow-Origin": "*",
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Local James Chugh clone running at http://localhost:${PORT}/`);
});
