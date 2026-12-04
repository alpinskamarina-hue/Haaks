import Link from "next/link";
import { signOut } from "@/app/actions";
import { HelpButton } from "@/components/HelpButton";
import { HtmlLang } from "@/components/HtmlLang";
import { Icon, type IconName } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import { StaffFab } from "@/components/StaffFab";
import { STAFF_PAUSED } from "@/lib/staff";
import { AutoCloseMenu } from "@/components/AutoCloseMenu";
import { ViewToggle } from "@/components/ViewToggle";
import { GuestBanner } from "@/components/GuestBanner";
import { DemoBanner } from "@/components/DemoBanner";
import { getDemoDict } from "@/lib/demo-i18n";
import { getGuestDict } from "@/lib/guest-i18n";
import { cookies } from "next/headers";
import { BottomNav, SideNav, type NavItem } from "@/components/NavLinks";
import { loadNewFittingCount } from "@/lib/feed-server";
import { legalSummary } from "@/lib/legal";
import { getHelp } from "@/lib/help";
import { getHelperDict } from "@/lib/helper-i18n";
import { getAccountantDict } from "@/lib/accountant-i18n";
import { getSocialDict } from "@/lib/social-i18n";
import { getMaterialsDict } from "@/lib/materials-i18n";
import { getHomeDict } from "@/lib/home-i18n";
import { getPricingDict } from "@/lib/pricing-i18n";
import { faceUrl, staffOf } from "@/lib/staff";
import { getStaffDict } from "@/lib/staff-i18n";
import { getWorkerDict } from "@/lib/worker-profile-text";
import { createServerAccountClient } from "@/lib/supabase/server";
import { loadWorkspace, signedUrls } from "@/lib/workspace";

// Group titles of the ☰ menu on a phone.
const MENU_GROUPS: Record<Lang, { work: string; money: string; account: string }> = {
  pl: { work: "Praca", money: "Pieniądze i dokumenty", account: "Konto" },
  ro: { work: "Lucru", money: "Bani și documente", account: "Cont" },
  uk: { work: "Робота", money: "Гроші та документи", account: "Акаунт" },
  ru: { work: "Работа", money: "Деньги и документы", account: "Аккаунт" },
  tr: { work: "İş", money: "Para ve belgeler", account: "Hesap" },
  en: { work: "Work", money: "Money and documents", account: "Account" },
  nl: { work: "Werk", money: "Geld en documenten", account: "Account" },
};

