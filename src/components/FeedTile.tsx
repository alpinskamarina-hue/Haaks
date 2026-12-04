import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";

// One 3D tile of the feed sections: a raised colour button that sinks in when chosen or pressed.
// Style «Каска»: warm colours only (graphite, orange, green, amber) instead of a rainbow.
export const TILE_COLORS = {
  all: { from: "#45423d", to: "#1d1f22", edge: "#121314" },
  jobs: { from: "#ef8a4c", to: "#e8590c", edge: "#9c3c0b" },
  soon: { from: "#22c55e", to: "#15803d", edge: "#14532d" },
  tender: { from: "#f59e0b", to: "#b45309", edge: "#78350f" },
  business: { from: "#6e6a63", to: "#45423d", edge: "#2d2c29" },
  received: { from: "#c24a0a", to: "#9c3c0b", edge: "#5c2306" },
  firms: { from: "#5a5650", to: "#2d2c29", edge: "#121314" },
  helper: { from: "#fbbf24", to: "#d97706", edge: "#92400e" },
} as const;

export function FeedTile({
  href,
  icon,
  label,
  count,
  plus,
  sub,
  color,
  active,
  dim,
  className = "",
}: {
  href: string;
  icon: IconName;
  label: string;
  count?: number;
  plus?: number;
  sub?: string;
  color: keyof typeof TILE_COLORS;
  active?: boolean;
  dim?: boolean;
  className?: string;
}) {
  const c = TILE_COLORS[color];
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative block min-h-[58px] rounded-xl px-1.5 pb-1.5 pt-1 text-center text-white transition-transform duration-75 active:translate-y-[3px] active:[box-shadow:0_1px_0_var(--edge),0_2px_4px_rgba(0,0,0,.25)] ${
        active ? "translate-y-[3px] outline outline-2 outline-offset-2 outline-amber-400" : ""
      } ${dim ? "opacity-60" : ""} ${className}`}
      style={
        {
          "--edge": c.edge,
          background: `linear-gradient(160deg, ${c.from}, ${c.to})`,
          boxShadow: active
            ? `0 1px 0 ${c.edge}, 0 2px 4px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.35)`
            : `0 4px 0 ${c.edge}, 0 6px 10px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.4)`,
        } as React.CSSProperties
      }
    >
      <span aria-hidden className="pointer-events-none absolute inset-x-1 top-0.5 h-1/3 rounded-lg bg-gradient-to-b from-white/35 to-white/0" />
      {plus ? (
        <span className="absolute -right-1.5 -top-1.5 rounded-full border-2 border-white bg-red-600 px-1 text-xs font-extrabold text-white shadow-lg">+{plus}</span>
      ) : null}
      <span className="flex items-center justify-center gap-1">
        <Icon name={icon} className="h-5 w-5 text-white [--icon-accent:#fde68a] [filter:drop-shadow(0_1px_1px_rgba(0,0,0,.35))]" />
        {count !== undefined ? (
          <span className="text-lg font-extrabold leading-tight [text-shadow:0_1px_2px_rgba(0,0,0,.3)]">{count}</span>
        ) : sub ? (
          <span className="text-sm font-bold">{sub}</span>
        ) : null}
      </span>
      <span className="mt-0.5 block text-xs font-bold leading-tight [text-shadow:0_1px_1px_rgba(0,0,0,.3)]">{label}</span>
    </Link>
  );
}
