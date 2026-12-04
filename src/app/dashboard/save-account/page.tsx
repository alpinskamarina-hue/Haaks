import { redirect } from "next/navigation";
import { Sticker } from "@/components/Sticker";
import { SaveAccountForm } from "@/components/SaveAccountForm";
import { GoogleButton } from "@/components/GoogleButton";
import { getGuestDict, guestExpired } from "@/lib/guest-i18n";
import { loadWorkspace } from "@/lib/workspace";
import { Icon } from "@/components/icons";

// «Save account» for a guest (and the screen after the 7 trial days). After the e-mail link the
// same page asks for a password (?step=password).
export default async function SaveAccountPage({ searchParams }: { searchParams: Promise<{ step?: string; why?: string; error?: string }> }) {
  const { step, why, error } = await searchParams;
  const { supabase, user, lang } = await loadWorkspace();
  const g = getGuestDict(lang);

  if (!user.is_anonymous) {
    // Already saved: only the password step is left to show (right after the e-mail link).
    if (step !== "password") redirect("/dashboard");
    return (
      <main className="mx-auto max-w-md px-4 py-8 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h1 className="text-2xl font-bold">{g.passwordTitle}</h1>
          <p className="mb-5 mt-2 text-slate-600">{g.passwordText}</p>
          <SaveAccountForm g={g} step="password" />
        </div>
      </main>
    );
  }

  const ended = guestExpired(user.created_at);
  const count = (table: "quotes" | "invoices" | "orders") =>
    supabase
      .from(table)
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .then((r) => r.count ?? 0);
  const [quotes, invoices, orders] = ended ? await Promise.all([count("quotes"), count("invoices"), count("orders")]) : [0, 0, 0];

  return (
    <main className="mx-auto max-w-md px-4 py-8 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        {ended ? (
          <>
            <div className="flex justify-center">
              <Sticker name="welcome" />
            </div>
            <h1 className="mt-3 text-center text-2xl font-bold">{g.endedTitle}</h1>
            <p className="mt-2 text-center text-slate-600">{g.endedText}</p>
            <ul className="my-5 space-y-1.5">
              {[
                ...(quotes ? [g.madeQuotes.replace("{n}", String(quotes))] : []),
                ...(invoices ? [g.madeInvoices.replace("{n}", String(invoices))] : []),
                ...(orders ? [g.madeOrders.replace("{n}", String(orders))] : []),
                g.madeProfile,
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="font-bold text-green-700"><Icon name="check" className="ic" /></span>
                  {x}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold">{g.saveTitle}</h1>
            {why === "send" && <p className="mt-3 rounded-lg bg-orange-50 p-3 text-sm text-slate-700">{g.needAccount}</p>}
            <p className="mb-5 mt-2 text-slate-600">{g.saveText}</p>
          </>
        )}
        {error === "google_taken" && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{g.googleTaken}</p>}
        <GoogleButton label={g.saveGoogle} errorText={g.error} mode="link" />
        <p className="my-4 flex items-center gap-3 text-xs uppercase text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          {g.or}
          <span className="h-px flex-1 bg-slate-200" />
        </p>
        <SaveAccountForm g={g} step="email" />
        {ended && <p className="mt-4 text-center text-sm text-slate-500">{g.freeNote}</p>}
      </div>
    </main>
  );
}
