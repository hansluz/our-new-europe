export function PlusMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="11" fill="var(--ink)" />
      <path d="M17 9h6v8h8v6h-8v8h-6v-8H9v-6h8z" fill="var(--citizen)" />
      <circle cx="30.5" cy="9.5" r="2.4" fill="var(--paper)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <PlusMark />
      <span className="font-serif text-lg font-semibold leading-none tracking-tight">
        Our New Europe
      </span>
    </span>
  );
}
