import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { hasLocale, voteUrl } from "@/i18n/config";
import { getDict } from "@/i18n/get-dict";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDict(lang)).bruessel.title };
}

export default async function Page({ params }: P) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDict(lang);
  const b = d.bruessel;
  return (
    <>
      <PageHero title={b.title} lead={b.lead} accent="var(--brussels)" />
      <section className="container-x py-10">
        <ul className="grid gap-4 md:grid-cols-2">
          {b.points.map((p, i) => (
            <Reveal key={p} delay={i * 0.07}>
              <li className="h-full rounded-3xl bg-brussels-soft p-7 text-xl font-medium text-brussels">{p}</li>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <div className="mt-10 rounded-3xl border-2 border-dashed border-line p-8">
            <h2 className="text-2xl font-semibold">{b.placeholderTitle}</h2>
            <p className="mt-2 max-w-2xl text-soft">{b.placeholder}</p>
          </div>
          <a href={voteUrl(lang)} className="btn btn-primary mt-8">
            {d.ui.vote} →
          </a>
        </Reveal>
      </section>
    </>
  );
}
