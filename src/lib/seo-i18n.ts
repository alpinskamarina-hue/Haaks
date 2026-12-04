import type { Metadata } from "next";
import { LANGS, type Lang } from "./i18n";
import { pathLang, siteUrl } from "./lang";

// Title and description that Google and link previews show, per language.
type Seo = { title: string; description: string };
type SeoDict = { home: Seo; pricing: Seo };

const SEO: Record<Lang, SeoDict> = {
  pl: {
    home: {
      title: "Haaks: zlecenia i dokumenty dla budowlańców ZZP w Holandii",
      description: "Nowe budowy i zlecenia w Twojej okolicy każdego ranka. Oferty, faktury, godziny i paszport ZZP po polsku, a klient dostaje je po niderlandzku.",
    },
    pricing: {
      title: "Cennik · Haaks",
      description: "Plany Free, Pro i Ultra dla budowlańców ZZP w Holandii. Teraz we wczesnym dostępie wszystko za darmo.",
    },
  },
  ro: {
    home: {
      title: "Haaks: comenzi și documente pentru constructorii ZZP din Olanda",
      description: "Șantiere noi și comenzi din zona ta în fiecare dimineață. Oferte, facturi, ore și pașaport ZZP în română, iar clientul le primește în olandeză.",
    },
    pricing: {
      title: "Prețuri · Haaks",
      description: "Planurile Free, Pro și Ultra pentru constructorii ZZP din Olanda. Acum, în acces timpuriu, totul este gratuit.",
    },
  },
  uk: {
    home: {
      title: "Haaks: замовлення та документи для будівельників ZZP у Нідерландах",
      description: "Нові будови й замовлення поруч щоранку. Пропозиції, рахунки, години та паспорт ZZP українською, а замовник отримує їх нідерландською.",
    },
    pricing: {
      title: "Ціни · Haaks",
      description: "Тарифи Free, Pro та Ultra для будівельників ZZP у Нідерландах. Зараз у ранньому доступі все безкоштовно.",
    },
  },
  ru: {
    home: {
      title: "Haaks: заказы и документы для строителей ZZP в Нидерландах",
      description: "Новые стройки и заказы рядом каждое утро. Предложения, счета, часы и паспорт ZZP на русском, а заказчик получает их на нидерландском.",
    },
    pricing: {
      title: "Цены · Haaks",
      description: "Тарифы Free, Pro и Ultra для строителей ZZP в Нидерландах. Сейчас в раннем доступе всё бесплатно.",
    },
  },
  tr: {
    home: {
      title: "Haaks: Hollanda'daki ZZP inşaat ustaları için işler ve belgeler",
      description: "Her sabah yakınınızdaki yeni inşaatlar ve işler. Teklif, fatura, saat ve ZZP pasaportu Türkçe; müşteri bunları Felemenkçe alır.",
    },
    pricing: {
      title: "Fiyatlar · Haaks",
      description: "Hollanda'daki ZZP inşaat ustaları için Free, Pro ve Ultra planları. Erken erişimde şu an her şey ücretsiz.",
    },
  },
  en: {
    home: {
      title: "Haaks: jobs and paperwork for self-employed (ZZP) builders in the Netherlands",
      description: "New building sites and jobs near you every morning. Quotes, invoices, hours and a ZZP passport in your language, sent to the client in Dutch.",
    },
    pricing: {
      title: "Pricing · Haaks",
      description: "Free, Pro and Ultra plans for self-employed builders in the Netherlands. Everything is free during early access.",
    },
  },
  nl: {
    home: {
      title: "Haaks: opdrachten en administratie voor ZZP-bouwvakkers",
      description: "Elke ochtend nieuwe bouwprojecten en opdrachten bij jou in de buurt. Offertes, facturen, uren en ZZP-paspoort in je eigen taal, voor de klant in het Nederlands.",
    },
    pricing: {
      title: "Tarieven · Haaks",
      description: "De abonnementen Free, Pro en Ultra voor ZZP-bouwvakkers. Tijdens de vroege toegang is alles gratis.",
    },
  },
};

// Metadata for a page that has an address per language (see LOCALIZED_PATHS):
// title/description in the visitor's language, plus hreflang links to every language version.
export async function localizedMetadata(page: keyof SeoDict, path: "" | "/pricing", lang: Lang): Promise<Metadata> {
  const base = await siteUrl();
  const fromPath = await pathLang();
  const seo = SEO[lang][page];
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((l) => [l, `${base}/${l}${path}`]));
  languages["x-default"] = `${base}${path || "/"}`;
  const url = fromPath ? `${base}/${fromPath}${path}` : languages["x-default"];
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url, languages },
    openGraph: { title: seo.title, description: seo.description, url, siteName: "Haaks", type: "website" },
  };
}
