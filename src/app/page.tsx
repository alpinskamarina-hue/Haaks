import Link from "next/link";
import { redirect } from "next/navigation";
import { HeroPhone, PainScene, FeatureScene } from "@/components/landing/Scenes";
import { CountUp } from "@/components/landing/CountUp";
import { GoogleButton } from "@/components/GoogleButton";
import { getLandingV2 } from "@/lib/landing-v2-i18n";
import "./landing.css";
import { Icon } from "@/components/icons";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LoginForm } from "@/components/LoginForm";
import { GuestStart } from "@/components/GuestStart";
import { SalesHelper } from "@/components/landing/SalesHelper";
import { getGuestDict } from "@/lib/guest-i18n";
import { SiteFooter } from "@/components/SiteFooter";
import { getDict } from "@/lib/i18n";
import { getLanding } from "@/lib/landing";
import { getAdvantages } from "@/lib/landing-advantages";
import { LANG_NAMES, LANGS } from "@/lib/i18n";
import { Flag } from "@/components/Flag";
import type { AdvantagesDict } from "@/lib/landing-advantages";
import { getPricingDict } from "@/lib/pricing-i18n";
import { EarlyAccess } from "@/components/landing/EarlyAccess";
import { getEarlyAccessDict } from "@/lib/early-access-i18n";
import { EARLY_ACCESS } from "@/lib/plans";
import { legalSummary } from "@/lib/legal";
import { requestLang } from "@/lib/lang";
import { localizedMetadata } from "@/lib/seo-i18n";
import { createClient } from "@/lib/supabase/server";

const ctaClass =
  "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-orange-500 to-orange-600 px-6 py-4 text-lg font-semibold text-white shadow-[0_6px_0_#9a3412,0_14px_24px_-6px_rgba(234,88,12,.6)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_0_#9a3412,0_18px_28px_-6px_rgba(234,88,12,.7)] active:translate-y-1 active:shadow-[0_2px_0_#9a3412] sm:w-auto";


export async function generateMetadata() {
  return localizedMetadata("home", "", await requestLang());
}

