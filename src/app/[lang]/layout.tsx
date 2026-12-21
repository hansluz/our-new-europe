import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Reveal";
import { hasLocale, locales, pages, SITE } from "@/i18n/config";
import { getDict } from "@/i18n/get-dict";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = await getDict(lang);
  return {
    metadataBase: new URL(SITE),
    title: { default: d.meta.title, template: `%s – ${d.meta.siteName}` },
    description: d.meta.description,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    openGraph: { title: d.meta.title, description: d.meta.description, siteName: d.meta.siteName, locale: lang },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDict(lang);
  void pages;
  return (
    <html lang={lang}>
      <body className="min-h-screen">
        <a href="#content" className="skip">
          {d.ui.skip}
        </a>
        <Motion>
          <Header lang={lang} d={d} />
          <main id="content">{children}</main>
          <Footer lang={lang} d={d} />
        </Motion>
      </body>
    </html>
  );
}
