import { LiveEmbed } from "@/components/LiveEmbed";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { voteUrl, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export default function View({ lang, d }: { lang: Locale; d: Dict }) {
  const s = d.statistik;
  const open = d.home.openLive;
  return (
    <>
      <PageHero title={s.title} lead={s.lead} />
      <section className="container-x space-y-12 py-8">
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold">{s.table1}</h2>
          <LiveEmbed src={`https://www.our-new-europe.org/limesurvey/auswertungA.php?lang=${lang}`} title={s.table1} fallback={s.fallback} openLabel={open} height={520} />
        </Reveal>
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold">{s.table2}</h2>
          <LiveEmbed src={`https://www.our-new-europe.de/limesurvey/auswertungB.php?lang=${lang}`} title={s.table2} fallback={s.fallback} openLabel={open} height={520} />
        </Reveal>
        <Reveal>
          <h2 className="mb-4 text-2xl font-semibold">{s.petitionMap}</h2>
          <LiveEmbed src={`https://www.our-new-europe.de/limesurvey/xls/petition_map.php?lang=${lang}`} title={s.petitionMap} fallback={s.fallback} openLabel={open} height={460} />
        </Reveal>
        <a href={voteUrl(lang)} className="btn btn-primary">
          {s.cta} →
        </a>
      </section>
    </>
  );
}
