// ============================================================================
// LOCAL DEV SERVER
// Serves public/ static files and delegates /api/** to functions/api-handler.js
// ============================================================================

const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");
const { handleApi } = require("./functions/api-handler");

// Load .env from project root when running locally
try {
  require("dotenv").config({ path: path.join(__dirname, ".env") });
} catch {
  // dotenv is optional until installed
}

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
};

function setSecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer-when-downgrade");
}

function serveStatic(req, res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not found");
        return;
      }

      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal server error");
      return;
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  setSecurityHeaders(res);

  const parsed = url.parse(req.url, true);
  let pathname = decodeURIComponent(parsed.pathname || "/");

  if (pathname.startsWith("/api/")) {
    try {
      await handleApi(req, res, pathname);
    } catch (error) {
      console.error("API ERROR:", error);

      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            error: "Something went wrong on our end. Please try again.",
          })
        );
      }
    }
    return;
  }

  if (pathname === "/") {
    pathname = "/index.html";
  }

  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("Forbidden");
    return;
  }

  serveStatic(req, res, filePath);
});

async function boot() {
  const { supabase } = require("./functions/supabase");

  const { error } = await supabase.from("settings").select("key").limit(1);

  if (error) {
    console.error(
      "Supabase connection failed:",
      error.message,
      "\n→ Have you run the SQL migration in supabase/migrations/001_initial_schema.sql?"
    );
    process.exit(1);
  }

  console.log("Connected to Supabase.");

  server.listen(PORT, () => {
    console.log(`SIBSA MAP Portal running at http://localhost:${PORT}`);
  });
}

boot().catch((err) => {
  console.error("FULL ERROR:");
  console.error(err);
  console.error(err.stack);
  process.exit(1);
});
