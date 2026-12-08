import { escapeHtml, type SiteConfig } from "../site.js";
import { localeUrl, type PageContext } from "../i18n/index.js";
import type { LocaleStrings } from "../i18n/index.js";

export function hero(config: SiteConfig, ctx: PageContext, strings: LocaleStrings): string {
  const base = config.base;
  const heroStrings = strings.hero;
  return `<section class="hero">
  <div class="container">
    <img
      class="avatar"
      src="${base}askov.jpg"
      alt="${escapeHtml(heroStrings.avatarAlt)}"
      width="148"
      height="148"
    />
    <h1>${escapeHtml(heroStrings.title)}</h1>
    <p class="lead">${escapeHtml(heroStrings.lead)}</p>
    <div class="cta-row">
      <a class="button" href="${localeUrl(config, ctx, "add/")}">${escapeHtml(heroStrings.addButton)}</a>
      <a
        class="button secondary"
        href="https://github.com/AskovBot"
        target="_blank"
        rel="noreferrer">${escapeHtml(heroStrings.githubButton)}</a
      >
    </div>
  </div>
</section>`;
}
