import type { PageDef } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { escapeHtml } from "../site.js";
import { stringsFor, type PageContext } from "../i18n/index.js";
import { callToAction } from "../components/callToAction.js";
import { docsSectionsFor } from "../data/docs.js";

export const page: PageDef = {
  route: "docs/",
  file: "docs/index.html",
  active: "docs",
  sitemap: true,
  render(config: SiteConfig, ctx: PageContext) {
    const strings = stringsFor(ctx.locale);
    const docs = strings.docs;
    const sections = docsSectionsFor(ctx.locale)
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
    return {
      title: docs.title,
      description: docs.description,
      body: `<section class="page-header">
    <div class="container">
      <h1>${docs.heading}</h1>
      <p>
        ${docs.intro}
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container docs">
      ${sections}
    </div>
  </section>

  ${callToAction(config, ctx, strings, {
    title: docs.ctaTitle,
    text: docs.ctaText,
  })}`,
    };
  },
};
