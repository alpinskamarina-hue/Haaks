"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

// «Try it free, no sign-up»: a guest account (Supabase anonymous sign-in) opens the cabinet at once.
// Later the guest adds an e-mail to the same account, so nothing is lost.
export function GuestStart({
  label,
  busyLabel,
  errorText,
  className,
  children,
}: {
  label: string;
  busyLabel: string;
  errorText: string;
  className: string;
  children?: React.ReactNode;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function start() {
    setBusy(true);
    setError(false);
    const supabase = createClient();
    const { error } = await supabase.auth.signInAnonymously({
      // The cabinet starts in the language of the landing page.
      options: { data: { lang: document.documentElement.lang } },
    });
    if (error) {
      console.error("Guest start failed", error.message);
      setError(true);
      setBusy(false);
      return;
    }
    window.location.assign("/dashboard");
  }

  return (
    <div>
      <button type="button" onClick={start} disabled={busy} className={className}>
        {busy ? busyLabel : label}
        {!busy && children}
      </button>
      {error && <p className="mt-2 text-sm text-red-300">{errorText}</p>}
    </div>
  );
}
