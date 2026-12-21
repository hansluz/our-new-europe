import Image from "next/image";

/** Das Logo des Kunden (rundes Flaggen-Mosaik): public/images/logo.webp */
export function FlagMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.webp"
      alt=""
      width={80}
      height={80}
      priority
      className={`${className} rounded-full`}
    />
  );
}

export function Logo({ onDark = false }: { onDark?: boolean; id?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <FlagMark />
      <span className={`font-serif text-lg font-semibold leading-none tracking-tight ${onDark ? "text-paper" : ""}`}>
        Our New Europe
      </span>
    </span>
  );
}
