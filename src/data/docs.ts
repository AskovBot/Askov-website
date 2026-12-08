import { dictionaries, type Locale } from "../i18n/index.js";

export interface DocSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export function docsSectionsFor(locale: Locale): DocSection[] {
  return dictionaries[locale].docsSections;
}
