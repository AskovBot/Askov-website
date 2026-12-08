import type { Page } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { baseUrl } from "../site.js";
import { steps } from "../components/steps.js";
import { callToAction } from "../components/callToAction.js";

export const page: Page = {
  route: "add/",
  file: "add/index.html",
  title: "Add Askov",
  description:
    "How to add AskovBot as a contributor to your GitHub repository, step by step.",
  active: "add",
  sitemap: true,
  render(config: SiteConfig): string {
    return `<section class="page-header">
    <div class="container">
      <h1>Add Askov to your repository</h1>
      <p>
        Adding Askov takes less than a minute. You only need access to your
        repository settings.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${steps([
        {
          title: "Open your repository on GitHub",
          text: "Go to the repository where you want Askov to work.",
        },
        {
          title: "Go to Settings, then Collaborators",
          text: "In the repository sidebar, open Settings and then Collaborators.",
        },
        {
          title: "Add AskovBot",
          text: "Click Add people, search for AskovBot, select it, and confirm the invitation.",
        },
        {
          title: "Done",
          text: "Once the invitation is accepted, Askov is part of your repository and ready to work.",
        },
      ])}
      <div class="cta-row" style="margin-top: 40px;">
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
    title: "Questions about adding Askov?",
    text: "Check the docs and the FAQ for the full walkthrough.",
    buttonLabel: "Read the docs",
    buttonHref: baseUrl(config, "docs/"),
  })}`;
  },
};
