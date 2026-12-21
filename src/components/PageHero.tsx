import { Reveal } from "./Reveal";

export function PageHero({
  title,
  lead,
  accent = "var(--citizen)",
}: {
  title: string;
  lead?: string;
  accent?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: accent }}
      />
      <div className="container-x relative pb-10 pt-14 sm:pt-20">
        <Reveal>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] sm:text-6xl">{title}</h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-xl text-soft">{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
