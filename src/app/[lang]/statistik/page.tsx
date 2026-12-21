import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDict } from "@/i18n/get-dict";
import View from "./view";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDict(lang)).statistik.title };
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <View lang={lang} d={await getDict(lang)} />;
}
