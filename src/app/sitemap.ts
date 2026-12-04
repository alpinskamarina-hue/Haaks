import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/i18n";
import { LOCALIZED_PATHS, siteUrl } from "@/lib/lang";

// Every language version of the public pages, linked to each other (hreflang) for Google.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await siteUrl();
  return LOCALIZED_PATHS.flatMap((path) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, `${base}/${l}${path}`]));
    return [
      { url: `${base}${path || "/"}`, alternates: { languages }, changeFrequency: "weekly" as const, priority: path ? 0.6 : 1 },
      ...LANGS.map((l) => ({ url: `${base}/${l}${path}`, alternates: { languages }, changeFrequency: "weekly" as const, priority: path ? 0.6 : 1 })),
    ];
  });
}
