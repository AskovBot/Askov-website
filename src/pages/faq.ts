import type { PageDef } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { stringsFor, type PageContext } from "../i18n/index.js";
import { faqList } from "../components/faq.js";
import { callToAction } from "../components/callToAction.js";
import { faqItemsFor } from "../data/faq.js";

export const page: PageDef = {
  route: "faq/",
  file: "faq/index.html",
  active: "faq",
  sitemap: true,
  render(config: SiteConfig, ctx: PageContext) {
    const strings = stringsFor(ctx.locale);
    const faq = strings.faq;
    return {
      title: faq.title,
      description: faq.description,
      body: `<section class="page-header">
    <div class="container">
      <h1>${faq.heading}</h1>
      <p>
        ${faq.intro}
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${faqList(faqItemsFor(ctx.locale))}
    </div>
  </section>

  ${callToAction(config, ctx, strings, {
    title: faq.ctaTitle,
    text: faq.ctaText,
    buttonLabel: faq.ctaButton,
    buttonHref: "https://github.com/AskovBot",
  })}`,
    };
  },
};
