import { baseUrl, escapeHtml, type NavPage, type SiteConfig } from "../site.js";

export function header(config: SiteConfig, active?: NavPage): string {
  const base = config.base;
  const link = (route: string, page: NavPage, label: string): string =>
    `<a href="${baseUrl(config, route)}"${active === page ? ' class="active"' : ""}>${label}</a>`;
  return `<header class="site-header">
  <div class="container">
    <a class="brand" href="${base}" aria-label="Askov — home">
      <img src="${base}askov.jpg" alt="Askov" width="36" height="36" />
      <span>Askov</span>
    </a>
    <nav class="nav" aria-label="Main navigation">
      ${link("", "home", "Home")}
      ${link("features/", "features", "Capabilities")}
      ${link("docs/", "docs", "Docs")}
      ${link("faq/", "faq", "FAQ")}
      ${link("changelog/", "changelog", "Changelog")}
      <a href="${base}add/" class="nav-cta">Add Askov</a>
      <a href="https://github.com/AskovBot" target="_blank" rel="noreferrer">GitHub</a>
    </nav>
  </div>
</header>`;
}

export function footer(config: SiteConfig): string {
  const base = config.base;
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col footer-brand">
        <a class="brand" href="${base}">
          <img src="${base}askov.jpg" alt="Askov" width="36" height="36" />
          <span>Askov</span>
        </a>
        <p>Your future favorite bot on GitHub.</p>
      </div>
      <nav class="footer-col" aria-label="Product">
        <h3>Product</h3>
        <ul>
          <li><a href="${base}features/">Capabilities</a></li>
          <li><a href="${base}docs/">Docs</a></li>
          <li><a href="${base}add/">Add Askov</a></li>
          <li><a href="${base}faq/">FAQ</a></li>
          <li><a href="${base}changelog/">Changelog</a></li>
        </ul>
      </nav>
      <nav class="footer-col" aria-label="Resources">
        <h3>Resources</h3>
        <ul>
          <li>
            <a href="https://github.com/AskovBot" target="_blank" rel="noreferrer">Askov on GitHub</a>
          </li>
          <li>
            <a href="https://github.com/AskovBot/Askov-website" target="_blank" rel="noreferrer">Website source</a>
          </li>
        </ul>
      </nav>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Askov — Your future favorite bot on GitHub.</span>
      <span>Made by AskovTeam</span>
    </div>
  </div>
</footer>`;
}

export interface LayoutOptions {
  title: string;
  description: string;
  route: string;
  active?: NavPage;
  body: string;
}

export function layout(config: SiteConfig, options: LayoutOptions): string {
  const fullTitle = `${options.title} — Askov`;
  const canonical = new URL(baseUrl(config, options.route), `${config.siteUrl}/`).toString();
  const ogImage = `${config.siteUrl}${config.base}askov.jpg`;
  const title = escapeHtml(fullTitle);
  const description = escapeHtml(options.description);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta name="theme-color" content="#0c0c10" />
    <link rel="icon" type="image/svg+xml" href="${config.base}favicon.svg" />
    <link rel="apple-touch-icon" href="${config.base}askov.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Askov" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:alt" content="Askov" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="Askov" />
    <link rel="stylesheet" href="${config.base}${config.cssFile}" />
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to content</a>
    ${header(config, options.active)}
    <main id="main-content">
      ${options.body}
    </main>
    ${footer(config)}
  </body>
</html>
`;
}
