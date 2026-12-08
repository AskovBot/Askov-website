import { dictionaries, type Locale } from "../i18n/index.js";

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqItemsFor(locale: Locale): FaqItem[] {
  return dictionaries[locale].faqItems;
}
