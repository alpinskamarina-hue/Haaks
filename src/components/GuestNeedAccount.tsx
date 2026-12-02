import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { getGuestDict } from "@/lib/guest-i18n";

// In place of «send to client» for a guest: documents reach real people only from a saved account.
export function GuestNeedAccount({ lang, className = "" }: { lang: Lang; className?: string }) {
  const g = getGuestDict(lang);
  return (
    <div className={`rounded-xl border-2 border-orange-200 bg-orange-50 p-4 ${className}`}>
      <p className="text-sm text-slate-700">{g.needAccount}</p>
      <Link href="/dashboard/save-account" className="mt-3 inline-block rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white">
        {g.save}
      </Link>
    </div>
  );
}
