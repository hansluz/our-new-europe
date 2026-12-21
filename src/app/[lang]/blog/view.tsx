import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export default function View({ d }: { lang: Locale; d: Dict }) {
  return (
    <>
      <PageHero title={d.blog.title} lead={d.blog.lead} />
      <section className="container-x grid gap-6 py-8 md:grid-cols-2">
        {d.blog.items.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-citizen">
                {d.blog.category} · {p.date}
              </p>
              <h2 className="mt-3 text-3xl font-semibold">{p.title}</h2>
              <p className="mt-3 flex-1 text-lg text-soft">{p.excerpt}</p>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6 self-start !py-2.5">
                {d.blog.original} ↗
              </a>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
