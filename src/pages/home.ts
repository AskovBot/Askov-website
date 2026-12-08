import type { PageDef } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { localeUrl, stringsFor, type PageContext } from "../i18n/index.js";
import { hero } from "../components/hero.js";
import { featureGrid } from "../components/featureGrid.js";
import { steps } from "../components/steps.js";
import { callToAction } from "../components/callToAction.js";
import { capabilitiesFor } from "../data/capabilities.js";

export const page: PageDef = {
  route: "",
  file: "index.html",
  active: "home",
  sitemap: true,
  render(config: SiteConfig, ctx: PageContext) {
    const strings = stringsFor(ctx.locale);
    const locale = ctx.locale;
    const home = strings.home;
    return {
      title: home.title,
      description: home.description,
      body: `${hero(config, ctx, strings)}

  <section class="section muted">
    <div class="container">
      <h2>${home.whatTitle}</h2>
      <p class="section-intro">
        ${home.whatIntro}
      </p>
      ${featureGrid(capabilitiesFor(locale).slice(0, 3))}
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2>${home.getStartedTitle}</h2>
      <p class="section-intro">
        ${home.getStartedIntro}
      </p>
      ${steps(home.steps)}
      <div class="cta-row" style="margin-top: 40px;">
        <a class="button" href="${localeUrl(config, ctx, "add/")}">${home.seeGuide}</a>
      </div>
    </div>
  </section>

  ${callToAction(config, ctx, strings, {
    title: home.ctaTitle,
    text: home.ctaText,
  })}`,
    };
  },
};
