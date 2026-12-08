import { baseUrl, type SiteConfig } from "../site.js";
import type { Capability } from "../data/capabilities.js";
import type { DocSection } from "../data/docs.js";
import type { FaqItem } from "../data/faq.js";
import type { Step } from "../components/steps.js";
import { en } from "./en.js";
import { ptBr } from "./pt-br.js";
import { es } from "./es.js";

export type Locale = "en" | "pt-br" | "es";

export const LOCALES: Locale[] = ["en", "pt-br", "es"];

/** Default locale of the site. The root tree (/, /features/, ...) is pt-br. */
export const DEFAULT_LOCALE: Locale = "pt-br";

export interface ChangelogEntry {
  version: string;
  date: string;
  datetime: string;
  items: string[];
}

export interface LocaleStrings {
  /** Value for the <html lang> attribute. */
  lang: string;
  /** Value for hreflang link tags. */
  hreflang: string;
  switcherLabel: string;
  nav: {
    home: string;
    capabilities: string;
    docs: string;
    faq: string;
    changelog: string;
    add: string;
    github: string;
    main: string;
    brand: string;
  };
  footer: {
    tagline: string;
    product: string;
    resources: string;
    askovOnGithub: string;
    websiteSource: string;
    copyright: string;
  };
  hero: {
    title: string;
    lead: string;
    addButton: string;
    githubButton: string;
    avatarAlt: string;
  };
  home: {
    title: string;
    description: string;
    whatTitle: string;
    whatIntro: string;
    getStartedTitle: string;
    getStartedIntro: string;
    steps: Step[];
    seeGuide: string;
    ctaTitle: string;
    ctaText: string;
  };
  features: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    builtTitle: string;
    builtIntro: string;
    visitGithub: string;
    ctaTitle: string;
    ctaText: string;
  };
  add: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    steps: Step[];
    visitGithub: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  docs: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    ctaTitle: string;
    ctaText: string;
  };
  faq: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  changelog: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    entries: ChangelogEntry[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  notFound: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    homeButton: string;
    githubButton: string;
  };
  capabilities: Capability[];
  docsSections: DocSection[];
  faqItems: FaqItem[];
}

export const dictionaries: Record<Locale, LocaleStrings> = {
  en,
  "pt-br": ptBr,
  es,
};

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  "pt-br": "PT-BR",
  es: "ES",
};

export function stringsFor(locale: Locale): LocaleStrings {
  return dictionaries[locale];
}

/**
 * Render context of a page: which locale it is in, and whether it lives
 * under /language/<locale>/ (true) or in the root tree (false). The root
 * tree is the default locale (pt-br).
 */
export interface PageContext {
  locale: Locale;
  localized: boolean;
}

export const ROOT_CONTEXT: PageContext = { locale: DEFAULT_LOCALE, localized: false };

export function localizedContext(locale: Locale): PageContext {
  return { locale, localized: true };
}

/** Route prefix of a context, relative to base ("" for the root tree). */
export function localePrefix(ctx: PageContext): string {
  return ctx.localized ? `language/${ctx.locale}/` : "";
}

/** Route of a bare route (for example "docs/") inside a context. */
export function localeRoute(ctx: PageContext, route: string): string {
  return `${localePrefix(ctx)}${route}`;
}

/** URL path of a bare route inside a context, relative to base. */
export function localeUrl(config: SiteConfig, ctx: PageContext, route: string): string {
  return baseUrl(config, localeRoute(ctx, route));
}
