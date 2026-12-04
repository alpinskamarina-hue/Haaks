import Link from "next/link";
import { notFound } from "next/navigation";
import { setCurrentOrder, setOrderStatus } from "@/app/orders-actions";
import { ReceiptCard } from "@/components/ReceiptCard";
import { InvoiceStatusBadge } from "@/components/InvoiceStatusBadge";
import { QuoteStatusBadge } from "@/components/QuoteStatusBadge";
import { ReceiptUpload } from "@/components/ReceiptUpload";
import { invoiceTotals, type Invoice } from "@/lib/invoices";
import { claudeEnabled } from "@/lib/env";
import { euro, type Order, type Receipt } from "@/lib/orders";
import { quoteTotals, type Quote } from "@/lib/quotes";
import { createMaterialList } from "@/app/materials-actions";
import { SubmitButton } from "@/components/SubmitButton";
import { listTotal, STATUS_COLOR, type MaterialList } from "@/lib/materials";
import { getMaterialsDict } from "@/lib/materials-i18n";
import { loadWorkspace, signedUrls } from "@/lib/workspace";
import { getWorksDict } from "@/lib/works-i18n";
import { getReviewsDict } from "@/lib/reviews-i18n";
import { requestReview } from "@/app/reviews-actions";
import { NextStepLink, StageLine } from "@/components/ProjectBits";
import { projectEvents, summarize } from "@/lib/project";
import { fillP, getProjectDict } from "@/lib/project-i18n";
import { loadProjectParts } from "@/lib/project-server";
import { OrderPhotos, type OrderPhoto } from "@/components/OrderPhotos";
import { addOrderNote, deleteOrderNote } from "@/app/project-actions";
import { addHours, deleteHours, invoiceFixedPrice, invoiceFromHours, sendHoursForApproval, setOrderFixedPrice, setOrderRate } from "@/app/hours-actions";
import { SendHours } from "@/components/SendHours";
import { siteUrl } from "@/lib/lang";
import { groupByWeek, hoursMessage, isoWeek, type HourApproval, type HourRow } from "@/lib/hours";
import { getHoursDict } from "@/lib/hours-i18n";
import { dutchToday } from "@/lib/quotes";
import { Icon } from "@/components/icons";

const LOCALES = { pl: "pl-PL", ro: "ro-RO", uk: "uk-UA", ru: "ru-RU", tr: "tr-TR", en: "en-GB", nl: "nl-NL" } as const;

