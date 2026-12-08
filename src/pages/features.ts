import type { PageDef } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { stringsFor, type PageContext } from "../i18n/index.js";
import { featureGrid } from "../components/featureGrid.js";
import { callToAction } from "../components/callToAction.js";
import { capabilitiesFor } from "../data/capabilities.js";

export const page: PageDef = {
  route: "features/",
  file: "features/index.html",
  active: "features",
  sitemap: true,
  render(config: SiteConfig, ctx: PageContext) {
    const strings = stringsFor(ctx.locale);
    const features = strings.features;
    return {
      title: features.title,
      description: features.description,
      body: `<section class="page-header">
    <div class="container">
      <h1>${features.heading}</h1>
      <p>
        ${features.intro}
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${featureGrid(capabilitiesFor(ctx.locale))}
    </div>
  </section>

  <section class="section muted">
    <div class="container">
      <h2>${features.builtTitle}</h2>
      <p class="section-intro">
        ${features.builtIntro}
      </p>
      <div class="cta-row">
        <a
          class="button"
          href="https://github.com/AskovBot"
          target="_blank"
          rel="noreferrer">${features.visitGithub}</a
        >
      </div>
    </div>
  </section>

  ${callToAction(config, ctx, strings, {
    title: features.ctaTitle,
    text: features.ctaText,
  })}`,
    };
  },
};
