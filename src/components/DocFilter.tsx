"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Dict } from "@/i18n/dict/de";

export function DocFilter({ d }: { d: Dict }) {
  const [cat, setCat] = useState("all");
  const cats = ["all", "manifest", "verfassung", "petition"] as const;
  const items = d.dokumente.items.filter((i) => cat === "all" || i.cat === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              cat === c ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
            }`}
          >
            {d.dokumente.filter[c]}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {items.map((it) => (
            <motion.li
              layout
              key={it.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-3xl border border-line bg-white p-7"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-citizen">
                {d.dokumente.filter[it.cat as "manifest" | "petition" | "verfassung"]} · {it.date}
              </p>
              <h3 className="mt-3 text-2xl font-semibold">{it.title}</h3>
              <p className="mt-2 flex-1 text-soft">{it.text}</p>
              {it.href ? (
                <a href={it.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6 self-start !py-2.5">
                  {d.dokumente.download} ↗
                </a>
              ) : (
                <p className="mt-6 text-sm text-soft">{d.ui.soon}</p>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