// Landing page for visitors; signed-in workers go straight to their dashboard.
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; mode?: string; as?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  const lang = await requestLang();
  const t = getDict(lang);
  const l = getLanding(lang);
  const g = getGuestDict(lang);
  const e = getEarlyAccessDict(lang);
  // Early access (Nasim 2026-12-04): no prices on the landing, «everything free now» instead.
  const baseA = getAdvantages(lang);
  const a: AdvantagesDict = EARLY_ACCESS
    ? {
        ...baseA,
        bundleUs: [`${e.bundleUs[0]} · ${e.bundleSub}`, e.bundleUs[1]],
        bundleNote: e.bundleNote,
        faq: baseA.faq.map((f, i) => (i === 1 ? { q: f.q, a: e.faqFree } : f)),
      }
    : baseA;
  const baseV = getLandingV2(lang);
  const v = EARLY_ACCESS
    ? {
        ...baseV,
        chips: baseV.chips.map((c, i) => (i === 1 ? e.chip : c)),
        stats: baseV.stats.map((st, i) => (i === 3 ? { n: "100%", label: e.statLabel } : st)),
      }
    : baseV;
  const { error, mode, as } = await searchParams;

  return (
    <div className="min-h-screen bg-sand pb-24 sm:pb-0">
      {EARLY_ACCESS && (
        <div className="bg-[#1f2125] px-3 py-2 text-center text-sm font-bold text-white">
          <Icon name="rocket" className="ic text-white [--icon-accent:#fdba74]" /> <span className="text-orange-300">{e.strip.split(":")[0]}:</span>
          {e.strip.slice(e.strip.indexOf(":") + 1)}{" "}
          <a href="#early" className="ml-1 underline underline-offset-2">
            {e.stripMore}
          </a>
        </div>
      )}
      <header className="sticky top-0 z-20 border-b border-line bg-sand/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <span className="text-xl font-extrabold">
            Haaks<span className="text-orange-600">.</span>
          </span>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <a href="#how" className="hover:text-orange-700">{v.navHow}</a>
            <a href="#features" className="hover:text-orange-700">{v.navFeatures}</a>
            <Link href={`/${lang}/pricing`} className="hover:text-orange-700">{getPricingDict(lang).nav}</Link>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher current={lang} label={t.language} />
            <Link
              href="/?mode=signin#signup"
              className="inline-flex items-center rounded-lg border-2 border-orange-600 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
            >
              {l.login}
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero: client search first, guest start + Google on top (Nasim 2026-12-02). */}
        <section className="mx-auto grid max-w-6xl items-center gap-4 px-4 pb-10 pt-8 sm:pt-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:pb-16">
          <div>
            {EARLY_ACCESS ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-extrabold text-green-700">
                <Icon name="rocket" className="ic" /> {e.heroChip}
              </span>
            ) : (
              <span className="lx-eyebrow">{v.eyebrow}</span>
            )}
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[54px]">
              {v.title[0]}
              <span className="text-orange-600">{v.title[1]}</span>
              {v.title[2]}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600">{v.lead}</p>
            <div className="mt-7 flex max-w-xl flex-col gap-3">
              <GuestStart label={g.start} busyLabel={g.starting} errorText={g.startError} limitText={g.startLimit} className={ctaClass}>
                <Icon name="arrow" />
              </GuestStart>
              <div className="sm:max-w-xs">
                <GoogleButton label={g.google} errorText={t.loginError} />
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-slate-600">
              {v.chips.map((c) => (
                <li key={c}>
                  <Icon name="check" className="ic text-green-700" /> {c}
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-md text-xs text-slate-500">
              <SignupConsent lang={lang} />
            </p>
            <p className="mt-3 text-sm text-slate-600">
              {v.haveAccount}{" "}
              <Link href="/?mode=signin#signup" className="font-bold text-orange-700 underline underline-offset-4">
                {v.signIn}
              </Link>
              {" · "}
              {v.isCompany}{" "}
              <Link href="/?mode=signup&as=company#signup" className="font-bold text-orange-700 underline underline-offset-4">
                {v.companyLink}
              </Link>
            </p>
          </div>
          <HeroPhone d={v} />
        </section>

        {/* 2. Pain first, like Ogledko: six numbered cards, each with its own scene. */}
        <section className="border-y border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center">
              <span className="lx-eyebrow">{v.painEyebrow}</span>
              <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-[42px] sm:leading-tight">{v.painTitle}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">{v.painLead}</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {v.pains.map((p, i) => (
                <div key={p.title} className={sceneCard}>
                  <PainScene n={i} d={v} />
                  <div className="p-5">
                    <div className="text-3xl font-extrabold text-orange-600">0{i + 1}</div>
                    <h3 className="mt-1 text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 text-slate-600">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-slate-900 p-7 text-white sm:flex-row sm:items-center">
              <div>
                <h3 className="text-2xl font-extrabold">{v.turnTitle}</h3>
                <p className="mt-1 text-slate-300">{v.turnText}</p>
              </div>
              <a href="#start" className={`${ctaClass} sm:shrink-0`}>
                {v.turnCta}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        {/* 3. How it works: a dot runs along the steps. */}
        <section id="how" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-[42px] sm:leading-tight">{v.howTitle}</h2>
            <ol className="lx-flow mt-10 grid gap-6 sm:grid-cols-4">
              <span className="lx-tok" aria-hidden="true" />
              {v.how.map((s, i) => (
                <li key={s.title} className="relative flex items-center gap-4 sm:block sm:text-center">
                  <span className="relative z-10 grid h-[76px] w-[76px] shrink-0 place-items-center rounded-3xl border-2 border-line bg-white text-orange-600 sm:mx-auto">
                    <Icon name={stepIcons[i]} className="h-9 w-9" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold sm:mt-4">{s.title}</h3>
                    <p className="mt-1 text-slate-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Features, each with a scene. */}
        <section id="features" className="scroll-mt-20 border-y border-line bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="text-center">
              <span className="lx-eyebrow">{v.navFeatures}</span>
              <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-[42px] sm:leading-tight">{v.featTitle}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">{v.featLead}</p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {v.feats.map((f, i) => (
                <div key={f.title} className={sceneCard}>
                  <FeatureScene n={i} d={v} lang={lang} />
                  <div className="p-5">
                    <h3 className="text-xl font-bold">{f.title}</h3>
                    <p className="mt-2 text-slate-600">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Numbers that run down to zero / up to seven. */}
        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {v.stats.map((s, i) => (
              <div key={s.label} className="rounded-2xl border border-line bg-white p-5 text-center">
                <div className="text-4xl font-extrabold text-orange-600 sm:text-5xl">
                  <CountUp text={s.n} from={[15, 96, 1, 1][i]} />
                </div>
                <div className="mt-1 font-semibold text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        <Advantages a={a} />

        {EARLY_ACCESS && <EarlyAccess e={e} />}

        <section className="border-t border-line bg-white">
          <div className="mx-auto max-w-3xl px-4 py-14">
            <h2 className="text-3xl font-extrabold">{l.faqTitle}</h2>
            <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
              {[...a.faq, ...l.faq.slice(1)].map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="cursor-pointer list-none text-lg font-semibold marker:hidden">
                    <span className="mr-2 inline-block text-orange-600 transition group-open:rotate-45">+</span>
                    {f.q}
                  </summary>
                  <p className="mt-2 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Last screen: the same two buttons again. */}
        <section id="start" className="scroll-mt-20 bg-slate-900 text-white">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-[42px] sm:leading-tight">{v.finalTitle}</h2>
            <p className="mt-4 text-lg text-slate-300">{v.finalText}</p>
            <div className="mx-auto mt-8 flex max-w-md flex-col gap-3">
              <GuestStart label={g.start} busyLabel={g.starting} errorText={g.startError} limitText={g.startLimit} className={ctaClass}>
                <Icon name="arrow" />
              </GuestStart>
              <GoogleButton label={g.google} errorText={t.loginError} />
              <span className="text-sm text-slate-400">{g.startNote}</span>
            </div>
          </div>
        </section>

        <section id="signup" className="scroll-mt-20 bg-gradient-to-b from-slate-50 to-orange-50">
          <div className="mx-auto max-w-md px-4 py-16">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_0_#e2e8f0,0_30px_60px_-20px_rgba(234,88,12,.35)]">
              <LoginForm
                key={`${mode}-${as}`}
                t={t}
                roles={l.roles}
                initialRole={as === "company" ? "company" : "worker"}
                initialMode={mode === "signin" ? "signin" : "signup"}
                consent={<SignupConsent lang={lang} />}
                google={{ label: g.google, or: g.or }}
                heads={{
                  signin: { title: l.signinTitle, text: l.signinText },
                  signup: { title: l.signupTitle, text: l.signupText },
                }}
              />
              {error && <p className="mt-3 text-sm text-red-700">{t.loginError}</p>}
              <p className="mt-4 text-xs text-slate-500">{t.privacyNote}</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} note={l.footer} />

      {/* «Bas», the sales helper: opens by himself and talks SPIN to the guest start (Nasim 2026-12-03). */}
      <SalesHelper
        lang={lang}
        guest={{ start: g.start, starting: g.starting, startError: g.startError, startLimit: g.startLimit, google: g.google, loginError: t.loginError }}
      />

      {/* Phone: the guest button stays at the bottom of the screen. */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-sand/95 p-3 backdrop-blur sm:hidden">
        <a href="#start" className={ctaClass}>
          {g.start}
          <Icon name="arrow" />
        </a>
      </div>
    </div>
  );
}

const stepIcons = ["pin", "mail", "quote", "euro"] as const;
const sceneCard = "overflow-hidden rounded-3xl border border-line bg-white shadow-[0_10px_30px_-18px_rgba(15,23,42,.3)]";

// "By creating an account you accept the Terms and have read the Privacy statement."
function SignupConsent({ lang }: { lang: Parameters<typeof legalSummary>[0] }) {
  const s = legalSummary(lang);
  const link = (href: string, label: string) => (
    <Link href={href} target="_blank" className="underline">
      {label}
    </Link>
  );
  const [before, rest] = s.signupConsent.split("{terms}");
  const [middle, after] = rest.split("{privacy}");
  return (
    <>
      {before}
      {link("/terms", s.consentLinks.terms)}
      {middle}
      {link("/privacy", s.consentLinks.privacy)}
      {after}
    </>
  );
}

const card = "rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,.25)]";

// Advantages from the competitor research: what a job costs elsewhere, permits first, one service instead of four,
// trust for companies, faster payment and the native language.
function Advantages({ a }: { a: AdvantagesDict }) {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-bold">{a.bundleTitle}</h2>
          <p className="mt-2 text-slate-600">{a.bundleLead}</p>
          <div className={`mt-6 p-5 ${card}`}>
            {a.bundle.map((b) => (
              <div key={b.name} className="flex justify-between gap-3 py-1.5 text-slate-600">
                <span>{b.name}</span>
                <span className={`whitespace-nowrap text-right text-red-700 ${b.price.includes("€") ? "line-through decoration-red-300" : ""}`}>{b.price}</span>
              </div>
            ))}
            <div className="mt-2 flex justify-between gap-3 border-t-2 border-dashed border-slate-200 pt-3 font-bold">
              <span>{a.bundleTotal[0]}</span>
              <span className="text-right text-red-700">{a.bundleTotal[1]}</span>
            </div>
            <div className="mt-3 flex flex-col gap-1 rounded-xl bg-green-50 p-3 text-lg font-bold text-green-700 sm:flex-row sm:justify-between sm:gap-3">
              <span>{a.bundleUs[0]}</span>
              <span className="sm:text-right">{a.bundleUs[1]}</span>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            {a.bundleNote}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 p-6 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_20px_40px_-16px_rgba(15,23,42,.6)] sm:p-8">
          <h2 className="text-2xl font-bold sm:text-3xl">{a.onlyTitle}</h2>
          <p className="mt-3 max-w-2xl text-slate-300">{a.onlyText}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {LANGS.map((code) => (
              <li key={code} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-slate-900">
                <Flag lang={code} className="h-3.5 w-5 rounded-sm" />
                {LANG_NAMES[code]}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-slate-300">{a.onlyNote}</p>
        </div>
      </section>
    </>
  );
}
