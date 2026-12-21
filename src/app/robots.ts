import type { MetadataRoute } from "next";
import { SITE } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
  // Testphase: Suchmaschinen aussperren. Vor dem Domain-Wechsel auf allow umstellen.
  return { rules: { userAgent: "*", disallow: "/" }, sitemap: `${SITE}/sitemap.xml` };
}
