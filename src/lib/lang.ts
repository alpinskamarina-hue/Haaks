import { cookies, headers } from "next/headers";
import { isLang, type Lang } from "./i18n";

// Set by the middleware when the page was opened through a language address (/pl, /uk/pricing…).
export const LANG_HEADER = "x-haaks-lang";

// Language when the phone/browser speaks none of ours.
export const FALLBACK_LANG: Lang = "en";

// Pages that have their own address per language: haaks.app/pl, haaks.app/pl/pricing…
export const LOCALIZED_PATHS = ["", "/pricing"] as const;

// The language from the address (/pl…), if the page was opened that way.
export async function pathLang(): Promise<Lang | null> {
  const v = (await headers()).get(LANG_HEADER);
  return isLang(v) ? v : null;
}

// Best of our languages from an Accept-Language header ("pl-PL,pl;q=0.9,en;q=0.8"), by weight.
export function pickAcceptLang(accept: string): Lang | null {
  const ranked = accept
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { code: tag.trim().slice(0, 2).toLowerCase(), q: q ? Number(q.slice(2)) || 0 : 1, i };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  for (const { code } of ranked) if (isLang(code)) return code;
  return null;
}

// Language for visitors who are not signed in: language address, then their own choice (cookie),
// then the phone/browser language, else English.
export async function requestLang(): Promise<Lang> {
  const fromPath = await pathLang();
  if (fromPath) return fromPath;
  const fromCookie = (await cookies()).get("lang")?.value;
  if (isLang(fromCookie)) return fromCookie;
  return pickAcceptLang((await headers()).get("accept-language") ?? "") ?? FALLBACK_LANG;
}

export async function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}
