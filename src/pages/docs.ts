import type { Page } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { escapeHtml } from "../site.js";
import { callToAction } from "../components/callToAction.js";
import { docsSections } from "../data/docs.js";

export const page: Page = {
  route: "docs/",
  file: "docs/index.html",
  title: "Docs",
  description:
    "Documentation for Askov: how to add it to your repository and how it works.",
  active: "docs",
  sitemap: true,
  render(config: SiteConfig): string {
    const sections = docsSections
      .map((section) => {
        const paragraphs = section.paragraphs
          .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
          .join("\n            ");
        const bullets = section.bullets
          ? `<ul>
                ${section.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("\n                ")}
              </ul>`
          : "";
        return `<section id="${escapeHtml(section.id)}">
            <h2>${escapeHtml(section.title)}</h2>
            ${paragraphs}
            ${bullets}
          </section>`;
      })
      .join("\n      ");
    return `<section class="page-header">
    <div class="container">
      <h1>Documentation</h1>
      <p>
        Everything you need to put Askov to work in your repository.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container docs">
      ${sections}
    </div>
  </section>

  ${callToAction(config, {
    title: "Ready to add Askov?",
    text: "One step is all it takes — add AskovBot as a contributor to your repository.",
  })}`;
  },
};
