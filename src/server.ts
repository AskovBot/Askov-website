import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { serveStatic, sendNotFound } from "./static.js";
import { pageDefs } from "./pages.js";
import { capabilitiesFor } from "./data/capabilities.js";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "./i18n/index.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const PORT = Number(process.env.PORT ?? 3000);
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf-8")) as {
  version: string;
};

const LOCALE_NAMES: Record<Locale, string> = {
  "pt-br": "Português (Brasil)",
  en: "English",
  es: "Español",
};

const CRAWLER_TOKENS = [
  "googlebot",
  "bingbot",
  "slurp",
  "duckduckbot",
  "baiduspider",
  "yandexbot",
  "sogou",
  "exabot",
  "facebot",
  "facebookexternalhit",
  "twitterbot",
  "linkedinbot",
  "applebot",
  "semrushbot",
  "ahrefsbot",
  "mj12bot",
  "dotbot",
  "petalbot",
  "bytespider",
  "gptbot",
  "chatgpt-user",
  "claudebot",
  "anthropic-ai",
  "perplexitybot",
  "ccbot",
  "omgili",
  "ia_archiver",
];

/** True when the request comes from a crawler/bot (the ones robots.txt targets). */
function isCrawler(request: IncomingMessage): boolean {
  const userAgent = (request.headers["user-agent"] ?? "").toLowerCase();
  return CRAWLER_TOKENS.some((token) => userAgent.includes(token));
}

function uptimeSeconds(): number {
  return Math.floor(process.uptime());
}

function sendJson(response: ServerResponse, status: number, data: unknown): void {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data, null, 2));
}

function isLocale(value: string | null): value is Locale {
  return value !== null && (LOCALES as readonly string[]).includes(value);
}

function apiStatus(): Record<string, unknown> {
  return {
    name: "Askov",
    version: pkg.version,
    status: "ok",
    uptimeSeconds: uptimeSeconds(),
    defaultLocale: DEFAULT_LOCALE,
    locales: LOCALES,
    pages: pageDefs.length,
    renderedPages: pageDefs.length * (LOCALES.length + 1),
  };
}

function apiCapabilities(url: URL): Record<string, unknown> {
  const locale = isLocale(url.searchParams.get("locale"))
    ? (url.searchParams.get("locale") as Locale)
    : DEFAULT_LOCALE;
  return { locale, capabilities: capabilitiesFor(locale) };
}

function apiLocales(): Record<string, unknown> {
  const ordered = [DEFAULT_LOCALE, ...LOCALES.filter((locale) => locale !== DEFAULT_LOCALE)];
  return {
    default: DEFAULT_LOCALE,
    locales: ordered.map((locale) => ({
      code: locale,
      name: LOCALE_NAMES[locale],
      route: locale === DEFAULT_LOCALE ? "/" : `/language/${locale}/`,
      ...(locale === DEFAULT_LOCALE
        ? { localizedRoute: `/language/${locale}/` }
        : {}),
    })),
  };
}

const server = createServer((request: IncomingMessage, response: ServerResponse) => {
  const url = new URL(request.url ?? "/", `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  if (pathname.startsWith("/api/")) {
    // Crawlers get the 404 page instead of the API (robots.txt also disallows /api/).
    if (isCrawler(request)) {
      sendNotFound(distDir, pathname, response);
      return;
    }
    if (request.method !== "GET") {
      sendJson(response, 405, { error: "Method not allowed" });
      return;
    }
    switch (pathname) {
      case "/api/status":
        sendJson(response, 200, apiStatus());
        return;
      case "/api/capabilities":
        sendJson(response, 200, apiCapabilities(url));
        return;
      case "/api/locales":
        sendJson(response, 200, apiLocales());
        return;
      case "/api/health":
        sendJson(response, 200, { status: "ok", uptimeSeconds: uptimeSeconds() });
        return;
      default:
        sendJson(response, 404, { error: "Unknown API endpoint" });
        return;
    }
  }

  let filePath = pathname;
  if (filePath.endsWith("/")) {
    filePath += "index.html";
  }
  serveStatic(distDir, filePath, response);
});

if (!existsSync(join(distDir, "index.html"))) {
  console.error(
    `dist/ is not built. Run "npm run build" first (for this server: ` +
      `SITE_URL=http://localhost:${PORT} BASE_PATH=/ npm run build).`,
  );
  process.exit(1);
}

server.listen(PORT, () => {
  console.log(`Askov website at http://localhost:${PORT}/`);
  console.log(`API status at http://localhost:${PORT}/api/status`);
});
