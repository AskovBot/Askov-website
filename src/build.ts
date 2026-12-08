import { build as viteBuild } from "vite";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { absoluteUrl, loadConfig } from "./site.js";
import { layout } from "./components/layout.js";
import { pages } from "./pages.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const LASTMOD = "2026-12-07";

interface ViteManifestEntry {
  file: string;
}

function findCssFile(): string {
  const manifestPath = join(distDir, ".vite", "manifest.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf-8")) as Record<
    string,
    ViteManifestEntry
  >;
  const entry = Object.values(manifest).find((item) => item.file.endsWith(".css"));
  if (!entry) {
    throw new Error("No CSS asset found in the Vite manifest");
  }
  return entry.file;
}

function sitemapXml(config: ReturnType<typeof loadConfig>): string {
  const urls = pages
    .filter((page) => page.sitemap)
    .map(
      (page) => `  <url>
    <loc>${absoluteUrl(config, page.route)}</loc>
    <lastmod>${LASTMOD}</lastmod>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function robotsTxt(config: ReturnType<typeof loadConfig>): string {
  return `User-agent: *
Allow: /

Sitemap: ${absoluteUrl(config, "sitemap.xml")}
`;
}

export async function buildSite(): Promise<void> {
  rmSync(distDir, { recursive: true, force: true });
  await viteBuild();
  const config = loadConfig(findCssFile());
  for (const page of pages) {
    const html = layout(config, {
      title: page.title,
      description: page.description,
      route: page.route,
      active: page.active,
      body: page.render(config),
    });
    const outPath = join(distDir, page.file);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html);
  }
  writeFileSync(join(distDir, "sitemap.xml"), sitemapXml(config));
  writeFileSync(join(distDir, "robots.txt"), robotsTxt(config));
  console.log(`Built ${pages.length} pages into ${distDir}`);
  console.log(`Site: ${config.siteUrl}${config.base}`);
}

const isMainModule = process.argv[1] === fileURLToPath(import.meta.url);
if (isMainModule) {
  await buildSite();
}
