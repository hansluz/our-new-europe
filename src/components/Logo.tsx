/**
 * Rundes Logo: ein Mosaik aus neun europäischen Flaggen, in der Mitte die Schweiz
 * (Bürger+ / «mehr Schweiz in Europa»). Reihenfolge: DE FR IT / NL CH UA / ES SE PL.
 */
const T = 12; // Kachelgrösse im Logo-Raster (Gesamt 36 x 36, Rand 2)

function Flag({ i }: { i: number }) {
  switch (i) {
    case 0: // Deutschland
      return (<><rect width="12" height="4" fill="#111" /><rect y="4" width="12" height="4" fill="#DD0000" /><rect y="8" width="12" height="4" fill="#FFCE00" /></>);
    case 1: // Frankreich
      return (<><rect width="4" height="12" fill="#0055A4" /><rect x="4" width="4" height="12" fill="#fff" /><rect x="8" width="4" height="12" fill="#EF4135" /></>);
    case 2: // Italien
      return (<><rect width="4" height="12" fill="#009246" /><rect x="4" width="4" height="12" fill="#fff" /><rect x="8" width="4" height="12" fill="#CE2B37" /></>);
    case 3: // Niederlande
      return (<><rect width="12" height="4" fill="#AE1C28" /><rect y="4" width="12" height="4" fill="#fff" /><rect y="8" width="12" height="4" fill="#21468B" /></>);
    case 4: // Schweiz
      return (<><rect width="12" height="12" fill="#D52B1E" /><rect x="4.5" y="2" width="3" height="8" fill="#fff" /><rect x="2" y="4.5" width="8" height="3" fill="#fff" /></>);
    case 5: // Ukraine
      return (<><rect width="12" height="6" fill="#0057B7" /><rect y="6" width="12" height="6" fill="#FFD700" /></>);
    case 6: // Spanien
      return (<><rect width="12" height="12" fill="#AA151B" /><rect y="3" width="12" height="6" fill="#F1BF00" /></>);
    case 7: // Schweden
      return (<><rect width="12" height="12" fill="#006AA7" /><rect x="3.5" width="2.5" height="12" fill="#FECC02" /><rect y="4.75" width="12" height="2.5" fill="#FECC02" /></>);
    default: // Polen
      return (<><rect width="12" height="6" fill="#fff" /><rect y="6" width="12" height="6" fill="#DC143C" /></>);
  }
}

export function FlagMark({
  className = "h-10 w-10",
  onDark = false,
  id = "a",
}: {
  className?: string;
  onDark?: boolean;
  id?: string;
}) {
  const ring = onDark ? "var(--paper)" : "var(--ink)";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`flags-${id}`}>
          <circle cx="20" cy="20" r="18" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flags-${id})`}>
        <rect width="40" height="40" fill="var(--paper)" />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} transform={`translate(${2 + (i % 3) * T} ${2 + Math.floor(i / 3) * T})`}>
            <Flag i={i} />
          </g>
        ))}
        {/* feine Fugen zwischen den Flaggen */}
        <path d="M14 0v40M26 0v40M0 14h40M0 26h40" stroke="var(--paper)" strokeWidth="0.7" />
      </g>
      <circle cx="20" cy="20" r="18.4" fill="none" stroke={ring} strokeWidth="1.4" />
    </svg>
  );
}

export function Logo({ onDark = false, id = "h" }: { onDark?: boolean; id?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <FlagMark onDark={onDark} id={id} />
      <span className={`font-serif text-lg font-semibold leading-none tracking-tight ${onDark ? "text-paper" : ""}`}>
        Our New Europe
      </span>
    </span>
  );
}
