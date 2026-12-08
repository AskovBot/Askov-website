import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";
import type { ServerResponse } from "node:http";

export const MIME: Record<string, string> = {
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

/** Resolve a request path inside distDir, or null when it escapes it. */
export function resolveStaticPath(distDir: string, pathname: string): string | null {
  const root = resolve(distDir);
  const resolved = resolve(join(root, pathname));
  if (resolved !== root && !resolved.startsWith(root + sep)) {
    return null;
  }
  return resolved;
}

/** Serve the 404 page for the requested locale when it exists. */
export function sendNotFound(
  distDir: string,
  pathname: string,
  response: ServerResponse,
): void {
  const match = pathname.match(/^\/language\/(en|pt-br|es)\//);
  const candidates = match
    ? [join(distDir, "language", match[1], "404.html"), join(distDir, "404.html")]
    : [join(distDir, "404.html")];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      readFile(candidate).then((content) => {
        response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        response.end(content);
      });
      return;
    }
  }
  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Not found");
}

/** Serve a file from distDir, falling back to the 404 page when missing. */
export function serveStatic(
  distDir: string,
  pathname: string,
  response: ServerResponse,
): void {
  const filePath = resolveStaticPath(distDir, pathname);
  if (filePath === null) {
    sendNotFound(distDir, pathname, response);
    return;
  }
  readFile(filePath)
    .then((content) => {
      response.writeHead(200, {
        "Content-Type": MIME[extname(filePath)] ?? "application/octet-stream",
      });
      response.end(content);
    })
    .catch(() => sendNotFound(distDir, pathname, response));
}
