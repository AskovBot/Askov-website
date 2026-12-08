import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, watch } from "node:fs";
import { extname, join } from "node:path";
import { buildSite } from "./build.js";

const PORT = Number(process.env.PORT ?? 5173);
const distDir = join(process.cwd(), "dist");

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

let building = false;
let rebuildQueued = false;

async function rebuild(): Promise<void> {
  if (building) {
    rebuildQueued = true;
    return;
  }
  building = true;
  try {
    await buildSite();
  } catch (error) {
    console.error("Build failed:", error);
  } finally {
    building = false;
    if (rebuildQueued) {
      rebuildQueued = false;
      void rebuild();
    }
  }
}

function sendFile(response: ServerResponse, filePath: string): void {
  readFile(filePath)
    .then((content) => {
      response.writeHead(200, { "Content-Type": MIME[extname(filePath)] ?? "application/octet-stream" });
      response.end(content);
    })
    .catch(() => {
      const notFound = join(distDir, "404.html");
      if (existsSync(notFound)) {
        readFile(notFound).then((content) => {
          response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
          response.end(content);
        });
      } else {
        response.writeHead(404, { "Content-Type": "text/plain" });
        response.end("Not found");
      }
    });
}

const server = createServer((request: IncomingMessage, response: ServerResponse) => {
  const url = new URL(request.url ?? "/", `http://localhost:${PORT}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith("/")) {
    pathname += "index.html";
  }
  sendFile(response, join(distDir, pathname));
});

await rebuild();
watch(join(process.cwd(), "src"), { recursive: true }, () => void rebuild());
watch(join(process.cwd(), "public"), { recursive: true }, () => void rebuild());

server.listen(PORT, () => {
  console.log(`Askov website dev server at http://localhost:${PORT}/`);
});
