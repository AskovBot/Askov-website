import type { PageDef } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { escapeHtml } from "../site.js";
import { stringsFor, type PageContext } from "../i18n/index.js";
import { callToAction } from "../components/callToAction.js";

export const page: PageDef = {
  route: "changelog/",
  file: "changelog/index.html",
  active: "changelog",
  sitemap: true,
  render(config: SiteConfig, ctx: PageContext) {
    const strings = stringsFor(ctx.locale);
    const changelog = strings.changelog;
    const entries = changelog.entries
      .map(
        (entry) => `<article class="changelog-entry">
        <span class="version">${escapeHtml(entry.version)}</span>
        <br />
        <time datetime="${escapeHtml(entry.datetime)}">${escapeHtml(entry.date)}</time>
        <ul>
          ${entry.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("\n          ")}
        </ul>
      </article>`,
      )
      .join("\n      ");
    return {
      title: changelog.title,
      description: changelog.description,
      body: `<section class="page-header">
    <div class="container">
      <h1>${changelog.heading}</h1>
      <p>
        ${changelog.intro}
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container changelog">
      ${entries}
    </div>
  </section>

  ${callToAction(config, ctx, strings, {
    title: changelog.ctaTitle,
    text: changelog.ctaText,
    buttonLabel: changelog.ctaButton,
    buttonHref: "https://github.com/AskovBot",
  })}`,
    };
  },
};
