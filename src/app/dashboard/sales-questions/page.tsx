import { redirect } from "next/navigation";
import { loadWorkspace } from "@/lib/workspace";
import { LANG_NAMES, isLang } from "@/lib/i18n";
import { Flag } from "@/components/Flag";

// «Вопросы к Софии»: what visitors typed to the sales helper on the landing. Admin only (Nasim 2026-12-03).
type Row = { id: number; lang: string | null; question: string; created_at: string; visitor: string };

const fmt = new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Amsterdam", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default async function SalesQuestionsPage() {
  const { supabase, profile } = await loadWorkspace();
  if (!(profile as typeof profile & { is_admin?: boolean }).is_admin) redirect("/dashboard");
  const { data, error } = await supabase.rpc("admin_sales_questions", { p_limit: 300 });
  const rows = (data as Row[] | null) ?? [];
  const dayAgo = Date.now() - 86_400_000;
  const today = rows.filter((r) => new Date(r.created_at).getTime() > dayAgo).length;
  const visitors = new Set(rows.map((r) => r.visitor)).size;
  const byLang = Object.entries(
    rows.reduce<Record<string, number>>((m, r) => ((m[r.lang ?? "?"] = (m[r.lang ?? "?"] ?? 0) + 1), m), {}),
  ).sort((a, b) => b[1] - a[1]);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold">Вопросы к Софии</h1>
        <p className="mt-1 text-slate-600">Что посетители лендинга пишут помощнице в поле «Напишите свой вопрос». Последние 300.</p>
      </div>

      {error && <p className="rounded-xl bg-red-50 p-4 text-red-700">Не удалось загрузить вопросы.</p>}

      <div className="grid grid-cols-3 gap-3">
        {[
          ["Всего", rows.length],
          ["За 24 часа", today],
          ["Посетителей", visitors],
        ].map(([label, n]) => (
          <div key={label} className="h-card p-4">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-extrabold">{n}</p>
          </div>
        ))}
      </div>

      {byLang.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {byLang.map(([l, n]) => (
            <span key={l} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-sm font-semibold">
              {isLang(l) && <Flag lang={l} className="h-3 w-4 rounded-sm" />}
              {isLang(l) ? LANG_NAMES[l] : l} · {n}
            </span>
          ))}
        </div>
      )}

      {rows.length === 0 && !error ? (
        <p className="h-card p-6 text-center text-slate-500">Пока никто ничего не спросил.</p>
      ) : (
        <ul className="space-y-2">
          {rows.map((r) => (
            <li key={r.id} className="h-card p-4">
              <p className="whitespace-pre-line">{r.question}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                {r.lang && isLang(r.lang) && <Flag lang={r.lang} className="h-3 w-4 rounded-sm" />}
                {fmt.format(new Date(r.created_at))} · посетитель #{r.visitor || "—"}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
