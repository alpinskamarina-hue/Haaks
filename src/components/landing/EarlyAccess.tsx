import Link from "next/link";
import type { EarlyAccessDict } from "@/lib/early-access-i18n";
import { PRICES } from "@/lib/plans";
import { Icon } from "@/components/icons";

// Landing block «Ранний доступ» (Nasim 2026-12-04): everything free now, founder price for life
// as the bonus for whoever signs up during early access. Prices themselves stay on /pricing.
export function EarlyAccess({ e }: { e: EarlyAccessDict }) {
  const row = (name: string, full: number, now: number) => (
    <div className="flex items-baseline justify-between border-t border-dashed border-line py-2.5 font-bold">
      <span>{name}</span>
      <span>
        <s className="mr-1.5 font-semibold text-slate-400">€{full}</s>
        <span className="text-xl font-extrabold text-orange-600">€{now}</span>
      </span>
    </div>
  );
  return (
    <section id="early" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
      <div className="relative grid gap-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#24262a] to-[#141518] p-6 text-white sm:p-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-8">
        <div>
          <span className="lx-eyebrow !text-orange-300">{e.eyebrow}</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-[38px] sm:leading-tight">{e.title}</h2>
          <p className="mt-3 text-lg text-slate-300">{e.lead}</p>
          <ul className="mt-5 grid gap-2.5">
            {e.points.map((x, i) => (
              <li key={x} className="flex gap-2.5 font-semibold">
                <span className="grid h-6 w-6 flex-none place-items-center rounded-lg bg-white/10 [--icon-accent:#fb923c]"><Icon name={i === 3 ? "chat" : "check"} className="h-4 w-4" /></span>
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-slate-400">
            {e.note}{" "}
            <Link href="/pricing" className="text-white underline underline-offset-2">
              {e.noteLink}
            </Link>
          </p>
        </div>
        <div className="self-center rounded-2xl bg-white p-5 text-ink sm:p-6">
          <p className="text-sm font-extrabold uppercase tracking-wider text-orange-700"><Icon name="gift" className="ic" /> {e.bonusHead}</p>
          <h3 className="mt-1.5 text-2xl font-extrabold leading-tight">{e.bonusTitle}</h3>
          <div className="mt-3">
            {row("Pro", PRICES.pro.month, PRICES.pro.founder)}
            {row("Ultra", PRICES.ultra.month, PRICES.ultra.founder)}
          </div>
          <p className="mt-2 text-xs text-slate-500">{e.bonusSmall}</p>
          <a
            href="#start"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 font-extrabold text-white shadow-[0_4px_0_#9a3412]"
          >
            {e.bonusCta} →
          </a>
        </div>
      </div>
    </section>
  );
}
