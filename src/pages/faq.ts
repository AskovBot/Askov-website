import type { Page } from "../pages.js";
import type { SiteConfig } from "../site.js";
import { faqList } from "../components/faq.js";
import { callToAction } from "../components/callToAction.js";
import { faqItems } from "../data/faq.js";

export const page: Page = {
  route: "faq/",
  file: "faq/index.html",
  title: "FAQ",
  description:
    "Frequently asked questions about Askov: what it is, what it can do, and how to add it to your repository.",
  active: "faq",
  sitemap: true,
  render(config: SiteConfig): string {
    return `<section class="page-header">
    <div class="container">
      <h1>Frequently asked questions</h1>
      <p>
        Short answers to the questions people ask most about Askov.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${faqList(faqItems)}
    </div>
  </section>

  ${callToAction(config, {
    title: "Still have questions?",
    text: "Visit Askov on GitHub to learn more about the project.",
    buttonLabel: "Visit Askov on GitHub",
    buttonHref: "https://github.com/AskovBot",
  })}`;
  },
};
