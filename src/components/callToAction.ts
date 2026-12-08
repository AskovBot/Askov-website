import { baseUrl, escapeHtml, type SiteConfig } from "../site.js";

export interface CallToActionOptions {
  title: string;
  text: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function callToAction(config: SiteConfig, options: CallToActionOptions): string {
  const buttonLabel = options.buttonLabel ?? "Add Askov to your repository";
  const buttonHref = options.buttonHref ?? baseUrl(config, "add/");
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
