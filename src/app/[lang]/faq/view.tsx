import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export default function View({ d }: { lang: Locale; d: Dict }) {
  return (
    <>
      <PageHero title={d.faq.title} />
      <section className="container-x max-w-3xl py-6">
        {d.faq.items.map((it, i) => (
          <Reveal key={it.q} delay={i * 0.05}>
            <details className="group mb-3 rounded-3xl border border-line bg-white p-6 open:shadow-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-semibold">
                {it.q}
                <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-citizen-soft text-citizen transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-lg text-soft">{it.a}</p>
            </details>
          </Reveal>
        ))}
      </section>
    </>
  );
}
