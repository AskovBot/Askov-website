import { escapeHtml, type SiteConfig } from "../site.js";
import { localeUrl, type LocaleStrings, type PageContext } from "../i18n/index.js";

export interface CallToActionOptions {
  title: string;
  text: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function callToAction(
  config: SiteConfig,
  ctx: PageContext,
  strings: LocaleStrings,
  options: CallToActionOptions,
): string {
  const buttonLabel = options.buttonLabel ?? strings.hero.addButton;
  const buttonHref = options.buttonHref ?? localeUrl(config, ctx, "add/");
  return `<section class="section">
  <div class="container">
    <div class="cta-banner">
      <h2>${escapeHtml(options.title)}</h2>
      <p>${escapeHtml(options.text)}</p>
      <div class="cta-row">
        <a class="button" href="${buttonHref}">${escapeHtml(buttonLabel)}</a>
      </div>
    </div>
  </div>
</section>`;
}
