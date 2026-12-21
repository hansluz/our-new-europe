"use client";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const N = 51; // 51 Länder
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

const dots = Array.from({ length: N }, (_, i) => {
  const r = 4.1 * Math.sqrt(i + 0.6);
  const a = i * GOLDEN;
  return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a), i };
});

/** 51 Punkte – ein Punkt pro Land – in einer Sonnenblumen-Spirale. */
export function Dots({ label }: { label: string }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const rx = useTransform(sy, [-1, 1], [6, -6]);
  const ry = useTransform(sx, [-1, 1], [-6, 6]);

  return (
    <motion.div
      role="img"
      aria-label={label}
      className="relative mx-auto aspect-square w-full max-w-[30rem]"
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - b.left) / b.width) * 2 - 1);
        my.set(((e.clientY - b.top) / b.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
        {dots.map((d) => {
          const warm = d.i % 3 !== 0;
          return (
            <motion.circle
              key={d.i}
              cx={d.x}
              cy={d.y}
              fill={warm ? "var(--citizen)" : "var(--brussels)"}
              initial={{ r: 0, opacity: 0 }}
              animate={{ r: 1.1 + (d.i % 5) * 0.28, opacity: 1 }}
              transition={{ delay: 0.15 + d.i * 0.025, type: "spring", stiffness: 160, damping: 12 }}
              whileHover={{ r: 3.6, transition: { duration: 0.15 } }}
            />
          );
        })}
      </svg>
    </motion.div>
  );
}
