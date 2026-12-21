import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { MAIL, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export default function View({ d }: { lang: Locale; d: Dict }) {
  const c = d.contact;
  return (
    <>
      <PageHero title={c.title} lead={c.lead} />
      <section className="container-x py-10">
        <Reveal>
          <div className="max-w-xl rounded-[2rem] border border-line bg-white p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-citizen">{c.role}</p>
            <h2 className="mt-1 text-3xl font-semibold">{c.name}</h2>
            <p className="mt-1 text-soft">{c.place}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${MAIL}`} className="btn btn-primary">
                {c.mail} →
              </a>
              <a
                href="https://www.openstreetmap.org/search?query=Herrenschwanden%2C%20Schweiz"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {c.map} ↗
              </a>
            </div>
            <p className="mt-6 text-soft">{MAIL}</p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
