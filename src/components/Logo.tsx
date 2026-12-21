/** Neues Logo: ein Plus aus zwei Balken – senkrecht schwarz, waagrecht rot. */
export function PlusMark({ className = "h-9 w-9", onDark = false }: { className?: string; onDark?: boolean }) {
  const black = onDark ? "var(--paper)" : "var(--ink)";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="4" y="15" width="32" height="10" rx="3" fill="var(--citizen)" />
      <rect x="15" y="4" width="10" height="32" rx="3" fill={black} />
      <path d="M15 15h10v10H15z" fill={black} />
      <path d="M17.5 17.5h5v5h-5z" fill="var(--citizen)" />
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <PlusMark onDark={onDark} />
      <span className={`font-serif text-lg font-semibold leading-none tracking-tight ${onDark ? "text-paper" : ""}`}>
        Our New Europe
      </span>
    </span>
  );
}