const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
const TABS = ["overview", "money", "hours", "docs", "materials", "photos", "notes"] as const;
type Tab = (typeof TABS)[number];
type PhotoRow = { id: string; kind: OrderPhoto["kind"]; path: string; created_at: string };
type NoteRow = { id: string; body: string; created_at: string };

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ review?: string; tab?: string; kind?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const reviewError = sp.review;
  const tab: Tab = TABS.includes(sp.tab as Tab) ? (sp.tab as Tab) : "overview";
  const { supabase, user, profile, lang, t } = await loadWorkspace();
  const m = getMaterialsDict(lang);

  const [{ data: order }, { data: openRows }, { data: receiptRows }, { data: quoteRows }, { data: invoiceRows }] = await Promise.all([
    supabase.from("orders").select("*").eq("id", id).maybeSingle<Order>(),
    supabase
      .from("orders")
      .select("id, title")
      .eq("user_id", user.id)
      .eq("status", "open")
      .order("created_at", { ascending: false }),
    supabase
      .from("receipts")
      .select("*")
      .eq("order_id", id)
      .order("purchased_on", { ascending: false, nullsFirst: true })
      .returns<Receipt[]>(),
    supabase
      .from("quotes")
      .select("*")
      .eq("order_id", id)
      .order("created_at", { ascending: false })
      .returns<Quote[]>(),
    supabase
      .from("invoices")
      .select("*")
      .eq("order_id", id)
      .order("invoice_date", { ascending: false })
      .returns<Invoice[]>(),
  ]);
  if (!order) notFound();
  const wk = getWorksDict(lang);
  const { data: work } = await supabase.from("works").select("id").eq("order_id", id).limit(1).maybeSingle<{ id: string }>();
  const rv = getReviewsDict(lang);
  const { data: reviewRow } = await supabase.from("reviews").select("id, status").eq("order_id", id).limit(1).maybeSingle<{ id: string; status: string }>();
  const { data: materialRows } = await supabase
    .from("material_lists")
    .select("*")
    .eq("order_id", id)
    .order("created_at", { ascending: false })
    .returns<MaterialList[]>();
  const [{ data: photoRows }, { data: noteRows }, { data: hourRows }, { data: approvalRows }] = await Promise.all([
    supabase.from("order_photos").select("id, kind, path, created_at").eq("order_id", id).order("created_at", { ascending: false }).returns<PhotoRow[]>(),
    supabase.from("order_notes").select("id, body, created_at").eq("order_id", id).order("created_at", { ascending: false }).returns<NoteRow[]>(),
    supabase.from("order_hours").select("id, work_date, hours, note, invoice_id, approval_id").eq("order_id", id).returns<HourRow[]>(),
    supabase
      .from("hour_approvals")
      .select("id, token, date_from, date_to, hours, status, decided_name, comment, viewed_at, decided_at")
      .eq("order_id", id)
      .order("created_at", { ascending: false })
      .returns<HourApproval[]>(),
  ]);
  const approvals = approvalRows ?? [];
  const site = tab === "hours" ? await siteUrl() : "";
  const weekKey = (d: string) => {
    const w = isoWeek(d);
    return `${w.year}-${w.week}`;
  };
  const plusDays = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
  const hourList = hourRows ?? [];
  const hw = getHoursDict(lang);
  const rate = order.hourly_rate ?? (Number(profile.hourly_rate) || null);
  const openHours = Math.round(hourList.filter((r) => !r.invoice_id).reduce((x, r) => x + Number(r.hours), 0) * 100) / 100;
  const hourWeeks = groupByWeek(hourList);
  const fmtH = (n: number) => new Intl.NumberFormat(LOCALES[lang]).format(n);
  const photos = photoRows ?? [];
  const notes = noteRows ?? [];

  const receipts = receiptRows ?? [];
  const p = getProjectDict(lang);
  const parts = await loadProjectParts(supabase, user.id, order.id);
  const partsOf = {
    order,
    quotes: parts.quotes.get(order.id) ?? [],
    invoices: parts.invoices.get(order.id) ?? [],
    receipts,
    trips: parts.trips.get(order.id) ?? [],
  };
  const s = summarize({ ...partsOf, hasReview: Boolean(reviewRow), hasWork: Boolean(work) });
  const kindLabel = (k: string) => (k === "before" ? p.kindBefore : k === "after" ? p.kindAfter : p.kindDuring);
  const events = projectEvents({ ...partsOf, euro, photos, notes, kindLabel });
  const evText = (key: string, vars: Record<string, string>) =>
    fillP(key === "evPhotos" ? p.evPhotos : key === "evNote" ? p.evNote : (p.ev as Record<string, string>)[key] ?? "", vars);
  const fmtDate = (d: string) =>
    new Intl.DateTimeFormat(LOCALES[lang], { day: "numeric", month: "short", timeZone: d.length > 10 ? "Europe/Amsterdam" : "UTC" }).format(
      new Date(d.length > 10 ? d : `${d}T00:00:00Z`),
    );
  const urls = tab === "docs" ? await signedUrls(supabase, receipts.map((r) => r.file_path)) : new Map<string, string>();
  const photoUrls = tab === "photos" ? await signedUrls(supabase, photos.map((x) => x.path)) : new Map<string, string>();
  const trips = partsOf.trips;
  const sentInv = (invoiceRows ?? []).filter((i) => i.status !== "draft");
  const incl = (i: Invoice) => invoiceTotals(i.lines, i.vat_mode).incl;
  const paidIncl = sentInv.filter((i) => i.status === "paid").reduce((x, i) => x + incl(i), 0);
  const openIncl = sentInv.filter((i) => i.status === "sent").reduce((x, i) => x + incl(i), 0);
  const tabLabel: Record<Tab, string> = { overview: p.tabOverview, money: p.tabMoney, hours: hw.tab, docs: p.tabDocs, materials: p.tabMaterials, photos: p.tabPhotos, notes: p.tabNotes };
  const tabCount: Record<Tab, number> = {
    overview: 0,
    money: 0,
    hours: hourList.filter((r) => !r.invoice_id).length,
    docs: (quoteRows ?? []).length + (invoiceRows ?? []).length + receipts.length,
    materials: (materialRows ?? []).length,
    photos: photos.length,
    notes: notes.length,
  };
  const lastKind = photos[0]?.kind ?? (s.stage === "quote" || s.stage === "agreed" ? "before" : s.stage === "work" ? "during" : "after");
  const initialKind: OrderPhoto["kind"] = sp.kind === "before" || sp.kind === "during" || sp.kind === "after" ? sp.kind : lastKind;
  const moveTargets = [...(openRows ?? [])];
  if (!moveTargets.some((o) => o.id === order.id)) moveTargets.unshift({ id: order.id, title: order.title });
  const isCurrent = profile.current_order_id === order.id;

  return (
    <main className="mx-auto max-w-2xl space-y-4 px-4 py-6">
      <Link href="/dashboard/orders" className="text-sm text-slate-600 underline">
        ← {t.back}
      </Link>

      <section className={card}>
        <h1 className="text-2xl font-bold">{order.title}</h1>
        <p className="text-slate-600">{[order.client_name, order.address].filter(Boolean).join(" · ") || "—"}</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm font-semibold">
          {order.address ? (
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(order.address)}`}
              target="_blank"
              rel="noopener"
              className="flex flex-col items-center rounded-lg border border-slate-300 px-1 py-2"
            >
              <span className="text-lg"><Icon name="route" className="ic" /></span>{p.route}
            </a>
          ) : (
            <span className="flex flex-col items-center rounded-lg border border-slate-200 px-1 py-2 text-slate-300"><span className="text-lg"><Icon name="route" className="ic" /></span>{p.route}</span>
          )}
          <Link href={`/dashboard/quotes/new?order=${order.id}`} className="flex flex-col items-center rounded-lg border border-slate-300 px-1 py-2">
            <Icon name="edit" className="h-6 w-6" />{p.quote}
          </Link>
          <Link href={`/dashboard/invoices/new?order=${order.id}`} className="flex flex-col items-center rounded-lg border border-slate-300 px-1 py-2">
            <span className="text-lg"><Icon name="invoice" className="ic" /></span>{p.invoice}
          </Link>
        </div>
        <StageLine stage={s.stage} p={p} />
      </section>

      <nav className="grid grid-cols-4 gap-1 rounded-2xl bg-slate-200/70 p-1 text-center text-xs font-semibold">
        {TABS.map((k) => (
          <Link
            key={k}
            href={`?tab=${k}`}
            scroll={false}
            className={`whitespace-nowrap rounded-xl px-1 py-2 ${k === tab ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"}`}
          >
            {tabLabel[k]}
            {tabCount[k] > 0 && <span className="ml-0.5 text-xs text-orange-600">{tabCount[k]}</span>}
          </Link>
        ))}
      </nav>

      {tab === "overview" && (
        <>
          <section className={card}>
            <Link href="?tab=money" scroll={false} className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-600">
                {s.earned !== null
                  ? p.mEarned
                  : s.price !== null
                    ? s.priceKind === "offered"
                      ? p.mOffered
                      : s.priceKind === "invoiced"
                        ? p.mInvoiced
                        : s.priceKind === "fixed"
                          ? p.mFixed
                          : p.mPrice
                    : p.mAll}
              </span>
              <span className={`text-lg font-bold ${s.earned !== null ? "text-green-700" : ""}`}>
                {s.earned !== null ? euro(s.earned) : s.price !== null ? euro(s.price) : ""} <span className="text-slate-400">›</span>
              </span>
            </Link>
            {s.next && <NextStepLink next={s.next} p={p} fmtDate={fmtDate} big />}
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              {order.status === "open" && !isCurrent && (
                <form action={setCurrentOrder.bind(null, order.id)}>
                  <button className="rounded-lg border border-slate-300 px-3 py-1.5">{t.makeCurrent}</button>
                </form>
              )}
              {isCurrent && <span className="rounded-full bg-green-100 px-3 py-1.5 font-medium text-green-800">{t.currentOrder}</span>}
              <form action={setOrderStatus.bind(null, order.id, order.status === "open" ? "closed" : "open")}>
                <button className="rounded-lg border border-slate-300 px-3 py-1.5">{order.status === "open" ? p.close : p.reopen}</button>
              </form>
            </div>
          </section>

          <section className={card}>
            <h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{p.history}</h2>
            <ul className="space-y-1.5 text-sm">
              {events.slice(0, 6).map((e, i) => (
                <li key={i} className="flex gap-3">
                  <span className="w-14 shrink-0 text-slate-400">{fmtDate(e.at)}</span>
                  <span>
                    <Icon name={e.icon} className="ic" />{" "}
                    {e.href ? (
                      <Link href={e.href} className="underline decoration-slate-300">
                        {evText(e.key, e.vars)}
                      </Link>
                    ) : (
                      evText(e.key, e.vars)
                    )}
                  </span>
                </li>
              ))}
            </ul>
            {events.length > 6 && (
              <details className="mt-1.5 text-sm">
                <summary className="cursor-pointer text-slate-500">{fillP(p.more, { n: events.length - 6 })}</summary>
                <ul className="mt-1.5 space-y-1.5">
                  {events.slice(6).map((e, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-14 shrink-0 text-slate-400">{fmtDate(e.at)}</span>
                      <span>
                        <Icon name={e.icon} className="ic" /> {evText(e.key, e.vars)}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>

          {(reviewRow ||
            order.status === "closed" ||
            (invoiceRows ?? []).some((i) => i.status !== "draft") ||
            (quoteRows ?? []).some((q) => q.status === "accepted")) && (
            <section id="review" className="scroll-mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              {reviewRow ? (
                <Link href={`/dashboard/reviews/${reviewRow.id}`} className="font-semibold text-amber-900 underline">
                  <Icon name="star" className="ic" /> {reviewRow.status === "requested" ? rv.open : rv.nav}
                </Link>
              ) : (
                <>
                  <p className="text-sm text-amber-900">{rv.askHint}</p>
                  <form action={requestReview} className="mt-2">
                    <input type="hidden" name="order" value={order.id} />
                    <button className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white [--icon-accent:#fff]"><Icon name="star" className="ic" /> {rv.ask}</button>
                  </form>
                </>
              )}
            </section>
          )}
          {reviewError && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{rv.notAllowed}</p>}

          {(order.status === "closed" || work) && (
            <section className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
              {work ? (
                <Link href={`/dashboard/works/${work.id}`} className="font-semibold text-orange-800 underline">
                  {wk.openWork}
                </Link>
              ) : (
                <>
                  <p className="text-sm text-orange-900">{wk.fromOrderHint}</p>
                  <Link href={`/dashboard/works/new?order=${order.id}`} className="mt-2 inline-block rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white">
                    {wk.fromOrder}
                  </Link>
                </>
              )}
            </section>
          )}
        </>
      )}

      {tab === "money" && (
        <>
          <section className={card}>
            {s.price !== null ? (
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600">{s.priceKind === "offered" ? p.mOffered : s.priceKind === "invoiced" ? p.mInvoiced : s.priceKind === "fixed" ? p.mFixed : p.mPrice}</dt>
                  <dd>{euro(s.price)}</dd>
                </div>
                {s.receiptCount > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-slate-600">{fillP(p.mMaterials, { n: s.receiptCount })}</dt>
                    <dd>− {euro(s.materials)}</dd>
                  </div>
                )}
                {s.km > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-slate-600">{fillP(p.mTrips, { km: s.km })}</dt>
                    <dd>− {euro(s.tripsCost)}</dd>
                  </div>
                )}
                {s.earned !== null && (
                  <div className="mt-2 flex justify-between border-t border-slate-100 pt-2 text-base font-bold">
                    <dt>{p.mEarned}</dt>
                    <dd className="text-green-700">{euro(s.earned)}</dd>
                  </div>
                )}
                <p className="pt-1 text-xs text-slate-500">{p.mExVat}</p>
                {(paidIncl > 0 || openIncl > 0) && (
                  <div className="mt-2 space-y-1 border-t border-slate-100 pt-2">
                    {paidIncl > 0 && (
                      <div className="flex justify-between">
                        <dt className="text-slate-600">{p.mPaidIn}</dt>
                        <dd className="font-semibold text-green-700">{euro(paidIncl)}</dd>
                      </div>
                    )}
                    {openIncl > 0 && (
                      <div className="flex justify-between">
                        <dt className="text-slate-600">{p.mAwaiting}</dt>
                        <dd className="font-semibold text-amber-700">{euro(openIncl)}</dd>
                      </div>
                    )}
                  </div>
                )}
              </dl>
            ) : (
              <p className="text-sm text-slate-600">{p.mNoPrice}</p>
            )}
          </section>
          <section id="fixed" className={`${card} scroll-mt-4 space-y-3`}>
            <h2 className="font-semibold">{p.fxTitle}</h2>
            {order.fixed_invoice_id ? (
              <p className="text-sm text-slate-600">
                {euro(Number(order.fixed_price))} ·{" "}
                <Link href={`/dashboard/invoices/${order.fixed_invoice_id}`} className="text-orange-700 underline">
                  {p.fxInvoiced}
                </Link>
              </p>
            ) : (
              <>
                <p className="text-sm text-slate-600">{p.fxHint}</p>
                <form action={setOrderFixedPrice} className="flex items-end gap-2">
                  <input type="hidden" name="order_id" value={order.id} />
                  <label className="text-sm font-medium">
                    €
                    <input
                      name="fixed_price"
                      inputMode="decimal"
                      defaultValue={order.fixed_price ?? ""}
                      className="mt-1 block w-36 rounded-lg border border-slate-300 px-3 py-2 text-base"
                    />
                  </label>
                  <SubmitButton className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold disabled:opacity-60">{p.fxSave}</SubmitButton>
                </form>
                {Number(order.fixed_price) > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <form action={invoiceFixedPrice.bind(null, order.id)} className="grow">
                      <SubmitButton className="w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white disabled:opacity-60">
                        {fillP(p.fxInvoice, { sum: euro(Number(order.fixed_price)) })}
                      </SubmitButton>
                    </form>
                    <form action={setOrderFixedPrice}>
                      <input type="hidden" name="order_id" value={order.id} />
                      <input type="hidden" name="fixed_price" value="" />
                      <SubmitButton className="rounded-lg px-3 py-2 text-sm text-slate-500 underline disabled:opacity-60">{p.fxClear}</SubmitButton>
                    </form>
                  </div>
                )}
              </>
            )}
          </section>
        </>
      )}

      {tab === "docs" && (
        <>
          <section className={card}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">{t.quotesTitle}</h2>
              <Link
                href={`/dashboard/quotes?order=${order.id}`}
                className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white"
              >
                + {t.newQuote}
              </Link>
            </div>
            {(quoteRows ?? []).length === 0 && <p className="text-slate-600">{t.noQuotes}</p>}
            <ul className="divide-y divide-slate-100">
              {(quoteRows ?? []).map((q) => (
                <li key={q.id}>
                  <Link href={`/dashboard/quotes/${q.id}`} className="flex items-center justify-between gap-3 py-2">
                    <span>
                      <span className="block font-medium">{q.title}</span>
                      <span className="text-sm text-slate-500">{q.number}</span>
                    </span>
                    <span className="text-right">
                      <span className="block font-semibold">{euro(quoteTotals(q.lines).incl)}</span>
                      <QuoteStatusBadge status={q.status} t={t} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className={card}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">{t.invoicesTitle}</h2>
              <Link
                href={`/dashboard/invoices/new?order=${order.id}`}
                className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
              >
                + {t.newInvoice}
              </Link>
            </div>
            {(invoiceRows ?? []).length === 0 && <p className="text-slate-600">{t.noInvoices}</p>}
            <ul className="divide-y divide-slate-100">
              {(invoiceRows ?? []).map((inv) => (
                <li key={inv.id}>
                  <Link href={`/dashboard/invoices/${inv.id}`} className="flex items-center justify-between gap-3 py-2">
                    <span className="font-medium">{inv.number}</span>
                    <span className="text-right">
                      <span className="block font-semibold">{euro(invoiceTotals(inv.lines, inv.vat_mode).incl)}</span>
                      <InvoiceStatusBadge status={inv.status} t={t} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {order.status === "open" && (
            <section id="receipt" className={`${card} scroll-mt-4`}>
              <h2 className="mb-3 text-xl font-semibold">{t.addReceipts}</h2>
              <ReceiptUpload
                aiEnabled={claudeEnabled()}
                t={t}
                userId={user.id}
                orders={[{ id: order.id, title: order.title }]}
                defaultOrderId={order.id}
                fixedOrder
              />
            </section>
          )}

          <section className={card}>
            <h2 className="mb-4 text-xl font-semibold">
              {t.receiptsCount} ({receipts.length})
            </h2>
            {receipts.length === 0 && <p className="text-slate-600">{t.noReceipts}</p>}
            <ul className="space-y-3">
              {receipts.map((r) => (
                <ReceiptCard key={r.id} receipt={r} orders={moveTargets} fileUrl={urls.get(r.file_path)} t={t} />
              ))}
            </ul>
          </section>
          <section className={card}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">{p.trips}</h2>
              <Link href="/dashboard/trips?add=1" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold">
                + {p.trip}
              </Link>
            </div>
            {trips.length === 0 && <p className="text-slate-600">{p.noTrips}</p>}
            <ul className="divide-y divide-slate-100 text-sm">
              {trips.map((tr) => (
                <li key={tr.id} className="flex items-center justify-between gap-3 py-2">
                  <span className="min-w-0">
                    <span className="block truncate font-medium">
                      {tr.from_label} → {tr.to_label}
                    </span>
                    <span className="text-slate-500">{fmtDate(tr.day)}</span>
                  </span>
                  <span className="shrink-0 text-right font-semibold">{Math.round(Number(tr.km))} km</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {tab === "materials" && (
        <section className={card}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">{m.listsTitle}</h2>
            <form action={createMaterialList}>
              <input type="hidden" name="order_id" value={order.id} />
              <SubmitButton className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-60">
                + {m.newList}
              </SubmitButton>
            </form>
          </div>
          {(materialRows ?? []).length === 0 && <p className="text-slate-600">{m.listsHint}</p>}
          <ul className="divide-y divide-slate-100">
            {(materialRows ?? []).map((l) => (
              <li key={l.id}>
                <Link href={`/dashboard/materials/${l.id}`} className="flex items-center justify-between gap-3 py-2">
                  <span>
                    <span className="block font-medium">{l.title}</span>
                    <span className="text-sm text-slate-500">{m.items.replace("{n}", String(l.items.length))}</span>
                  </span>
                  <span className="text-right">
                    <span className="block font-semibold">{euro(listTotal(l.items))}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_COLOR[l.status]}`}>
                      {m.status[l.status]}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "photos" && (
        <section className={card}>
          <OrderPhotos
            orderId={order.id}
            userId={user.id}
            initialKind={initialKind}
            photos={photos.map((x) => ({ id: x.id, kind: x.kind, url: photoUrls.get(x.path) ?? null }))}
            labels={{
              before: p.kindBefore,
              during: p.kindDuring,
              after: p.kindAfter,
              add: p.addPhotos,
              uploading: p.uploading,
              empty: p.noPhotos,
              del: p.delPhoto,
              failed: p.photoFailed,
            }}
          />
        </section>
      )}

      {tab === "hours" && (
        <section className={`${card} space-y-4`}>
          <p className="text-sm text-slate-600">{hw.intro}</p>
          <form action={setOrderRate} className="flex items-end gap-2">
            <input type="hidden" name="order_id" value={order.id} />
            <label className="text-sm font-medium">
              {hw.rate}
              <input
                name="rate"
                inputMode="decimal"
                defaultValue={rate ?? ""}
                className="mt-1 block w-28 rounded-lg border border-slate-300 px-3 py-2 text-base"
              />
            </label>
            <SubmitButton className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold disabled:opacity-60">{hw.saveRate}</SubmitButton>
          </form>
          <form id="add" action={addHours} className="grid scroll-mt-4 grid-cols-[1fr_5rem] gap-2 rounded-xl bg-slate-50 p-3">
            <input type="hidden" name="order_id" value={order.id} />
            <label className="text-xs font-medium text-slate-600">
              {hw.date}
              <input type="date" name="work_date" required defaultValue={dutchToday()} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-base" />
            </label>
            <label className="text-xs font-medium text-slate-600">
              {hw.hours}
              <input
                name="hours"
                type="number"
                required
                min="0.25"
                max="24"
                step="0.25"
                inputMode="decimal"
                defaultValue="8"
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-base"
              />
            </label>
            <label className="col-span-2 text-xs font-medium text-slate-600">
              {hw.note}
              <input name="note" maxLength={200} placeholder={hw.notePh} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base" />
            </label>
            <SubmitButton className="col-span-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{hw.add}</SubmitButton>
          </form>
          {hourWeeks.length === 0 && <p className="text-sm text-slate-600">{hw.empty}</p>}
          {hourWeeks.map((w) => (
            <div key={w.key} className="rounded-xl border border-slate-200 p-3 text-sm">
              <div className="flex items-baseline justify-between gap-2 font-semibold">
                <span>
                  {fillP(hw.week, { n: w.week })} <span className="font-normal text-slate-500">({fmtDate(w.from)} – {fmtDate(w.to)})</span>
                </span>
                <span className="whitespace-nowrap">{fillP(hw.total, { h: fmtH(w.hours), sum: rate ? euro(w.hours * rate) : "—" })}</span>
              </div>
              <ul className="mt-2 space-y-1">
                {w.rows.map((r) => {
                  const inv = r.invoice_id ? (invoiceRows ?? []).find((i) => i.id === r.invoice_id) : null;
                  return (
                    <li key={r.id} className="flex items-center justify-between gap-2 text-slate-700">
                      <span className="min-w-0">
                        {fmtDate(r.work_date)} · <b>{fmtH(Number(r.hours))} {hw.h}</b>
                        {r.note ? ` · ${r.note}` : ""}
                      </span>
                      {r.invoice_id ? (
                        <Link href={`/dashboard/invoices/${r.invoice_id}`} className="shrink-0 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                          {fillP(hw.inInvoice, { number: inv?.number ?? "" })}
                        </Link>
                      ) : r.approval_id ? null : (
                        <form action={deleteHours.bind(null, r.id)} className="shrink-0">
                          <button className="text-xs text-slate-500 underline">{hw.remove}</button>
                        </form>
                      )}
                    </li>
                  );
                })}
              </ul>
              {(() => {
                const mine = approvals.filter((a) => weekKey(a.date_from) === w.key);
                const latest = mine[0];
                const loose = w.rows.filter((r) => !r.approval_id);
                const looseHours = Math.round(loose.reduce((x, r) => x + Number(r.hours), 0) * 100) / 100;
                const monday = isoWeek(w.from).monday;
                return (
                  <div className="mt-3 space-y-2">
                    {mine
                      .filter((a) => a.status !== "rejected" || a === latest)
                      .map((a) =>
                        a.status === "approved" ? (
                          <p key={a.id} className="inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                            {fillP(hw.approved, { name: a.decided_name ?? "", date: a.decided_at ? fmtDate(a.decided_at) : "" })}
                          </p>
                        ) : a.status === "rejected" ? (
                          <p key={a.id} className="rounded-lg bg-red-50 p-2 text-xs text-red-900">
                            {fillP(hw.rejected, { name: a.decided_name ?? "" })}
                            {a.comment ? `: «${a.comment}»` : ""}
                          </p>
                        ) : (
                          <div key={a.id} className="space-y-2 rounded-lg bg-amber-50 p-2">
                            <p className="text-xs font-semibold text-amber-900">
                              <Icon name="hourglass" className="ic" /> {hw.pending}
                              {a.viewed_at ? ` · ${hw.opened}` : ""}
                            </p>
                            <p className="text-xs text-slate-600">{hw.sendHint}</p>
                            <SendHours
                              lang={lang}
                              labels={{ copy: hw.copy, copied: hw.copied }}
                              subject={`Urenstaat week ${w.week} — ${order.title}`}
                              message={hoursMessage({
                                client: order.client_name,
                                order: order.title,
                                week: w.week,
                                range: `${fmtDate(a.date_from)} – ${fmtDate(a.date_to)}`,
                                hours: new Intl.NumberFormat("nl-NL").format(Number(a.hours)),
                                link: `${site}/uren/${a.token}`,
                                worker: profile.full_name || profile.company_name || "",
                              })}
                            />
                          </div>
                        ),
                      )}
                    {looseHours > 0 && (
                      <form action={sendHoursForApproval.bind(null, order.id, monday, plusDays(monday, 6))}>
                        <SubmitButton className="w-full rounded-lg border-2 border-orange-500 px-3 py-2 text-sm font-semibold text-orange-600 disabled:opacity-60">
                          {fillP(hw.send, { h: fmtH(looseHours) })}
                        </SubmitButton>
                      </form>
                    )}
                  </div>
                );
              })()}
            </div>
          ))}
          {hourList.length > 0 &&
            (Number(order.fixed_price) > 0 ? (
              <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">{p.fxHours}</p>
            ) : openHours === 0 ? (
              <p className="text-sm text-slate-600">{hw.allInvoiced}</p>
            ) : !rate ? (
              <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{hw.noRate}</p>
            ) : (
              <form action={invoiceFromHours.bind(null, order.id)}>
                <SubmitButton className="w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white disabled:opacity-60">
                  {fillP(hw.makeInvoice, { h: fmtH(openHours), sum: euro(openHours * rate) })}
                </SubmitButton>
              </form>
            ))}
        </section>
      )}

      {tab === "notes" && (
        <section className={card}>
          <form id="add" action={addOrderNote} className="scroll-mt-4 space-y-2">
            <input type="hidden" name="order_id" value={order.id} />
            <textarea
              name="body"
              required
              maxLength={2000}
              rows={3}
              placeholder={p.notePh}
              className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-base"
            />
            <SubmitButton className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">{p.addNote}</SubmitButton>
          </form>
          {notes.length === 0 && <p className="mt-4 text-sm text-slate-600">{p.noNotes}</p>}
          <ul className="mt-4 space-y-2">
            {notes.map((n) => (
              <li key={n.id} className="rounded-xl bg-amber-50 p-3 text-sm">
                <p className="whitespace-pre-wrap break-words text-slate-900">{n.body}</p>
                <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                  <span>{fmtDate(n.created_at)}</span>
                  <form action={deleteOrderNote.bind(null, n.id)}>
                    <button className="underline">{p.delete}</button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="sticky bottom-[calc(72px+env(safe-area-inset-bottom))] z-10 grid grid-cols-4 gap-1 rounded-2xl border border-slate-200 bg-white/95 p-1.5 text-center text-xs font-semibold shadow-lg backdrop-blur lg:bottom-4">
        <Link href="?tab=docs#receipt" className="flex flex-col items-center rounded-xl py-1.5 active:bg-slate-100">
          <Icon name="camera" className="h-6 w-6" />
          {p.receipt}
        </Link>
        <Link href="?tab=photos#add" className="flex flex-col items-center rounded-xl py-1.5 active:bg-slate-100">
          <Icon name="image" className="h-6 w-6" />
          {p.photo}
        </Link>
        <Link href="?tab=notes#add" className="flex flex-col items-center rounded-xl py-1.5 active:bg-slate-100">
          <Icon name="edit" className="h-6 w-6" />
          {p.note}
        </Link>
        <Link href="/dashboard/trips?add=1" className="flex flex-col items-center rounded-xl py-1.5 active:bg-slate-100">
          <Icon name="car" className="h-6 w-6" />
          {p.trip}
        </Link>
      </div>
    </main>
  );
}
