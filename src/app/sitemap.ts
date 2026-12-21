import type { MetadataRoute } from "next";
import { locales, pages, SITE } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = ["", ...pages.map((p) => `/${p}`)];
  return locales.flatMap((l) =>
    slugs.map((s) => ({
      url: `${SITE}/${l}${s}`,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${SITE}/${x}${s}`])) },
    })),
  );
}
