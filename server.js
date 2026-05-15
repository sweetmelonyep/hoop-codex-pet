const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "public");
const port = Number(process.env.APP_PORT || process.env.PORT || 3000);
const host = process.env.APP_HOSTNAME || process.env.HOST || "0.0.0.0";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".zip": "application/zip",
  ".txt": "text/plain; charset=utf-8"
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function safeFilePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const normalized = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(root, normalized === "/" ? "index.html" : normalized);
  if (!filePath.startsWith(root)) return null;
  return filePath;
}

const server = http.createServer((req, res) => {
  const requestPath = decodeURIComponent((req.url || "/").split("?")[0]);

  if (req.url === "/health") {
    send(res, 200, JSON.stringify({ status: "ok" }), {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    });
    return;
  }

  if (requestPath === "/assets/pet.json") {
    send(res, 302, "", {
      location: "/",
      "cache-control": "no-store"
    });
    return;
  }

  const filePath = safeFilePath(req.url || "/");
  if (!filePath) {
    send(res, 403, "Forbidden", { "content-type": "text/plain; charset=utf-8" });
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    const resolvedPath = !statError && stat.isDirectory()
      ? path.join(filePath, "index.html")
      : filePath;

    fs.readFile(resolvedPath, (readError, data) => {
      if (readError) {
        fs.readFile(path.join(root, "index.html"), (fallbackError, fallbackData) => {
          if (fallbackError) {
            send(res, 404, "Not found", { "content-type": "text/plain; charset=utf-8" });
            return;
          }
          send(res, 200, fallbackData, {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "no-store"
          });
        });
        return;
      }

      const ext = path.extname(resolvedPath).toLowerCase();
      send(res, 200, data, {
        "content-type": mimeTypes[ext] || "application/octet-stream",
        "cache-control": ext === ".html" ? "no-store" : "public, max-age=31536000, immutable"
      });
    });
  });
});

server.listen(port, host, () => {
  console.log(`Hoop pet page listening on http://${host}:${port}`);
});
