import Link from "next/link";
import { Logo } from "./Logo";
import { MAIL, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export function Footer({ lang, d }: { lang: Locale; d: Dict }) {
  const links = [
    ["bruessel-plus", d.nav.bruessel],
    ["buerger-plus", d.nav.buerger],
    ["kurzfassung", d.nav.kurz],
    ["statistik", d.nav.statistik],
    ["begriffe", d.nav.begriffe],
    ["dokumente", d.nav.dokumente],
    ["faq", d.nav.faq],
  ] as const;
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="[&_*]:!text-paper">
            <Logo />
          </div>
          <p className="mt-4 max-w-xs text-paper/70">{d.footer.tagline}</p>
          {lang !== "de" && <p className="mt-4 max-w-xs text-xs text-paper/50">{d.ui.translationNote}</p>}
        </div>
        <nav aria-label={d.footer.explore}>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-paper/60">{d.footer.explore}</h2>
          <ul className="mt-4 space-y-2">
            {links.map(([slug, label]) => (
              <li key={slug}>
                <Link href={`/${lang}/${slug}`} className="link-u">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-paper/60">{d.footer.contact}</h2>
          <p className="mt-4">H.L. Schmid</p>
          <p className="text-paper/70">Herrenschwanden, CH</p>
          <a href={`mailto:${MAIL}`} className="link-u mt-2 inline-block">
            {MAIL}
          </a>
        </div>
      </div>
      <div className="border-t border-paper/15 py-5 text-center text-sm text-paper/60">
        © {new Date().getFullYear()} Our New Europe · {d.ui.rights}
      </div>
    </footer>
  );
}
