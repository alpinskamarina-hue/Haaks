import { Icon } from "@/components/icons";

// Read-only star row (our star icon, 5 in a row). Half stars are rounded to the nearest whole star.
export function Stars({ value, className = "" }: { value: number; className?: string }) {
  const full = Math.round(value);
  return (
    <span className={`inline-flex items-center gap-px align-[-0.2em] ${className}`} aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" className={`h-[1.1em] w-[1.1em] ${n <= full ? STAR_ON : STAR_OFF}`} />
      ))}
    </span>
  );
}

// A filled (amber) and an empty (grey) star, for ratings.
export const STAR_ON = "text-amber-600 [--icon-accent:#f59e0b]";
export const STAR_OFF = "text-slate-300 [--icon-accent:transparent]";
