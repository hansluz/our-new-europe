import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { voteUrl, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export default function View({ lang, d }: { lang: Locale; d: Dict }) {
  return (
    <>
      <PageHero title={d.begriffe.title} lead={d.begriffe.lead} />
      <section className="container-x max-w-4xl space-y-6 py-8">
        {d.begriffe.sections.map((s) => (
          <Reveal key={s.key}>
            <article className="grid gap-4 rounded-3xl border border-line bg-white p-7 sm:grid-cols-[4rem_1fr] sm:p-9">
              <span className="font-serif text-5xl font-semibold text-citizen" aria-hidden>
                {s.key}
              </span>
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl">{s.title}</h2>
                <p className="mt-3 text-lg text-soft">{s.text}</p>
                {s.points.length > 0 && (
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-lg marker:font-semibold marker:text-citizen">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                )}
              </div>
            </article>
          </Reveal>
        ))}
        <a href={voteUrl(lang)} className="btn btn-primary">
          {d.ui.vote} →
        </a>
      </section>
    </>
  );
}
