import type { Page } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { baseUrl } from "../site.js";
import { hero } from "../components/hero.js";
import { featureGrid } from "../components/featureGrid.js";
import { steps } from "../components/steps.js";
import { callToAction } from "../components/callToAction.js";
import { capabilities } from "../data/capabilities.js";

export const page: Page = {
  route: "",
  file: "index.html",
  title: "Askov — Your future favorite bot on GitHub",
  description:
    "Askov writes code, builds APIs, and much more. Add AskovBot as a contributor to your repository.",
  active: "home",
  sitemap: true,
  render(config: SiteConfig): string {
    return `${hero(
      config,
      "Your future favorite bot on GitHub.",
      "Askov writes code, builds APIs, and much more — directly in your repository.",
    )}

  <section class="section muted">
    <div class="container">
      <h2>What Askov does</h2>
      <p class="section-intro">
        A bot built for real repositories — it works where your code already
        lives.
      </p>
      ${featureGrid(capabilities.slice(0, 3))}
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>Get started in minutes</h2>
      <p class="section-intro">
        No setup, no configuration. One step is all it takes.
      </p>
      ${steps([
        {
          title: "Add AskovBot as a contributor",
          text: "Open your repository settings and add AskovBot as a collaborator.",
        },
        {
          title: "Askov joins your project",
          text: "Once added, Askov has access to your repository and its workflow.",
        },
        {
          title: "Start building",
          text: "Put Askov to work on code, APIs, and whatever your project needs next.",
        },
      ])}
      <div class="cta-row" style="margin-top: 40px;">
        <a class="button" href="${baseUrl(config, "add/")}">See the full guide</a>
      </div>
    </div>
  </section>

  ${callToAction(config, {
    title: "Bring Askov to your repository",
    text: "Add AskovBot as a contributor and let it get to work on your code.",
  })}`;
  },
};
