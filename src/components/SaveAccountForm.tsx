"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { GuestDict } from "@/lib/guest-i18n";

const input = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-3 text-base";
const button = "w-full rounded-xl bg-orange-600 px-4 py-3 font-semibold text-white shadow-[0_3px_0_#b8440a] disabled:opacity-60";

// A guest saves the account: 1) e-mail -> confirmation link (the same account gets the e-mail),
// 2) after the link: a password, so they can sign in from any phone.
export function SaveAccountForm({ g, step }: { g: GuestDict; step: "email" | "password" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const supabase = createClient();
    if (step === "email") {
      const next = encodeURIComponent("/dashboard/save-account?step=password");
      const { error } = await supabase.auth.updateUser(
        { email: email.trim() },
        { emailRedirectTo: `${window.location.origin}/auth/callback?next=${next}` },
      );
      if (!error) setSent(email.trim());
      else
        setError(
          error.code === "email_exists" || /already/i.test(error.message)
            ? g.emailTaken
            : error.code === "over_email_send_rate_limit"
              ? g.tooMany
              : g.error,
        );
    } else {
      const { error } = await supabase.auth.updateUser({ password });
      if (!error || error.code === "same_password") setDone(true);
      else setError(g.error);
    }
    setBusy(false);
  }

  if (sent) return <p className="rounded-lg bg-green-50 p-4 text-green-800">{g.sent.replace("{email}", sent)}</p>;
  if (done)
    return (
      <div className="space-y-4">
        <p className="rounded-lg bg-green-50 p-4 text-green-800">{g.done}</p>
        <Link href="/dashboard" className={`${button} block text-center`}>
          {g.toCabinet}
        </Link>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      {step === "email" ? (
        <label className="block text-sm font-medium">
          {g.emailLabel}
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        </label>
      ) : (
        <label className="block text-sm font-medium">
          {g.passwordLabel}
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={input}
          />
          <span className="mt-1 block text-xs text-slate-500">{g.passwordHint}</span>
        </label>
      )}
      <button type="submit" disabled={busy} className={button}>
        {step === "email" ? g.sendLink : g.savePassword}
      </button>
      {error && <p className="text-sm text-red-700">{error}</p>}
    </form>
  );
}
