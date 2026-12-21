import { PageHero } from "@/components/PageHero";
import { Timeline } from "@/components/Timeline";
import type { Dict } from "@/i18n/dict/de";
import type { Locale } from "@/i18n/config";

export default function View({ d }: { lang: Locale; d: Dict }) {
  return (
    <>
      <PageHero title={d.about.title} lead={d.about.lead} />
      <section className="container-x py-12">
        <Timeline items={d.about.timeline} />
      </section>
    </>
  );
}
