const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3001;
const ALT_PORT = 3000;
const PUBLIC_DIR = __dirname;
const IMAGES_DIR = path.join(PUBLIC_DIR, "images");

if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function requestHandler(req, res) {
  // Handle photo upload endpoint
  if (req.method === "POST" && req.url.startsWith("/upload-photo")) {
    const urlParams = new URL(req.url, `http://localhost:${PORT}`);
    const photoSlot = urlParams.searchParams.get("slot") || "hero";
    if (!["hero", "chef", "fish-nirvana"].includes(photoSlot)) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: false, error: "Unknown photo slot" }));
      return;
    }
    const filename = `${photoSlot}.jpg`;
    const targetFile = path.join(IMAGES_DIR, filename);

    const chunks = [];
    let totalBytes = 0;
    let tooLarge = false;
    req.on("data", (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > 12 * 1024 * 1024) {
        tooLarge = true;
        chunks.length = 0;
      } else if (!tooLarge) {
        chunks.push(chunk);
      }
    });
    req.on("end", () => {
      if (tooLarge) {
        res.writeHead(413, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: false,
            error: "Photo must be 12 MB or smaller",
          }),
        );
        return;
      }
      const buffer = Buffer.concat(chunks);
      if (!buffer.length) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: false,
            error: "The uploaded photo was empty",
          }),
        );
        return;
      }
      fs.writeFile(targetFile, buffer, (err) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ success: false, error: err.message }));
          return;
        }
        console.log(
          `Saved local real photo: images/${filename} (${buffer.length} bytes)`,
        );
        res.writeHead(200, {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        });
        res.end(
          JSON.stringify({
            success: true,
            path: `images/${filename}?t=${Date.now()}`,
          }),
        );
      });
    });
    return;
  }

  // Handle static file serving
  let reqPath;
  try {
    reqPath = decodeURIComponent(
      new URL(req.url, `http://localhost:${PORT}`).pathname,
    );
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("400 Bad Request");
    return;
  }
  const relativePath =
    reqPath === "/" ? "index.html" : reqPath.replace(/^[/\\]+/, "");
  const rootPath = path.resolve(PUBLIC_DIR);
  const filePath = path.resolve(rootPath, relativePath);
  if (filePath !== rootPath && !filePath.startsWith(rootPath + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": contentType,
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache",
    });
    fs.createReadStream(filePath).pipe(res);
  });
}

// Start on primary port 3001
const server1 = http.createServer(requestHandler);
server1.listen(PORT, "127.0.0.1", () => {
  console.log(
    `Website live at http://localhost:${PORT} and http://127.0.0.1:${PORT}`,
  );
});

// Also start on port 3000 if available
const server2 = http.createServer(requestHandler);
server2
  .listen(ALT_PORT, "127.0.0.1", () => {
    console.log(`Also listening on http://localhost:${ALT_PORT}`);
  })
  .on("error", (e) => {
    console.log(`Port ${ALT_PORT} in use or skipped: ${e.message}`);
  });
