import type { PageDef } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { localeUrl, stringsFor, type PageContext } from "../i18n/index.js";

export const page: PageDef = {
  route: "404",
  file: "404.html",
  sitemap: false,
  render(config: SiteConfig, ctx: PageContext) {
    const strings = stringsFor(ctx.locale);
    const notFound = strings.notFound;
    return {
      title: notFound.title,
      description: notFound.description,
      body: `<section class="not-found">
    <div class="container">
      <p class="code">404</p>
      <h1>${notFound.heading}</h1>
      <p class="lead">
        ${notFound.lead}
      </p>
      <div class="cta-row">
        <a class="button" href="${localeUrl(config, ctx, "")}">${notFound.homeButton}</a>
        <a
          class="button secondary"
          href="https://github.com/AskovBot"
          target="_blank"
          rel="noreferrer">${notFound.githubButton}</a
        >
      </div>
    </div>
  </section>`,
    };
  },
};
