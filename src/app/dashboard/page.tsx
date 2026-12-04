import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Sticker, type StickerName } from "@/components/Sticker";
import { Mascot } from "@/components/Mascot";
import { WhatsNew } from "@/components/WhatsNew";
import { WHATS_NEW_COOKIE, WHATS_NEW_VERSION } from "@/lib/whats-new";
import { getHelp, type GuideId } from "@/lib/help";
import { SubmitButton } from "@/components/SubmitButton";
import { hideFeedItem } from "@/app/feed-actions";
import { getTripsDict } from "@/lib/trips-i18n";
import { getHomeDict } from "@/lib/home-i18n";
import { fill, getFeedDict } from "@/lib/feed-i18n";
import { feedText, timeAgo, tradeLabel } from "@/lib/feed";
import { FIT_SCORE, loadFeed, newFittingCount, type ScoredFeedItem } from "@/lib/feed-server";
import { docStatus, type DocumentRow } from "@/lib/documents";
import { invoiceTotals, type Invoice } from "@/lib/invoices";
import { euro, type Order } from "@/lib/orders";
import { addDays, dutchToday, type Quote } from "@/lib/quotes";
import { daysSince } from "@/lib/quotes-i18n";
import type { Lang } from "@/lib/i18n";
import { redirect } from "next/navigation";
import { completeness, withDefaults, type WorkerProfile } from "@/lib/worker-profile";
import { getWorkerDict } from "@/lib/worker-profile-text";
import { loadWorkspace } from "@/lib/workspace";
import { FirmsHomeBlock } from "@/components/FirmsHomeBlock";
import { getFirmAboutDict } from "@/lib/firm-about-i18n";
import { loadNearFirms } from "@/lib/firms";
import { getFirmOfferDict } from "@/lib/firm-offer-i18n";
import { daysBetween, recentQuarters, vatDeadline } from "@/lib/accountant";
import { getAccountantDict } from "@/lib/accountant-i18n";
import { cookies } from "next/headers";
import { DailyQuote } from "@/components/DailyQuote";
import { AutoCloseMenu } from "@/components/AutoCloseMenu";
import { StaffHomeCard } from "@/components/StaffHomeCard";
import { STAFF_PAUSED } from "@/lib/staff";
import { planOf } from "@/lib/plans";
import { getPricingDict } from "@/lib/pricing-i18n";
import { faceUrl, staffOf } from "@/lib/staff";
import { getStaffFeedDict } from "@/lib/staff-i18n";
import { getStaffLanding } from "@/lib/staff-landing-i18n";
import { getQuoteLabels, QUOTE_COOKIE, quoteOfDay } from "@/lib/daily-quotes";

const LOCALES: Record<Lang, string> = { ru: "ru-RU", uk: "uk-UA", pl: "pl-PL", ro: "ro-RO", tr: "tr-TR", en: "en-GB", nl: "nl-NL" };

const card = "h-card p-4 sm:p-5";

// Real jobs before signals (permits, tenders).
const KIND_ORDER: ScoredFeedItem["kind"][] = ["private", "business", "permit", "tender"];

// Style «Каска»: line icons instead of emoji; tone colours the icon tile (attention, done, neutral).
type Todo = { key: string; icon: IconName; sticker?: StickerName; text: string; href: string; button: string; warn?: boolean; ok?: boolean };

