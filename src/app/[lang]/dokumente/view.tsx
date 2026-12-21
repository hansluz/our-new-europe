import { DocFilter } from "@/components/DocFilter";
import { PageHero } from "@/components/PageHero";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export default function View({ d }: { lang: Locale; d: Dict }) {
  return (
    <>
      <PageHero title={d.dokumente.title} lead={d.dokumente.lead} />
      <section className="container-x py-8">
        <DocFilter d={d} />
      </section>
    </>
  );
}
