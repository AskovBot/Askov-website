export type NavPage = "home" | "features" | "docs" | "faq" | "changelog" | "add";

export interface SiteConfig {
  /** Public origin, without a trailing slash. */
  siteUrl: string;
  /** URL prefix the site is served under, always with a trailing slash. */
  base: string;
  /** Hashed CSS asset emitted by Vite, relative to dist (set by the build). */
  cssFile: string;
}

function readBase(): string {
  const raw = process.env.BASE_PATH ?? "/Askov-website";
  const withLeadingSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function loadConfig(cssFile: string): SiteConfig {
  return {
    siteUrl: (process.env.SITE_URL ?? "https://askovbot.github.io").replace(/\/$/, ""),
    base: readBase(),
    cssFile,
  };
}

/** Join the base path with a route that has no leading slash. */
export function baseUrl(config: SiteConfig, route: string): string {
  return `${config.base}${route}`;
}

/** Absolute URL of a route, used for canonical links and Open Graph tags. */
export function absoluteUrl(config: SiteConfig, route: string): string {
  return new URL(baseUrl(config, route), `${config.siteUrl}/`).toString();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