// Home: jobs for you and what needs doing today, then the rest of the work.
export default async function Home() {
  const { supabase, user, profile, lang, t } = await loadWorkspace();
  const worker = withDefaults(profile as unknown as Partial<WorkerProfile>);
  // First visit after sign-up: the four profile questions (they can be skipped).
  if (!worker.onboarded_at) redirect("/dashboard/onboarding");
  // Name and phone are required; older accounts are asked for them once.
  // Guests are not asked for name and phone first (Nasim 2026-12-02: no registration up front).
  if (!user.is_anonymous && (!profile.full_name?.trim() || !profile.phone?.trim())) redirect("/dashboard/onboarding?step=0&edit=1&must=1");

  const nearPromise = loadNearFirms(supabase, profile);
  // Speed (2026-11-29): the smaller home blocks (trips, hours, accountant, «Фраза дня») are asked
  // at the same time as the main data instead of one after another.
  const today = dutchToday();
  const monthStart = `${today.slice(0, 8)}01`;
  const tripsPromise =
    Number(today.slice(8)) <= 7
      ? Promise.all([
          supabase.from("trips").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("day", addDays(-60)),
          supabase.from("odometer_readings").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("read_on", monthStart),
        ])
      : null;
  const monday = addDays(-((new Date(`${today}T12:00:00Z`).getUTCDay() + 6) % 7));
  const hoursPromise = Promise.all([
    supabase.from("orders").select("id, title").eq("user_id", user.id).eq("status", "open").order("created_at", { ascending: false }).limit(30),
    supabase.from("order_hours").select("order_id, work_date, hours").eq("user_id", user.id).gte("work_date", addDays(-28, new Date(`${monday}T12:00:00Z`))),
  ]);
  const prevQuarter = recentQuarters(today)[2]!;
  const vatDue = vatDeadline(prevQuarter);
  const vatLeft = daysBetween(today, vatDue);
  const accountantPromise = Promise.all([
    supabase.from("accountant_questions").select("id", { count: "exact", head: true }).eq("user_id", user.id).is("answered_at", null),
    vatLeft >= 0 && vatLeft <= 21
      ? Promise.all([
          supabase.from("accountant_shares").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("quarter", prevQuarter.key),
          supabase.from("invoices").select("id", { count: "exact", head: true }).eq("user_id", user.id).neq("status", "draft").gte("invoice_date", prevQuarter.start).lt("invoice_date", prevQuarter.end),
        ])
      : Promise.resolve(null),
  ]);
  const cookieStore = await cookies();
  const quoteHidden = cookieStore.get(QUOTE_COOKIE)?.value === today;
  const likesPromise = quoteHidden
    ? Promise.resolve([{ data: null }, { data: 0 }] as const)
    : Promise.all([
        supabase.from("quote_likes").select("day").eq("user_id", user.id).eq("day", today).maybeSingle(),
        supabase.rpc("quote_like_count", { p_day: today }),
      ]);
  const extra = profile as typeof profile & { feed_seen_at?: string | null; telegram_chat_id?: number | null };
  const [{ data: quoteRows }, { data: invoiceRows }, { data: docs }, { data: current }, feed, { count: pushCount }, { count: worksCount }] =
    await Promise.all([
      supabase
        .from("quotes")
        .select("id, status, title, client_name, lines, updated_at, accepted_at, sent_at, viewed_at")
        .eq("user_id", user.id)
        .returns<(Pick<Quote, "id" | "status" | "title" | "client_name" | "lines" | "updated_at" | "accepted_at"> & { sent_at: string | null; viewed_at: string | null })[]>(),
      supabase
        .from("invoices")
        .select("id, number, status, lines, vat_mode, due_date, quote_id, client_name, paid_at")
        .eq("user_id", user.id)
        .returns<Pick<Invoice, "id" | "number" | "status" | "lines" | "vat_mode" | "due_date" | "quote_id" | "client_name" | "paid_at">[]>(),
      supabase.from("documents").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).returns<DocumentRow[]>(),
      profile.current_order_id
        ? supabase.from("orders").select("*").eq("id", profile.current_order_id).maybeSingle<Order>()
        : Promise.resolve({ data: null }),
      loadFeed(supabase, user.id, profile).catch(() => null),
      supabase.from("push_subscriptions").select("endpoint", { count: "exact", head: true }).eq("user_id", user.id),
      supabase.from("works").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    ]);
  const feedDict = getFeedDict(lang);
  const h = getHomeDict(lang);

  const quotes = quoteRows ?? [];
  const invoices = invoiceRows ?? [];
  const unpaid = invoices.filter((i) => i.status === "sent");
  const overdue = unpaid.filter((i) => i.due_date && i.due_date < today);
  const firstName = profile.full_name?.split(" ")[0];
  const w = getWorkerDict(lang);
  const filled = completeness(worker, (docs ?? []).filter((d) => d.doc_type === "kvk_extract"), worksCount ?? 0).percent;

  // Jobs for you: the two best fitting jobs the worker has not hidden or taken yet.
  const feedItems = feed?.items ?? [];
  const newJobs = newFittingCount(feedItems, extra.feed_seen_at);
  const topJobs = feedItems
    .filter((i) => i.score >= FIT_SCORE && !i.action)
    .sort(
      (a, b) =>
        KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) ||
        b.added_at.localeCompare(a.added_at) ||
        (a.distance ?? Infinity) - (b.distance ?? Infinity),
    )
    .slice(0, 2);

  // To do: built from quotes, invoices and documents, most urgent first.
  const clientOf = (name: string | null) => name?.trim() || h.client;
  const invoicedQuotes = new Set(invoices.map((i) => i.quote_id).filter(Boolean));
  const todos: Todo[] = [];
  for (const i of overdue) {
    todos.push({
      key: `inv-${i.id}`,
      icon: "alert",
      text: fill(h.todoOverdue, { number: i.number, n: daysSince(`${i.due_date}T12:00:00`), sum: euro(invoiceTotals(i.lines, i.vat_mode).incl) }),
      href: `/dashboard/invoices/${i.id}`,
      button: h.todoRemind,
      warn: true,
    });
  }
  for (const q of quotes) {
    if (q.status === "accepted" && !invoicedQuotes.has(q.id) && q.accepted_at && daysSince(q.accepted_at) <= 60) {
      todos.push({ key: `acc-${q.id}`, icon: "check", sticker: "akkoord", ok: true, text: fill(h.todoAccepted, { client: clientOf(q.client_name) }), href: `/dashboard/quotes/${q.id}`, button: h.todoInvoice });
    }
  }
  for (const q of quotes) {
    const days = q.status === "sent" ? daysSince(q.sent_at ?? q.updated_at) : 0;
    if (days >= 3 && days <= 30) {
      todos.push({
        key: `quote-${q.id}`,
        icon: "quote",
        text: fill(q.viewed_at ? h.todoViewed : h.todoSent, { client: clientOf(q.client_name), n: days }),
        href: `/dashboard/quotes/${q.id}`,
        button: h.todoRemind,
      });
    }
  }
  // Only the newest document of each kind counts: a renewed one replaces the old.
  const seenTypes = new Set<string>();
  for (const d of docs ?? []) {
    if (d.doc_type === "other" || seenTypes.has(d.doc_type)) continue;
    seenTypes.add(d.doc_type);
    const status = docStatus(d);
    if (status === "valid") continue;
    const doc = t[`docType_${d.doc_type}` as keyof typeof t] as string;
    const date = d.expires_on ? new Date(d.expires_on).toLocaleDateString(lang, { day: "numeric", month: "short" }) : "";
    todos.push({
      key: `doc-${d.id}`,
      icon: "passport",
      sticker: "expiring",
      text: status === "kvk_old" ? h.todoKvkOld : fill(status === "expired" ? h.todoExpired : h.todoExpires, { doc, date }),
      href: "/dashboard/passport",
      button: h.todoRenew,
      warn: status === "expired",
    });
  }

  // Trips: early in the month, ask for the odometer reading (only builders who log trips).
  if (tripsPromise) {
    const [{ count: tripCount }, { count: odoCount }] = await tripsPromise;
    if (tripCount && !odoCount) {
      todos.push({ key: "odometer", icon: "car", text: getTripsDict(lang).todoOdo, href: "/dashboard/trips", button: h.open });
    }
  }

  // Hours (Nasim 2026-11-08): log today's hours from home. Open orders, the current one first, then
  // the ones with hours lately; at the end of the week a to-do if a job with recent hours has none yet.
  const [{ data: openOrders }, { data: recentHours }] = await hoursPromise;
  const lastWorked = new Map<string, string>();
  for (const r of recentHours ?? []) if ((lastWorked.get(r.order_id) ?? "") < r.work_date) lastWorked.set(r.order_id, r.work_date);
  const hourOrders = (openOrders ?? [])
    .map((o) => ({ ...o, rank: o.id === current?.id ? "9" : (lastWorked.get(o.id) ?? "") }))
    .sort((a, b) => b.rank.localeCompare(a.rank))
    .slice(0, 12);
  if (new Date(`${today}T12:00:00Z`).getUTCDay() % 6 === 0 || new Date(`${today}T12:00:00Z`).getUTCDay() === 5) {
    const missing = hourOrders.find((o) => lastWorked.has(o.id) && lastWorked.get(o.id)! < monday);
    if (missing) {
      todos.push({ key: `hours-${missing.id}`, icon: "clock", text: fill(h.todoHours, { title: missing.title }), href: `/dashboard/orders/${missing.id}?tab=hours`, button: h.todoHoursBtn });
    }
  }

  // Accountant: unanswered questions, and the btw deadline of the last quarter (3 weeks before).
  {
    const ac = getAccountantDict(lang);
    const prev = prevQuarter;
    const deadline = vatDue;
    const left = vatLeft;
    const [{ count: openQuestions }, due] = await accountantPromise;
    if (openQuestions) {
      todos.unshift({ key: "acc-questions", icon: "help", text: `${ac.questionsTitle.replace(/^❓\s*/, "")} · ${openQuestions}`, href: "/dashboard/accountant#vragen", button: ac.send, warn: true });
    }
    if (due && !due[0].count && due[1].count) {
      const date = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${deadline}T00:00:00Z`));
      todos.push({ key: "acc-deadline", icon: "folder", text: fill(ac.reminder, { q: `Q${prev.q} ${prev.year}`, date }), href: `/dashboard/accountant?q=${prev.key}`, button: ac.reminderButton, warn: left <= 7 });
    }
  }

  // First steps for newcomers: shown until all five are done.
  const hasDoc = (type: string) => (docs ?? []).some((d) => d.doc_type === type);
  const steps: { label: string; done: boolean; href: string; guide: GuideId }[] = [
    { label: h.stepName, done: true, href: "/dashboard/onboarding?step=0&edit=1&back=settings", guide: "profile" },
    { label: h.stepTrades, done: worker.trades.length > 0 && !!(worker.city || profile.city), href: "/dashboard/settings#feed", guide: "feed" },
    { label: h.stepNotify, done: (pushCount ?? 0) > 0 || !!extra.telegram_chat_id, href: "/dashboard/settings#notify", guide: "notify" },
    { label: h.stepDocs, done: hasDoc("kvk_extract") && hasDoc("vca"), href: "/dashboard/passport", guide: "passport" },
    { label: h.stepQuote, done: quotes.length > 0, href: "/dashboard/quotes/new", guide: "quotes" },
  ];
  const help = getHelp(lang).ui;
  const stepsDone = steps.filter((s) => s.done).length;
  const nextStep = steps.find((s) => !s.done);

  // Nasim 2026-11-29: one «Нужно сделать» list instead of separate blocks. Today's hours (the current
  // order first) and an unfinished profile become to-dos; urgent ones stay on top.
  const hoursToday = (recentHours ?? []).some((r) => r.work_date === today);
  if (hourOrders.length > 0 && !hoursToday) {
    todos.push({ key: "hours-today", icon: "clock", text: `${h.hoursTitle}: ${hourOrders[0].title}`, href: `/dashboard/orders/${hourOrders[0].id}?tab=hours`, button: h.hoursSave });
  }
  if (!nextStep && filled < 100) {
    todos.push({ key: "profile", icon: "user", text: w.homeNudge.replace("{p}", String(filled)), href: "/dashboard/profile", button: w.homeNudgeButton });
  }
  const todoRank = (x: Todo) => (x.warn ? 0 : x.key === "hours-today" ? 1 : x.key === "profile" ? 3 : 2);
  todos.sort((a, b) => todoRank(a) - todoRank(b));
  const TODOS_SHOWN = 3;

  // Money: paid this month, waiting for payment, open in sent quotes.
  const month = today.slice(0, 7);
  const earned = invoices
    .filter((i) => i.status === "paid" && (i.paid_at ?? "").slice(0, 7) === month)
    .reduce((sum, i) => sum + invoiceTotals(i.lines, i.vat_mode).incl, 0);
  const waitingSum = unpaid.reduce((s, i) => s + invoiceTotals(i.lines, i.vat_mode).incl, 0);

  const actions: { href: string; label: string; icon: IconName }[] = [
    { href: "/dashboard/quotes/new", label: h.actQuote, icon: "quote" },
    { href: "/dashboard/invoices", label: h.actInvoice, icon: "invoice" },
    { href: current ? `/dashboard/orders/${current.id}?tab=docs#receipt` : "/dashboard/orders?receipt=1#receipt", label: h.actReceipt, icon: "camera" },
    { href: "/dashboard/orders", label: h.actOrder, icon: "orders" },
    ...(hourOrders.length > 0 ? [{ href: `/dashboard/orders/${hourOrders[0].id}?tab=hours`, label: h.actHours, icon: "plus" as IconName }] : []),
  ];


  // «Фраза дня»: unless the builder closed it today.

  // «Что нового»: for accounts made before the update, for 14 days, until «Понятно».
  const showWhatsNew =
    (user.created_at ?? "") < WHATS_NEW_VERSION &&
    today < addDays(14, new Date(`${WHATS_NEW_VERSION}T12:00:00Z`)) &&
    cookieStore.get(WHATS_NEW_COOKIE)?.value !== WHATS_NEW_VERSION;
  const [{ data: myLike }, { data: likeCount }] = await likesPromise;
  const quoteDayLabel = new Intl.DateTimeFormat(LOCALES[lang], { weekday: "short", day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${today}T12:00:00Z`),
  );

  const near = await nearPromise;
  const planProfile = profile as typeof profile & { plan?: string | null; plan_until?: string | null; trial_started_at?: string | null };
  const plan = planOf(planProfile);
  const staff = staffOf(profile as Parameters<typeof staffOf>[0]);
  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6">
      <div>
        <h1 className="text-[26px] font-extrabold tracking-tight">{firstName ? t.homeHello.replace("{name}", firstName) : t.navHome}</h1>
      </div>

      {!quoteHidden && (
        <DailyQuote
          day={today}
          dayLabel={quoteDayLabel}
          text={quoteOfDay(today, lang).text}
          labels={getQuoteLabels(lang)}
          liked={!!myLike}
          count={(likeCount as number | null) ?? 0}
        />
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <section className={card}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">{h.jobsTitle}</h2>
            {newJobs > 0 && (
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-sm font-bold text-white">{fill(h.jobsNew, { n: newJobs })}</span>
            )}
          </div>
          {topJobs.length === 0 ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Sticker name="noJobs" size={72} />
                <p className="text-base text-muted">{h.jobsEmpty}</p>
              </div>
              <Link href="/dashboard/settings#feed" className="btn-soft">
                {h.jobsSetup}
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {topJobs.map((job) => (
                <JobRow key={job.id} job={job} lang={lang} h={h} lockedTitle={fill(feedDict.lockedTitle, { city: job.city ?? "—" })} />
              ))}
            </ul>
          )}
          <Link href="/dashboard/leads/feed" className="mt-3 flex items-center justify-center gap-1 text-base font-bold text-brand-deep hover:underline">
            {h.jobsAll} <Icon name="chevron" className="h-4 w-4" />
          </Link>
        </section>

        <section className={card}>
          <h2 className="mb-1 text-lg font-bold">{h.todoTitle}</h2>
          {todos.length === 0 ? (
            <p className="flex items-center gap-3 py-2 text-base text-muted"><Sticker name="allDone" size={72} />{h.todoEmpty}</p>
          ) : (
            <>
              <TodoList items={todos.slice(0, TODOS_SHOWN)} />
              {todos.length > TODOS_SHOWN && (
                <details className="group">
                  <summary className="cursor-pointer list-none pt-2 text-center text-base font-bold text-brand-deep group-open:hidden [&::-webkit-details-marker]:hidden">
                    {fill(h.todoMore, { n: todos.length - TODOS_SHOWN })} ↓
                  </summary>
                  <div className="border-t border-line">
                    <TodoList items={todos.slice(TODOS_SHOWN)} />
                  </div>
                </details>
              )}
            </>
          )}
        </section>
      </div>

      {/* Nasim 2026-11-29: jobs and to-dos first; first steps and «Что нового» come after them. */}
      {showWhatsNew && (
        <WhatsNew
          items={[
            { icon: "invoice", text: help.wnInvoices, href: "/dashboard/invoices" },
            { icon: "folder", text: help.wnAccountant, href: "/dashboard/accountant" },
            { icon: "car", text: help.wnTrips, href: "/dashboard/trips" },
            { icon: "help", text: help.wnHelp, href: "/dashboard/help" },
          ]}
          t={{ title: help.wnTitle, intro: help.wnIntro, ok: help.wnOk, all: help.wnAll }}
        />
      )}

      {nextStep ? (
        <section className="rounded-2xl border border-brand/20 bg-brand-soft p-4">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-bold">{h.stepsTitle}</h2>
            <span className="text-sm font-bold text-brand-deep">{fill(h.stepsDone, { n: stepsDone, total: steps.length })}</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-white">
            <div className="h-2 rounded-full bg-brand" style={{ width: `${(stepsDone / steps.length) * 100}%` }} />
          </div>
          {/* The helper builder: says hello, then where the builder is, and leads to the next step. */}
          <div className="mt-3 flex items-start gap-3">
            <Mascot size={84} className="shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="relative rounded-2xl rounded-tl-sm bg-white p-3 text-base text-ink shadow-sm">
                {stepsDone <= 1 ? help.mascotHello : fill(help.mascotNext, { n: stepsDone, total: steps.length, step: nextStep.label })}
              </p>
              <Link href={nextStep.href} className="btn-main mt-2 w-full">
                {help.together}
              </Link>
            </div>
          </div>
          <ol className="mt-3 space-y-1.5">
            {steps.map((s) => (
              <li key={s.label} className="flex items-center gap-1">
                <Link href={s.href} className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-1 py-1 hover:bg-white/70">
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                      s.done ? "bg-ok text-white" : "border-2 border-brand/50 bg-white text-brand"
                    }`}
                  >
                    {s.done ? <Icon name="check" className="h-4 w-4" /> : ""}
                  </span>
                  <span className={`min-w-0 flex-1 text-base ${s.done ? "text-muted line-through" : "font-semibold text-ink"}`}>{s.label}</span>
                  {s === nextStep && (
                    <span className="shrink-0 rounded-xl bg-brand px-3 py-1.5 text-sm font-bold text-white">{h.stepDo}</span>
                  )}
                </Link>
                {!s.done && (
                  <Link href={`/dashboard/help/${s.guide}`} className="shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-brand-deep underline">
                    {help.stepHow}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {/* Money in one line: waiting for payment and earned this month. */}
      <Link href="/dashboard/invoices" className="h-card flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3.5 text-base hover:border-brand/40">
        <span>
          <span className="text-muted">{h.waiting}</span> <b className="whitespace-nowrap">{euro(waitingSum)}</b>
          {overdue.length > 0 && <span className="ml-1 text-sm font-semibold text-warn">· {t.homeOverdue.replace("{n}", String(overdue.length))}</span>}
        </span>
        <span>
          <span className="text-muted">{h.earned}</span> <b className="whitespace-nowrap text-ok">{euro(earned)}</b>
        </span>
      </Link>

      {/* One «＋ Создать» button instead of four: quote, invoice, receipt, job, hours. */}
      <AutoCloseMenu className="relative">
        <summary className="btn-main w-full cursor-pointer list-none [&::-webkit-details-marker]:hidden">
          <Icon name="plus" className="h-5 w-5" />
          {h.create}
        </summary>
        <div className="absolute inset-x-0 top-full z-20 mt-2 grid grid-cols-2 gap-2 rounded-2xl border border-line bg-white p-2 shadow-lg sm:grid-cols-5">
          {actions.map((a) => (
            <Link key={a.label} href={a.href} className="flex items-center gap-2 rounded-xl px-3 py-3 text-base font-semibold text-ink hover:bg-brand-soft">
              <Icon name={a.icon} className="h-5 w-5 text-brand" />
              {a.label}
            </Link>
          ))}
        </div>
      </AutoCloseMenu>

      {near.known && near.firms.length > 0 && <FirmsHomeBlock firms={near.firms} offers={near.offers} o={getFirmOfferDict(lang)} about={getFirmAboutDict(lang).button} />}

      {!STAFF_PAUSED && <StaffHomeCard
        s={getStaffLanding(lang)}
        f={getStaffFeedDict(lang)}
        face={faceUrl(staff.face)}
        name={staff.name}
        ultra={plan === "ultra"}
        canTrial={plan === "free" && !planProfile.trial_started_at}
        plansLabel={getPricingDict(lang).nav}
      />}
    </main>
  );
}

// One job in «Jobs for you»: a locked card (free plan, first 24 hours) shows only city and trades.
function JobRow({ job, lang, h, lockedTitle }: { job: ScoredFeedItem; lang: Lang; h: ReturnType<typeof getHomeDict>; lockedTitle: string }) {
  const { title } = feedText(job, lang);
  const where = [job.city, job.distance !== null ? fill(h.km, { n: job.distance }) : null].filter(Boolean).join(" · ");
  const rest = [job.trades.map((tr) => tradeLabel(tr, lang)).join(", "), timeAgo(job.added_at, lang)].filter(Boolean).join(" · ");
  return (
    <li className="rounded-2xl border border-line p-3.5">
      {where && (
        <p className="flex items-center gap-1.5 text-sm font-bold text-brand">
          <Icon name="pin" className="h-4 w-4" />
          {where}
        </p>
      )}
      <p className="mt-1 text-[17px] font-bold leading-snug">{job.locked ? lockedTitle : title}</p>
      {rest && <p className="mt-0.5 text-sm text-muted">{rest}</p>}
      <div className="mt-3 flex gap-2">
        <Link href={`/dashboard/leads/feed#job-${job.id}`} className="btn-main flex-1 py-3">
          {h.open}
        </Link>
        <form action={hideFeedItem.bind(null, job.id, "")}>
          <SubmitButton className="btn-line h-full px-3.5 text-muted">
            <Icon name="close" className="h-4 w-4" />
            {h.hide}
          </SubmitButton>
        </form>
      </div>
    </li>
  );
}

// Rows of «Нужно сделать»: what, and one button to do it.
function TodoList({ items }: { items: Todo[] }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((todo) => (
        <li key={todo.key} className="flex items-center gap-3 py-3">
          {todo.sticker ? (
            <Sticker name={todo.sticker} size={40} className="rounded-xl" />
          ) : (
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
              todo.warn ? "bg-warn-soft text-warn" : todo.ok ? "bg-ok-soft text-ok" : "bg-sand text-ink"
            }`}
            aria-hidden
          >
            <Icon name={todo.icon} className="h-5 w-5" />
          </span>
          )}
          <p className={`min-w-0 flex-1 text-base leading-snug ${todo.warn ? "font-semibold text-ink" : "text-ink"}`}>{todo.text}</p>
          <Link href={todo.href} className="btn-soft shrink-0">
            {todo.button}
          </Link>
        </li>
      ))}
    </ul>
  );
}
