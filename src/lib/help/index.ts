import type { IconName } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import { en } from "./en";
import { nl } from "./nl";
import { pl } from "./pl";
import { ro } from "./ro";
import { ru } from "./ru";
import { tr } from "./tr";
import { GUIDE_IDS, type GuideId, type HelpTexts } from "./types";
import { uk } from "./uk";

export { GUIDE_IDS, type GuideId, type HelpTexts };

const TEXTS: Record<Lang, HelpTexts> = { pl, ro, uk, ru, tr, en, nl };

export function getHelp(lang: Lang): HelpTexts {
  return TEXTS[lang] ?? TEXTS.en;
}

// Where each guide leads, its icon, and which pages open it from the «?» button.
export const GUIDE_META: Record<GuideId, { icon: IconName; href: string; paths: string[] }> = {
  profile: { icon: "user", href: "/dashboard/profile", paths: ["/dashboard/profile", "/dashboard/onboarding"] },
  feed: { icon: "feed", href: "/dashboard/leads/feed", paths: ["/dashboard/leads", "/dashboard/search", "/dashboard/replies"] },
  notify: { icon: "bell", href: "/dashboard/settings#notify", paths: [] },
  passport: { icon: "passport", href: "/dashboard/passport", paths: ["/dashboard/passport", "/dashboard/works"] },
  quotes: { icon: "quote", href: "/dashboard/quotes", paths: ["/dashboard/quotes"] },
  orders: { icon: "orders", href: "/dashboard/orders", paths: ["/dashboard/orders"] },
  materials: { icon: "cart", href: "/dashboard/materials", paths: ["/dashboard/materials"] },
  invoices: { icon: "invoice", href: "/dashboard/invoices", paths: ["/dashboard/invoices"] },
  accountant: { icon: "folder", href: "/dashboard/accountant", paths: ["/dashboard/accountant"] },
  trips: { icon: "car", href: "/dashboard/trips", paths: ["/dashboard/trips", "/dashboard/cards"] },
  reviews: { icon: "star", href: "/dashboard/reviews", paths: ["/dashboard/reviews"] },
  helpers: { icon: "helmet", href: "/dashboard/helpers", paths: ["/dashboard/helpers"] },
  plan: { icon: "settings", href: "/dashboard/settings", paths: ["/dashboard/settings", "/dashboard/plan", "/dashboard/password"] },
};

export function isGuideId(value: string): value is GuideId {
  return (GUIDE_IDS as readonly string[]).includes(value);
}

// The guide for the page the builder is on, or null (home, help itself) for the list of all guides.
export function guideForPath(path: string): GuideId | null {
  for (const id of GUIDE_IDS) {
    if (GUIDE_META[id].paths.some((p) => path === p || path.startsWith(`${p}/`))) return id;
  }
  return null;
}
