"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Dict } from "@/i18n/dict/de";
import type { Locale } from "@/i18n/config";

type Key = "buerger" | "bruessel";

export function ScenarioToggle({ lang, d }: { lang: Locale; d: Dict }) {
  const [key, setKey] = useState<Key>("buerger");
  const s = d.home.scenarios[key];
  const color = key === "buerger" ? "var(--citizen)" : "var(--brussels)";
  const soft = key === "buerger" ? "var(--citizen-soft)" : "var(--brussels-soft)";
  const slug = key === "buerger" ? "buerger-plus" : "bruessel-plus";

  return (
    <div>
      <div role="tablist" aria-label={d.home.chooseTitle} className="relative mx-auto grid max-w-xl grid-cols-2 rounded-full border border-ink/15 bg-white/60 p-1.5">
        <motion.span
          className="absolute inset-y-1.5 w-[calc(50%-0.375rem)] rounded-full"
          style={{ background: color }}
          animate={{ x: key === "buerger" ? 0 : "100%" }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
        {(["buerger", "bruessel"] as Key[]).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={key === k}
            onClick={() => setKey(k)}
            className={`relative z-10 rounded-full px-4 py-3 text-base font-semibold transition-colors sm:text-lg ${
              key === k ? "text-white" : "text-ink"
            }`}
          >
            {d.home.scenarios[k].name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          role="tabpanel"
          className="mx-auto mt-8 max-w-3xl rounded-[2rem] p-7 sm:p-10"
          style={{ background: soft }}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.28 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color }}>
            {s.tag}
          </p>
          <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">{s.summary}</h3>
          <ul className="mt-6 space-y-3">
            {s.points.map((p, i) => (
              <motion.li
                key={p}
                className="flex gap-3 text-lg"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.07 }}
              >
                <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                {p}
              </motion.li>
            ))}
          </ul>
          <Link href={`/${lang}/${slug}`} className="btn btn-ghost mt-8">
            {s.cta} →
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
