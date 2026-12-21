"use client";
import { useState } from "react";

/** Bettet eine bestehende Live-Auswertung ein; fällt auf einen Link zurück. */
export function LiveEmbed({
  src,
  title,
  fallback,
  openLabel,
  height = 420,
}: {
  src: string;
  title: string;
  fallback: string;
  openLabel: string;
  height?: number;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white">
      <div className="relative" style={{ height }}>
        {!loaded && (
          <div className="absolute inset-0 grid animate-pulse place-items-center bg-paper2 text-soft" aria-hidden>
            …
          </div>
        )}
        <iframe
          src={src}
          title={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="h-full w-full border-0"
        />
      </div>
      <p className="border-t border-line bg-paper px-5 py-3 text-sm text-soft">
        {fallback}{" "}
        <a href={src} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4">
          {openLabel}
        </a>
      </p>
    </div>
  );
}
