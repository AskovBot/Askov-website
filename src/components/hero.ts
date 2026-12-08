import { baseUrl, escapeHtml, type SiteConfig } from "../site.js";

export function hero(config: SiteConfig, title: string, lead: string): string {
  const base = config.base;
  return `<section class="hero">
  <div class="container">
    <img
      class="avatar"
      src="${base}askov.jpg"
      alt="Askov, a wolf in a black hoodie on a pink background"
      width="148"
      height="148"
    />
    <h1>${escapeHtml(title)}</h1>
    <p class="lead">${escapeHtml(lead)}</p>
    <div class="cta-row">
      <a class="button" href="${base}add/">Add Askov to your repository</a>
      <a
        class="button secondary"
        href="https://github.com/AskovBot"
        target="_blank"
        rel="noreferrer">View on GitHub</a
      >
    </div>
  </div>
</section>`;
}
