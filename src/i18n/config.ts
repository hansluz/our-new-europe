export const locales = ["de", "fr", "it", "en", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

export const localeNames: Record<Locale, string> = {
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  en: "English",
  ru: "Русский",
};

export const hasLocale = (l: string): l is Locale =>
  (locales as readonly string[]).includes(l);

/** Seiten-Slugs sind in allen Sprachen gleich. */
export const pages = [
  "bruessel-plus",
  "buerger-plus",
  "about",
  "contact",
  "faq",
  "statistik",
  "begriffe",
  "dokumente",
  "kurzfassung",
  "blog",
] as const;

export const VOTE_SURVEY = "https://our-new-europe.de/limesurvey/index.php/survey/index/sid/712368/newtest/Y/lang";
export const voteUrl = (l: Locale) => `${VOTE_SURVEY}/${l}`;
export const MAIL = "vote@our-new-europe.org";
export const SITE = "https://our-new-europe.org";
