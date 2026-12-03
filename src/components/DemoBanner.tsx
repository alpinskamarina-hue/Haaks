"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { resetDemo } from "@/app/demo-actions";
import type { DemoDict } from "@/lib/demo-i18n";

// Dark strip on top of the demo cabinet: what this is, «start your own» (removes Marek's samples
// after a confirmation) and «save account».
export function DemoBanner({ d }: { d: DemoDict }) {
  const [ask, setAsk] = useState(false);
  const [busy, start] = useTransition();
  return (
    <div className="mx-4 mt-3 rounded-2xl bg-slate-900 p-3 text-white sm:flex sm:items-center sm:gap-4 lg:mx-8 print:hidden">
      <p className="flex-1 text-sm">
        <b className="mr-1 inline-block rounded-md bg-orange-500 px-2 py-0.5 text-xs font-extrabold uppercase tracking-wide">{d.title}</b> {d.text}
      </p>
      <div className="mt-2 flex flex-wrap gap-2 sm:mt-0 sm:shrink-0">
        <button type="button" onClick={() => setAsk(true)} className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900">
          {d.reset}
        </button>
        <Link href="/dashboard/save-account" className="rounded-xl border border-white/40 px-4 py-2 text-sm font-semibold">
          {d.save}
        </Link>
      </div>

      {ask && (
        <div className="fixed inset-0 z-50 grid place-items-end bg-black/50 p-3 text-slate-900 sm:place-items-center" role="dialog" aria-modal="true" aria-label={d.confirmTitle}>
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-lg font-extrabold">{d.confirmTitle}</p>
            <p className="mt-2 text-sm text-slate-600">{d.confirmText}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row-reverse">
              <button
                type="button"
                disabled={busy}
                onClick={() => start(() => resetDemo())}
                className="rounded-xl bg-orange-600 px-4 py-3 font-bold text-white shadow-[0_3px_0_#b8440a] disabled:opacity-60"
              >
                {busy ? "…" : d.confirmYes}
              </button>
              <button type="button" disabled={busy} onClick={() => setAsk(false)} className="rounded-xl px-4 py-3 font-semibold text-slate-600 hover:bg-slate-100">
                {d.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
