import type { Locale } from "./config";
import type { Dict } from "./dict/de";

const loaders: Record<Locale, () => Promise<Dict>> = {
  de: () => import("./dict/de").then((m) => m.de),
  fr: () => import("./dict/fr").then((m) => m.fr),
  it: () => import("./dict/it").then((m) => m.it),
  en: () => import("./dict/en").then((m) => m.en),
  ru: () => import("./dict/ru").then((m) => m.ru),
};

export const getDict = (l: Locale) => loaders[l]();
