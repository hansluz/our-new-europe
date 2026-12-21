import type { Dict } from "@/i18n/dict/de";
import type { Locale } from "@/i18n/config";
import { Reveal } from "./Reveal";

export function Countries({ lang, d }: { lang: Locale; d: Dict }) {
  const names = new Intl.DisplayNames([lang], { type: "region" });
  const name = (c: string) => {
    if (c === "XK" && lang === "de") return "Kosovo";
    try {
      return names.of(c) ?? c;
    } catch {
      return c;
    }
  };
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {d.buerger.groups.map((g, i) => (
        <Reveal key={g.label} delay={(i % 2) * 0.08}>
          <section className="h-full rounded-3xl border border-line bg-white p-6">
            <h3 className="flex items-baseline justify-between gap-3 text-xl font-semibold">
              {g.label}
              <span className="rounded-full bg-citizen-soft px-2.5 py-0.5 font-sans text-sm text-citizen">{g.codes.length}</span>
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.codes.map((c) => (
                <li key={c} className="rounded-full bg-paper px-3 py-1 text-sm transition hover:bg-ink hover:text-paper">
                  {name(c)}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
