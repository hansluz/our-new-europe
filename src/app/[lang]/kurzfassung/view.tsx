import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { voteUrl, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export default function View({ lang, d }: { lang: Locale; d: Dict }) {
  const k = d.kurz;
  const cols = [
    { s: k.buerger, color: "var(--citizen)", soft: "var(--citizen-soft)" },
    { s: k.bruessel, color: "var(--brussels)", soft: "var(--brussels-soft)" },
  ];
  return (
    <>
      <PageHero title={k.title} lead={k.lead} />
      <section className="container-x py-8">
        <div className="grid gap-6 md:grid-cols-2">
          {cols.map(({ s, color, soft }, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <article className="flex h-full flex-col rounded-[2rem] p-8 sm:p-10" style={{ background: soft }}>
                <h2 className="text-4xl font-semibold" style={{ color }}>
                  {s.name}
                </h2>
                <p className="mt-3 text-lg">{s.claim}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-lg">
                      <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                      {p}
                    </li>
                  ))}
                </ul>
                <a href={voteUrl(lang)} className="btn mt-8 self-start text-white" style={{ background: color }}>
                  {k.vote} →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center font-serif text-xl">{k.founder}</p>
      </section>
    </>
  );
}
