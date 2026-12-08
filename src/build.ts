import { build as viteBuild } from "vite";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { absoluteUrl, loadConfig, type SiteConfig } from "./site.js";
import { layout } from "./components/layout.js";
import { pageDefs, type PageDef } from "./pages.js";
import {
  DEFAULT_LOCALE,
  localizedContext,
  LOCALES,
  ROOT_CONTEXT,
  type PageContext,
} from "./i18n/index.js";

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

interface RenderedPage {
  def: PageDef;
  ctx: PageContext;
  route: string;
  file: string;
}

function expandPages(): RenderedPage[] {
  const expanded: RenderedPage[] = [];
  for (const def of pageDefs) {
    expanded.push({ def, ctx: ROOT_CONTEXT, route: def.route, file: def.file });
    for (const locale of LOCALES) {
      expanded.push({
        def,
        ctx: localizedContext(locale),
        route: `language/${locale}/${def.route}`,
        file: `language/${locale}/${def.file}`,
      });
    }
  }
  return expanded;
}

function sitemapXml(config: SiteConfig, rendered: RenderedPage[]): string {
  // Only canonical URLs: /language/pt-br/ pages are duplicates of the
  // root pt-br pages and are left out.
  const urls = rendered
    .filter(
      (page) =>
        page.def.sitemap && !(page.ctx.localized && page.ctx.locale === DEFAULT_LOCALE),
    )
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

/**
 * Resolve the sitemap URL in the robots.txt copied from public/ into dist/.
 * Falls back to writing the file from scratch when public/robots.txt is
 * missing, so dist/robots.txt is always correct for the configured site.
 */
function writeRobotsTxt(config: SiteConfig): void {
  const robotsPath = join(distDir, "robots.txt");
  const sitemapUrl = absoluteUrl(config, "sitemap.xml");
  let content: string;
  try {
    content = readFileSync(robotsPath, "utf-8").replace("__SITEMAP_URL__", sitemapUrl);
  } catch {
    content = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;
  }
  writeFileSync(robotsPath, content);
}

export async function buildSite(): Promise<void> {
  rmSync(distDir, { recursive: true, force: true });
  await viteBuild();
  const config = loadConfig(findCssFile());
  const rendered = expandPages();
  for (const page of rendered) {
    const content = page.def.render(config, page.ctx);
    const html = layout(config, {
      title: content.title,
      description: content.description,
      route: page.def.route,
      ctx: page.ctx,
      active: page.def.active,
      body: content.body,
    });
    const outPath = join(distDir, page.file);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html);
  }
  writeFileSync(join(distDir, "sitemap.xml"), sitemapXml(config, rendered));
  writeRobotsTxt(config);
  console.log(`Built ${rendered.length} pages into ${distDir}`);
  console.log(`Site: ${config.siteUrl}${config.base}`);
}

const isMainModule = process.argv[1] === fileURLToPath(import.meta.url);
if (isMainModule) {
  await buildSite();
}
