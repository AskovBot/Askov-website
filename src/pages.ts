import type { NavPage, SiteConfig } from "./site.js";
import { page as home } from "./pages/home.js";
import { page as features } from "./pages/features.js";
import { page as add } from "./pages/add.js";
import { page as docs } from "./pages/docs.js";
import { page as faq } from "./pages/faq.js";
import { page as changelog } from "./pages/changelog.js";
import { page as notFound } from "./pages/notFound.js";

export interface Page {
  /** URL path relative to base, without a leading slash ("" for home). */
  route: string;
  /** Output path relative to dist. */
  file: string;
  title: string;
  description: string;
  active?: NavPage;
  /** Include in sitemap.xml. */
  sitemap: boolean;
  /** Body HTML rendered inside <main>. */
  render: (config: SiteConfig) => string;
}

export const pages: Page[] = [home, features, add, docs, faq, changelog, notFound];
