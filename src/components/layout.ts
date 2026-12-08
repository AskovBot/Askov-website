import { absoluteUrl, baseUrl, escapeHtml, type NavPage, type SiteConfig } from "../site.js";
import {
  DEFAULT_LOCALE,
  localeLabels,
  localeRoute,
  localeUrl,
  LOCALES,
  stringsFor,
  type Locale,
  type LocaleStrings,
  type PageContext,
} from "../i18n/index.js";

export function languageSwitcher(
  config: SiteConfig,
  ctx: PageContext,
  route: string,
  strings: LocaleStrings,
): string {
  const items = LOCALES.map((locale: Locale) => {
    const isCurrent = locale === ctx.locale && (ctx.localized || locale === DEFAULT_LOCALE);
    if (isCurrent) {
      return `<span class="active" aria-current="true">${localeLabels[locale]}</span>`;
    }
    // The default locale (pt-br) lives at the root; the others under /language/<locale>/.
    const href =
      locale === DEFAULT_LOCALE
        ? baseUrl(config, route)
        : baseUrl(config, `language/${locale}/${route}`);
    return `<a href="${href}" hreflang="${stringsFor(locale).hreflang}">${localeLabels[locale]}</a>`;
  }).join("\n      ");
  return `<div class="lang-switcher" role="group" aria-label="${escapeHtml(strings.switcherLabel)}">
      ${items}
    </div>`;
}

export function header(
  config: SiteConfig,
  ctx: PageContext,
  strings: LocaleStrings,
  route: string,
  active?: NavPage,
): string {
  const base = config.base;
  const link = (path: string, page: NavPage, label: string): string =>
    `<a href="${localeUrl(config, ctx, path)}"${active === page ? ' class="active"' : ""}>${label}</a>`;
  return `<header class="site-header">
  <div class="container">
    <a class="brand" href="${localeUrl(config, ctx, "")}" aria-label="${escapeHtml(strings.nav.brand)}">
      <img src="${base}askov.jpg" alt="Askov" width="36" height="36" />
      <span>Askov</span>
    </a>
    <nav class="nav" aria-label="${escapeHtml(strings.nav.main)}">
      ${link("", "home", strings.nav.home)}
      ${link("features/", "features", strings.nav.capabilities)}
      ${link("docs/", "docs", strings.nav.docs)}
      ${link("faq/", "faq", strings.nav.faq)}
      ${link("changelog/", "changelog", strings.nav.changelog)}
      <a href="${localeUrl(config, ctx, "add/")}" class="nav-cta">${escapeHtml(strings.nav.add)}</a>
      <a href="https://github.com/AskovBot" target="_blank" rel="noreferrer">${escapeHtml(strings.nav.github)}</a>
      ${languageSwitcher(config, ctx, route, strings)}
    </nav>
  </div>
</header>`;
}

export function footer(config: SiteConfig, ctx: PageContext, strings: LocaleStrings): string {
  const base = config.base;
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col footer-brand">
        <a class="brand" href="${localeUrl(config, ctx, "")}">
          <img src="${base}askov.jpg" alt="Askov" width="36" height="36" />
          <span>Askov</span>
        </a>
        <p>${escapeHtml(strings.footer.tagline)}</p>
      </div>
      <nav class="footer-col" aria-label="${escapeHtml(strings.footer.product)}">
        <h3>${escapeHtml(strings.footer.product)}</h3>
        <ul>
          <li><a href="${localeUrl(config, ctx, "features/")}">${escapeHtml(strings.nav.capabilities)}</a></li>
          <li><a href="${localeUrl(config, ctx, "docs/")}">${escapeHtml(strings.nav.docs)}</a></li>
          <li><a href="${localeUrl(config, ctx, "add/")}">${escapeHtml(strings.nav.add)}</a></li>
          <li><a href="${localeUrl(config, ctx, "faq/")}">${escapeHtml(strings.nav.faq)}</a></li>
          <li><a href="${localeUrl(config, ctx, "changelog/")}">${escapeHtml(strings.nav.changelog)}</a></li>
        </ul>
      </nav>
      <nav class="footer-col" aria-label="${escapeHtml(strings.footer.resources)}">
        <h3>${escapeHtml(strings.footer.resources)}</h3>
        <ul>
          <li>
            <a href="https://github.com/AskovBot" target="_blank" rel="noreferrer">${escapeHtml(strings.footer.askovOnGithub)}</a>
          </li>
          <li>
            <a href="https://github.com/AskovBot/Askov-website" target="_blank" rel="noreferrer">${escapeHtml(strings.footer.websiteSource)}</a>
          </li>
        </ul>
      </nav>
    </div>
    <div class="footer-bottom">
      <span>${escapeHtml(strings.footer.copyright)}</span>
      <span>Made by AskovTeam</span>
    </div>
  </div>
</footer>`;
}

export interface LayoutOptions {
  title: string;
  description: string;
  /** Bare route of the page (for example "docs/" or "" for home). */
  route: string;
  ctx: PageContext;
  active?: NavPage;
  body: string;
}

const SITE_SCRIPT = `<script>
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (reduce || !("IntersectionObserver" in window)) return;
  var targets = document.querySelectorAll(
    "main section, main .card, main .steps li, main .faq-item, main .changelog-entry",
  );
  targets.forEach(function (el) { el.classList.add("reveal"); });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach(function (el) { observer.observe(el); });
})();
</script>`;

export function layout(config: SiteConfig, options: LayoutOptions): string {
  const { ctx } = options;
  const strings = stringsFor(ctx.locale);
  const fullTitle = `${options.title} — Askov`;
  // The root tree is the canonical pt-br version: every pt-br page
  // (root or /language/pt-br/) has the root URL as its canonical.
  const canonicalRoute =
    ctx.locale === DEFAULT_LOCALE ? options.route : localeRoute(ctx, options.route);
  const canonical = absoluteUrl(config, canonicalRoute);
  const ogImage = `${config.siteUrl}${config.base}askov.jpg`;
  const title = escapeHtml(fullTitle);
  const description = escapeHtml(options.description);
  // hreflang points at the canonical URL of each language version; the
  // root pt-br page is the x-default version.
  const alternates = [
    { hreflang: "en", href: absoluteUrl(config, `language/en/${options.route}`) },
    { hreflang: "pt-BR", href: absoluteUrl(config, options.route) },
    { hreflang: "es", href: absoluteUrl(config, `language/es/${options.route}`) },
    { hreflang: "x-default", href: absoluteUrl(config, options.route) },
  ]
    .map((alt) => `    <link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`)
    .join("\n");
  return `<!doctype html>
<html lang="${strings.lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
${alternates}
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
    ${header(config, ctx, strings, options.route, options.active)}
    <main id="main-content">
      ${options.body}
    </main>
    ${footer(config, ctx, strings)}
    ${SITE_SCRIPT}
  </body>
</html>
`;
}
