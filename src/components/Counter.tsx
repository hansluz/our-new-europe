"use client";
import { animate, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function Counter({ value, plain }: { value: number; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [text, setText] = useState(String(value));

  useEffect(() => {
    if (!inView || reduce) return;
    const unsub = mv.on("change", (v) => setText(String(Math.round(v))));
    const c = animate(mv, value, { duration: 1.6, ease: "easeOut" });
    return () => {
      c.stop();
      unsub();
    };
  }, [inView, reduce, value, mv]);

  return (
    <span ref={ref} className="tabular-nums">
      {plain && !inView ? value : text}
    </span>
  );
}
