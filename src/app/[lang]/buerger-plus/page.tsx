import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Countries } from "@/components/Countries";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { hasLocale, voteUrl } from "@/i18n/config";
import { getDict } from "@/i18n/get-dict";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDict(lang)).buerger.title };
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDict(lang);
  const b = d.buerger;
  return (
    <>
      <PageHero title={b.title} lead={b.lead} />
      <section className="container-x py-10">
        <Reveal>
          <h2 className="text-3xl font-semibold sm:text-4xl">{b.h2}</h2>
          <p className="mt-4 max-w-3xl text-xl text-soft">{b.text}</p>
          <a href={voteUrl(lang)} className="btn btn-primary mt-8">
            {d.ui.vote} →
          </a>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {b.slogans.map((s, i) => (
            <Reveal key={s} delay={i * 0.08}>
              <p className="h-full rounded-3xl bg-citizen-soft p-6 font-serif text-2xl font-semibold text-citizen">{s}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-x py-12">
        <Reveal>
          <h2 className="mb-8 text-3xl font-semibold sm:text-4xl">{b.countriesTitle}</h2>
        </Reveal>
        <Countries lang={lang} d={d} />
      </section>
    </>
  );
}
