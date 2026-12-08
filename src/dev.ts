import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { watch } from "node:fs";
import { join } from "node:path";
import { buildSite } from "./build.js";
import { serveStatic } from "./static.js";

const PORT = Number(process.env.PORT ?? 5173);
const distDir = join(process.cwd(), "dist");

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

const server = createServer((request: IncomingMessage, response: ServerResponse) => {
  const url = new URL(request.url ?? "/", `http://localhost:${PORT}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith("/")) {
    pathname += "index.html";
  }
  serveStatic(distDir, pathname, response);
});

await rebuild();
watch(join(process.cwd(), "src"), { recursive: true }, () => void rebuild());
watch(join(process.cwd(), "public"), { recursive: true }, () => void rebuild());

server.listen(PORT, () => {
  console.log(`Askov website dev server at http://localhost:${PORT}/`);
});
