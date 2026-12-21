import Link from "next/link";
import { notFound } from "next/navigation";
import { Counter } from "@/components/Counter";
import { Dots } from "@/components/Dots";
import { LiveEmbed } from "@/components/LiveEmbed";
import { Reveal } from "@/components/Reveal";
import { ScenarioToggle } from "@/components/ScenarioToggle";
import { hasLocale, voteUrl } from "@/i18n/config";
import { getDict } from "@/i18n/get-dict";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = await getDict(lang);
  const h = d.home;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-10 pb-16 pt-12 lg:grid-cols-[1.15fr_1fr] lg:pt-20">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-citizen-soft px-4 py-1.5 text-sm font-semibold text-citizen">
                <span className="h-2 w-2 animate-pulse rounded-full bg-citizen" aria-hidden />
                {h.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-5xl font-semibold leading-[1.02] sm:text-7xl">{h.title}</h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-xl text-soft">{h.lead}</p>
              <p className="mt-3 max-w-xl text-lg font-medium">{h.sub}</p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={voteUrl(lang)} className="btn btn-primary text-lg">
                  {h.cta} →
                </a>
                <Link href={`/${lang}/kurzfassung`} className="btn btn-ghost text-lg">
                  {h.ctaSecondary}
                </Link>
              </div>
            </Reveal>
          </div>
          <Dots label={h.facts[0].value + " " + h.facts[0].label} />
        </div>

        <div className="container-x pb-4">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
            {h.facts.map((f) => (
              <div key={f.label} className="bg-white px-6 py-7">
                <dt className="order-2 text-sm text-soft">{f.label}</dt>
                <dd className="font-serif text-5xl font-semibold text-ink">
                  <Counter value={f.value} plain={"plain" in f && f.plain} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Zwei Szenarien */}
      <section className="container-x py-20">
        <Reveal>
          <h2 className="text-center text-4xl font-semibold sm:text-5xl">{h.chooseTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-soft">{h.chooseLead}</p>
        </Reveal>
        <div className="mt-10">
          <ScenarioToggle lang={lang} d={d} />
        </div>
      </section>

      {/* So funktioniert es */}
      <section className="bg-ink py-20 text-paper">
        <div className="container-x">
          <Reveal>
            <h2 className="text-4xl font-semibold sm:text-5xl">{h.stepsTitle}</h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {h.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <li className="h-full rounded-3xl border border-paper/15 p-7 transition hover:-translate-y-1 hover:border-citizen">
                  <span className="font-serif text-6xl text-citizen">{i + 1}</span>
                  <h3 className="mt-4 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-paper/70">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={voteUrl(lang)} className="btn btn-primary">
              {d.ui.vote} →
            </a>
            <a href={voteUrl(lang)} className="btn border-[1.5px] border-paper/40 hover:bg-paper hover:text-ink">
              {d.ui.petition}
            </a>
          </div>
        </div>
      </section>

      {/* Live */}
      <section className="container-x py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-3xl font-semibold sm:text-4xl">{h.liveTitle}</h2>
            <p className="mb-5 mt-2 text-soft">{h.liveLead}</p>
            <LiveEmbed
              src={`https://our-new-europe.org/limesurvey/auswertung_start.php?lang=${lang}`}
              title={h.liveTitle}
              fallback={d.statistik.fallback}
              openLabel={h.openLive}
            />
            <Link href={`/${lang}/statistik`} className="link-u mt-4 inline-block font-semibold">
              {h.liveMore} →
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-semibold sm:text-4xl">{h.petitionTitle}</h2>
            <p className="mb-5 mt-2 text-soft">{h.liveLead}</p>
            <LiveEmbed
              src={`https://www.our-new-europe.de/limesurvey/xls/petition_map.php?lang=${lang}`}
              title={h.petitionTitle}
              fallback={d.statistik.fallback}
              openLabel={h.openLive}
            />
          </Reveal>
        </div>
      </section>

      {/* Verfassung */}
      <section className="bg-paper2 py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-4xl font-semibold sm:text-5xl">{h.constitutionTitle}</h2>
            <p className="mt-5 text-xl text-soft">{h.constitutionLead}</p>
            <Link href={`/${lang}/dokumente`} className="btn btn-ghost mt-8">
              {h.docsTitle} →
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="relative rounded-[2rem] bg-white p-8 sm:p-10">
              <span aria-hidden className="absolute -top-6 left-8 font-serif text-8xl leading-none text-citizen">“</span>
              <blockquote className="font-serif text-2xl leading-snug">{h.quote}</blockquote>
              <figcaption className="mt-5 font-semibold text-soft">— {h.quoteBy}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Zwei Bedingungen */}
      <section className="container-x py-20">
        <Reveal>
          <h2 className="text-4xl font-semibold sm:text-5xl">{h.conditionsTitle}</h2>
          <p className="mt-3 text-lg text-soft">{h.conditionsLead}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {h.conditions.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
                <h3 className="text-2xl font-semibold text-citizen">{c.title}</h3>
                <p className="mt-3 text-lg text-soft">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 rounded-3xl bg-ink p-8 text-paper sm:p-12">
            <h3 className="text-3xl font-semibold sm:text-4xl">{h.howLong}</h3>
            <p className="mt-3 max-w-2xl text-xl text-paper/75">{h.howLongText}</p>
            <a href={voteUrl(lang)} className="btn btn-primary mt-7">
              {h.cta} →
            </a>
          </div>
        </Reveal>
      </section>

      {/* News */}
      <section className="container-x pb-6">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl">{h.newsTitle}</h2>
              <p className="mt-2 text-soft">{h.newsLead}</p>
            </div>
            <Link href={`/${lang}/blog`} className="link-u whitespace-nowrap font-semibold">
              {h.all} →
            </Link>
          </div>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {d.blog.items.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full rounded-3xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-citizen">
                  {d.blog.category} · {p.date}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-soft">{p.excerpt}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
