import type { Page } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { baseUrl } from "../site.js";

export const page: Page = {
  route: "404",
  file: "404.html",
  title: "Page not found",
  description: "The page you are looking for does not exist on the Askov website.",
  sitemap: false,
  render(config: SiteConfig): string {
    return `<section class="not-found">
    <div class="container">
      <p class="code">404</p>
      <h1>Page not found</h1>
      <p class="lead">
        This page does not exist — or it may have moved.
      </p>
      <div class="cta-row">
        <a class="button" href="${baseUrl(config, "")}">Back to home</a>
        <a
          class="button secondary"
          href="https://github.com/AskovBot"
          target="_blank"
          rel="noreferrer">Visit Askov on GitHub</a
        >
      </div>
    </div>
  </section>`;
  },
};
