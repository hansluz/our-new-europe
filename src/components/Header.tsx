"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dict/de";

export function Header({ lang, d }: { lang: Locale; d: Dict }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const items = [
    ["bruessel-plus", d.nav.bruessel],
    ["buerger-plus", d.nav.buerger],
    ["about", d.nav.about],
    ["faq", d.nav.faq],
    ["blog", d.nav.blog],
    ["contact", d.nav.contact],
  ] as const;

  const href = (slug: string) => `/${lang}/${slug}`;
  const cur = (slug: string) => (pathname === href(slug) ? "page" : undefined);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "bg-paper/90 shadow-[0_1px_0_var(--line)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href={`/${lang}`} aria-label={d.nav.home}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex" aria-label="Main">
          {items.map(([slug, label]) => (
            <Link key={slug} href={href(slug)} aria-current={cur(slug)} className="link-u py-1">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} label={d.ui.language} />
          <a
            href={`https://our-new-europe.de/limesurvey/index.php/survey/index/sid/712368/newtest/Y/lang/${lang}`}
            className="btn btn-primary hidden !py-2 text-sm sm:inline-flex"
          >
            {d.ui.vote}
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.ui.close : d.ui.menu}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <motion.path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                animate={{ d: open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16" }}
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            aria-label="Mobile"
          >
            <ul className="container-x flex flex-col py-3">
              {[...items, ["statistik", d.nav.statistik], ["begriffe", d.nav.begriffe], ["dokumente", d.nav.dokumente], ["kurzfassung", d.nav.kurz]].map(
                ([slug, label], i) => (
                  <motion.li
                    key={slug}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <Link href={href(slug)} className="block border-b border-line/60 py-3 text-lg font-medium">
                      {label}
                    </Link>
                  </motion.li>
                ),
              )}
              <li className="py-4">
                <a
                  href={`https://our-new-europe.de/limesurvey/index.php/survey/index/sid/712368/newtest/Y/lang/${lang}`}
                  className="btn btn-primary w-full justify-center"
                >
                  {d.ui.vote}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
