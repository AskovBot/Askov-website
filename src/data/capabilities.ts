import { dictionaries, type Locale } from "../i18n/index.js";

export interface Capability {
  title: string;
  description: string;
}

export function capabilitiesFor(locale: Locale): Capability[] {
  return dictionaries[locale].capabilities;
}
