import type { NextConfig } from "next";

// Alte WordPress-URLs -> neue Seiten (Deutsch). Sprache lässt sich dort umschalten.
const old: Record<string, string> = {
  "/bruessel_plus": "/de/bruessel-plus",
  "/europa_plus": "/de/bruessel-plus",
  "/schweiz-plus": "/de/buerger-plus",
  "/about": "/de/about",
  "/contact-1-2": "/de/contact",
  "/faq-europe": "/de/faq",
  "/statistik": "/de/statistik",
  "/begriffe": "/de/begriffe",
  "/dokumente": "/de/dokumente",
  "/ova_doc": "/de/dokumente",
  "/ova_doc/:slug*": "/de/dokumente",
  "/cat_doc/:slug*": "/de/dokumente",
  "/das-wichtigste-in-kuerze": "/de/kurzfassung",
  "/blog": "/de/blog",
  "/category/gastbeitrag": "/de/blog",
  "/demokratie-und-buergerbeteiligung-in-europa": "/de/blog",
  "/dalvan-museum-street-art-view-2": "/de/blog",
};

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return Object.entries(old).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
