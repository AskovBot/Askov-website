import type { Page } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { featureGrid } from "../components/featureGrid.js";
import { callToAction } from "../components/callToAction.js";
import { capabilities } from "../data/capabilities.js";

export const page: Page = {
  route: "features/",
  file: "features/index.html",
  title: "Capabilities",
  description:
    "What Askov can do for your repository: write code, build APIs, and much more.",
  active: "features",
  sitemap: true,
  render(config: SiteConfig): string {
    return `<section class="page-header">
    <div class="container">
      <h1>Capabilities</h1>
      <p>
        Askov is built to be useful from day one — and to keep up as your
        project grows.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${featureGrid(capabilities)}
    </div>
  </section>

  <section class="section muted">
    <div class="container">
      <h2>Built for GitHub</h2>
      <p class="section-intro">
        Askov lives on GitHub and works inside your repositories — no external
        dashboards, no extra tooling to learn.
      </p>
      <div class="cta-row">
        <a
          class="button"
          href="https://github.com/AskovBot"
          target="_blank"
          rel="noreferrer">Visit Askov on GitHub</a
        >
      </div>
    </div>
  </section>

  ${callToAction(config, {
    title: "Put Askov to work",
    text: "Add AskovBot as a contributor and start building.",
  })}`;
  },
};
