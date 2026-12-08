import type { Page } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { callToAction } from "../components/callToAction.js";

export const page: Page = {
  route: "changelog/",
  file: "changelog/index.html",
  title: "Changelog",
  description: "Release history for Askov and its website.",
  active: "changelog",
  sitemap: true,
  render(config: SiteConfig): string {
    return `<section class="page-header">
    <div class="container">
      <h1>Changelog</h1>
      <p>
        Release history for Askov and this website.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container changelog">
      <article class="changelog-entry">
        <span class="version">0.1.0</span>
        <br />
        <time datetime="2026-12-07">December 7, 2026</time>
        <ul>
          <li>Initial release of the Askov website.</li>
          <li>Home, Capabilities, and Add Askov pages.</li>
          <li>Java API service with status and capabilities endpoints.</li>
        </ul>
      </article>
    </div>
  </section>

  ${callToAction(config, {
    title: "Follow the project",
    text: "Watch the repository to keep up with future releases.",
    buttonLabel: "Visit Askov on GitHub",
    buttonHref: "https://github.com/AskovBot",
  })}`;
  },
};