// One cabinet for every service: sidebar on a computer, tab bar on a phone.
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { supabase, user, profile, lang, t } = await loadWorkspace();
  // Haaks admin: jobs waiting for a check, plus complaints.
  const isAdmin = Boolean((profile as typeof profile & { is_admin?: boolean }).is_admin);
  // The worker's own photo in the header: one tap to «Мой профиль».
  const avatarPath = (profile as typeof profile & { avatar_path?: string | null }).avatar_path ?? null;
  // Speed (2026-11-29): the badge, the admin counts and the photo link are asked at the same time,
  // not one after another, and the badge no longer downloads the whole feed.
  const [newJobs, pendingJobs, avatarUrl] = await Promise.all([
    // New fitting jobs since the worker last opened the feed: the number on the Feed button.
    loadNewFittingCount(supabase, user.id, profile, (profile as typeof profile & { feed_seen_at?: string | null }).feed_seen_at).catch(() => 0),
    isAdmin
      ? createServerAccountClient()
          .then((server) =>
            Promise.all([
              server.from("company_jobs").select("id", { count: "exact", head: true }).eq("status", "pending"),
              server.from("client_requests").select("id", { count: "exact", head: true }).eq("status", "pending"),
              server.from("reports").select("id", { count: "exact", head: true }),
              server.from("reviews").select("id", { count: "exact", head: true }).eq("status", "submitted").not("report_reason", "is", null),
            ]),
          )
          .then(([jobs, clients, reports, reviews]) => (jobs.count ?? 0) + (clients.count ?? 0) + (reports.count ?? 0) + (reviews.count ?? 0))
          .catch(() => 0)
      : Promise.resolve(0),
    avatarPath
      ? signedUrls(supabase, [avatarPath])
          .then((m) => m.get(avatarPath) ?? null)
          .catch(() => null)
      : Promise.resolve(null),
  ]);

  // Admin's phone view on a computer, unless switched to the wide one (cookie haaks_view=wide).
  const phoneView = isAdmin && (await cookies()).get("haaks_view")?.value !== "wide";
  const w = getWorkerDict(lang);
  const items: NavItem[] = [
    { href: "/dashboard", label: t.navHome, icon: "home" },
    { href: "/dashboard/leads/feed", section: "/dashboard/leads", label: t.navLeads, short: t.navLeadsShort, icon: "feed", badge: newJobs, clearOn: "/dashboard/leads/feed" },
    { href: "/dashboard/quotes", label: t.navQuotes, icon: "quote" },
    { href: "/dashboard/orders", label: t.navOrders, icon: "orders" },
    { href: "/dashboard/materials", label: getMaterialsDict(lang).nav, icon: "cart" },
    { href: "/dashboard/invoices", label: t.navInvoices, icon: "invoice" },
    { href: "/dashboard/accountant", label: getAccountantDict(lang).nav, icon: "folder" },
    { href: "/dashboard/passport", label: t.navPassport, icon: "passport", also: ["/dashboard/works", "/dashboard/reviews"] },
    { href: "/dashboard/profile", label: w.navProfile, icon: "user" },
    { href: "/dashboard/helpers", label: getHelperDict(lang).nav, icon: "plus" },
    ...(STAFF_PAUSED ? [] : [{ href: "/dashboard/staff", label: getStaffDict(lang).nav, icon: "sparkle" as const }]),
    ...(isAdmin ? [{ href: "/dashboard/moderation", label: "Модерация", icon: "search" as const, badge: pendingJobs }, { href: "/dashboard/analytics", label: "Аналитика", icon: "chart" as const }, { href: "/dashboard/sales-questions", label: "Вопросы к Софии", icon: "chat" as const }] : []),
  ];
  const guest = Boolean(user.is_anonymous);
  const demo = guest && Boolean((profile as typeof profile & { demo_at?: string | null }).demo_at);
  const g = getGuestDict(lang);
  const name = profile.company_name || profile.full_name || user.email || (guest ? g.guest : "");
  const so = getSocialDict(lang);
  const help = getHelp(lang).ui;
  const home = getHomeDict(lang);
  const initials =
    (profile.full_name ?? "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((x) => x[0]!.toUpperCase())
      .join("");

  // The ☰ menu on a phone, in groups.
  const mg = MENU_GROUPS[lang];
  const menuGroups: { title: string; links: { href: string; label: string; icon: IconName; badge?: number }[] }[] = [
    {
      title: mg.work,
      links: [
        { href: "/dashboard/materials", label: home.materials, icon: "cart" },
        { href: "/dashboard/helpers", label: home.helpers, icon: "handshake" },
        { href: "/dashboard/trips", label: home.trips, icon: "car" },
        { href: "/dashboard/cards", label: home.cards, icon: "card" },
      ],
    },
    { title: mg.money, links: [{ href: "/dashboard/accountant", label: getAccountantDict(lang).title, icon: "folder" }] },
    { title: mg.account, links: [{ href: "/dashboard/settings", label: t.settingsTitle, icon: "settings" }] },
    ...(isAdmin
      ? [
          {
            title: "Админ",
            links: [
              { href: "/dashboard/moderation", label: "Модерация", icon: "search" as IconName, badge: pendingJobs },
              { href: "/dashboard/analytics", label: "Аналитика", icon: "chart" as IconName },
              { href: "/dashboard/sales-questions", label: "Вопросы к Софии", icon: "chat" as IconName },
            ],
          },
        ]
      : []),
  ];

  return (
    // Nasim 2026-12-02: the admin sees the phone layout on a computer too (for testing); others keep the wide one.
    <div lang={lang} className={`min-h-screen lg:flex${phoneView ? " phone-view" : ""}`}>
      <HtmlLang lang={lang} />
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-4 lg:sticky lg:top-0 lg:flex lg:h-screen print:hidden">
        <Link href="/dashboard" className="mb-6 flex items-center gap-2 px-3 text-xl font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-600 text-white">H</span>
          Haaks
        </Link>
        <Link href="/dashboard/search" className="mb-4 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-200">
          <Icon name="search" className="ic" /> <span className="truncate">{so.searchPlaceholder}</span>
        </Link>
        <SideNav items={items} />
        <div className="mt-auto space-y-3 border-t border-slate-200 px-3 pt-4">
          <Link href="/dashboard/profile" className="block truncate text-sm font-medium">
            {name}
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-2 text-sm text-slate-600">
            {t.settingsTitle}
          </Link>
          <Link href="/dashboard/plan" className="flex items-center gap-2 text-sm text-slate-600">
            {getPricingDict(lang).myTitle}
          </Link>
          {/* Moved here from the «Ещё» tiles on home (Nasim 2026-11-29). */}
          <Link href="/dashboard/cards" className="flex items-center gap-2 text-sm text-slate-600">
            {home.cards}
          </Link>
          <Link href="/dashboard/trips" className="flex items-center gap-2 text-sm text-slate-600">
            {home.trips}
          </Link>
          <HelpButton label={help.help} variant="line" />
          {isAdmin && <ViewToggle wide className="flex items-center gap-2 text-sm text-slate-600" />}
          <nav className="flex flex-wrap gap-x-3 text-xs text-slate-400">
            <Link href="/privacy">{legalSummary(lang).links.privacy}</Link>
            <Link href="/terms">{legalSummary(lang).links.terms}</Link>
          </nav>
        </div>
      </aside>

      <div className="min-w-0 flex-1 pb-24 lg:pb-8">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:hidden print:hidden">
          <Link href="/dashboard" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-orange-600 text-sm font-bold text-white" aria-label="Haaks">
            H
          </Link>
          <Link href="/dashboard/search" className="flex min-w-0 flex-1 items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-sm text-slate-500">
            <Icon name="search" className="ic" /> <span className="truncate">{so.searchPlaceholder}</span>
          </Link>
          <HelpButton label={help.helpHere} variant="round" />
          <Link href="/dashboard/profile" className="shrink-0" aria-label={w.navProfile} title={w.navProfile}>
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarUrl} alt="" className="h-9 w-9 rounded-full object-cover ring-2 ring-orange-500 ring-offset-1" />
            ) : (
              <span className="grid h-9 w-9 place-items-center rounded-full bg-orange-100 text-sm font-bold text-orange-800 ring-2 ring-orange-500 ring-offset-1">
                {initials || <Icon name="user" className="h-5 w-5" />}
              </span>
            )}
          </Link>
          {/* Menu: profile, settings, plan, sign out. */}
          <AutoCloseMenu className="relative shrink-0">
            <summary className="list-none p-1 text-slate-500 [&::-webkit-details-marker]:hidden" aria-label={t.settingsTitle}>
              <Icon name="menu" />
            </summary>
            {/* Nasim 2026-11-29: shorter menu in groups. Profile (photo), help («?») and plan (inside
                Settings) are one tap away elsewhere, so they are not repeated here. */}
            <div className="absolute right-0 top-10 z-20 max-h-[80vh] w-60 overflow-y-auto rounded-xl border border-slate-200 bg-white text-sm shadow-lg">
              {menuGroups.map((g) => (
                <div key={g.title} className="border-b border-slate-100 py-1">
                  <p className="px-4 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">{g.title}</p>
                  {g.links.map((l) => (
                    <Link key={l.href} href={l.href} className="flex items-center gap-3 px-4 py-2.5">
                      <Icon name={l.icon} className="h-5 w-5 text-slate-500" />
                      <span className="flex-1">{l.label}</span>
                      {!!l.badge && <span className="rounded-full bg-red-600 px-1.5 text-xs font-bold text-white">{l.badge}</span>}
                    </Link>
                  ))}
                </div>
              ))}
              {/* Only matters on a computer: on a phone the screen is narrow anyway. */}
              {isAdmin && (
                <div className="hidden border-b border-slate-100 py-1 [@media(width>=30rem)]:block">
                  <ViewToggle wide={false} className="flex w-full items-center gap-3 px-4 py-2.5 text-left" />
                </div>
              )}
              {/* A guest who signs out loses everything: «Save account» instead of «Sign out». */}
              {guest ? (
                <Link href="/dashboard/save-account" className="flex w-full items-center gap-3 px-4 py-3 font-semibold text-orange-700">
                  <Icon name="user" className="h-5 w-5" />
                  {g.save}
                </Link>
              ) : (
                <form action={signOut}>
                  <button className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-600">
                    <Icon name="logout" className="h-5 w-5" />
                    {t.signOut}
                  </button>
                </form>
              )}
            </div>
          </AutoCloseMenu>
        </header>
        {demo ? <DemoBanner d={getDemoDict(lang)} /> : guest && <GuestBanner lang={lang} createdAt={user.created_at} />}
        {children}
      </div>

      {/* The worker's digital employee, always one tap away in the bottom-right corner. */}
      {!STAFF_PAUSED && <StaffFab face={faceUrl(staffOf(profile as Parameters<typeof staffOf>[0]).face)} label={getStaffDict(lang).nav} />}
      <BottomNav items={items.filter((i) => !["/dashboard/profile", "/dashboard/materials", "/dashboard/accountant", "/dashboard/moderation", "/dashboard/analytics", "/dashboard/helpers", "/dashboard/staff"].includes(i.href))} />
    </div>
  );
}
