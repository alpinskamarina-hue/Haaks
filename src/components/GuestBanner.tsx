import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { daysWord, getGuestDict, guestDaysLeft, guestExpired } from "@/lib/guest-i18n";

// Top of every cabinet page for a guest: how many trial days are left and «Save account».
export function GuestBanner({ lang, createdAt }: { lang: Lang; createdAt: string }) {
  // After the 7 days the page itself says so; no banner on top of it.
  if (guestExpired(createdAt)) return null;
  const g = getGuestDict(lang);
  const left = guestDaysLeft(createdAt);
  return (
    <div className="mx-4 mt-3 rounded-2xl border-2 border-orange-200 bg-orange-50 p-3 sm:flex sm:items-center sm:gap-4 lg:mx-8 print:hidden">
      <p className="flex-1 text-sm text-slate-800">
        <b className="text-orange-800">{left <= 1 ? g.bannerLastDay : g.bannerTitle.replace("{days}", daysWord(left, lang))}</b> {g.bannerText}
      </p>
      <Link
        href="/dashboard/save-account"
        className="mt-2 inline-block shrink-0 rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_3px_0_#b8440a] sm:mt-0"
      >
        {g.save}
      </Link>
    </div>
  );
}
