import type { PageDef } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { localeUrl, stringsFor, type PageContext } from "../i18n/index.js";
import { steps } from "../components/steps.js";
import { callToAction } from "../components/callToAction.js";

export const page: PageDef = {
  route: "add/",
  file: "add/index.html",
  active: "add",
  sitemap: true,
  render(config: SiteConfig, ctx: PageContext) {
    const strings = stringsFor(ctx.locale);
    const add = strings.add;
    return {
      title: add.title,
      description: add.description,
      body: `<section class="page-header">
    <div class="container">
      <h1>${add.heading}</h1>
      <p>
        ${add.intro}
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${steps(add.steps)}
      <div class="cta-row" style="margin-top: 40px;">
        <a
          class="button"
          href="https://github.com/apps/askovbot/installations/new"
          target="_blank"
          rel="noreferrer">${add.visitGithub}</a
        >
      </div>
    </div>
  </section>

  ${callToAction(config, ctx, strings, {
    title: add.ctaTitle,
    text: add.ctaText,
    buttonLabel: add.ctaButton,
    buttonHref: localeUrl(config, ctx, "docs/"),
  })}`,
    };
  },
};
