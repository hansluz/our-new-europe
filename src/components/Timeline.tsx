"use client";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

type Item = { year: string; title: string; text: string };

export function Timeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <ol ref={ref} className="relative ml-3 border-l-2 border-line pl-8 sm:ml-6 sm:pl-12">
      <motion.span
        aria-hidden
        className="absolute -left-[2px] top-0 w-[2px] origin-top bg-citizen"
        style={{ scaleY: h, height: "100%" }}
      />
      {items.map((it) => (
        <motion.li
          key={it.year + it.title}
          className="relative pb-12 last:pb-0"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span aria-hidden className="absolute -left-[2.55rem] top-1.5 h-4 w-4 rounded-full border-4 border-paper bg-citizen sm:-left-[3.55rem]" />
          <p className="font-semibold tabular-nums text-citizen">{it.year}</p>
          <h3 className="mt-1 text-2xl font-semibold">{it.title}</h3>
          <p className="mt-2 max-w-2xl text-lg text-soft">{it.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
