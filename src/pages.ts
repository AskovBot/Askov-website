import type { NavPage, SiteConfig } from "./site.js";
import type { PageContext } from "./i18n/index.js";
import { page as home } from "./pages/home.js";
import { page as features } from "./pages/features.js";
import { page as add } from "./pages/add.js";
import { page as docs } from "./pages/docs.js";
import { page as faq } from "./pages/faq.js";
import { page as changelog } from "./pages/changelog.js";
import { page as notFound } from "./pages/notFound.js";

export interface PageContent {
  title: string;
  description: string;
  /** Body HTML rendered inside <main>. */
  body: string;
}

export interface PageDef {
  /** URL path relative to base, without a leading slash ("" for home). */
  route: string;
  /** Output path relative to dist. */
  file: string;
  active?: NavPage;
  /** Include in sitemap.xml. */
  sitemap: boolean;
  /** Rendered content for a given page context (locale + tree). */
  render: (config: SiteConfig, ctx: PageContext) => PageContent;
}

export const pageDefs: PageDef[] = [home, features, add, docs, faq, changelog, notFound];
