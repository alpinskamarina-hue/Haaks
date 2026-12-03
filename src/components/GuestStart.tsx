"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getGuestTicket } from "@/app/guest-actions";

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("no turnstile"))));
    script.addEventListener("error", () => reject(new Error("turnstile script failed")));
  });
}

// «Try it free, no sign-up»: a guest account (Supabase anonymous sign-in) opens the cabinet at once.
// Later the guest adds an e-mail to the same account, so nothing is lost.
// Bots: Cloudflare Turnstile checks the visitor quietly (a box appears only when it is unsure),
// the server turns a passed check into a one-time ticket, and Supabase needs that ticket.
export function GuestStart({
  label,
  busyLabel,
  errorText,
  limitText,
  className,
  demo = false,
  children,
}: {
  label: string;
  busyLabel: string;
  errorText: string;
  limitText: string;
  className: string;
  // Demo cabinet (Sofia's offer): the new guest account is filled with sample data of «Marek».
  demo?: boolean;
  children?: React.ReactNode;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const token = useRef<string | null>(null);
  const waiting = useRef<((t: string | null) => void) | null>(null);

  useEffect(() => {
    if (!SITE_KEY) return;
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !box.current) return;
        widget.current = ts.render(box.current, {
          sitekey: SITE_KEY,
          appearance: "interaction-only",
          language: document.documentElement.lang || "auto",
          callback: (t: string) => {
            token.current = t;
            waiting.current?.(t);
            waiting.current = null;
          },
          "expired-callback": () => {
            token.current = null;
          },
          "error-callback": () => {
            token.current = null;
            waiting.current?.(null);
            waiting.current = null;
          },
        });
      })
      .catch((e) => console.error(e));
    return () => {
      cancelled = true;
      if (widget.current) window.turnstile?.remove(widget.current);
    };
  }, []);

  function nextToken(): Promise<string | null> {
    if (!SITE_KEY) return Promise.resolve("");
    if (token.current) return Promise.resolve(token.current);
    return new Promise((resolve) => {
      waiting.current = resolve;
      // A visitor who has to tick the box gets time for it.
      setTimeout(() => {
        if (waiting.current === resolve) {
          waiting.current = null;
          resolve(null);
        }
      }, 60000);
    });
  }

  function fail(text: string) {
    setError(text);
    setBusy(false);
    token.current = null;
    if (widget.current) window.turnstile?.reset(widget.current);
  }

  async function start() {
    setBusy(true);
    setError(null);
    const t = await nextToken();
    if (t === null) return fail(errorText);
    token.current = null; // a token works once
    const res = await getGuestTicket(t);
    if (!res.ok) return fail(res.error === "limit" ? limitText : errorText);
    const supabase = createClient();
    const { error } = await supabase.auth.signInAnonymously({
      // The cabinet starts in the language of the landing page; the ticket proves the check passed.
      options: { data: { lang: document.documentElement.lang, ticket: res.ticket } },
    });
    if (error) {
      console.error("Guest start failed", error.message);
      return fail(error.message.includes("guest_limit") ? limitText : errorText);
    }
    if (demo) {
      // If the samples cannot be made, the visitor still gets an ordinary empty guest cabinet.
      const seeded = await supabase.rpc("seed_demo");
      if (seeded.error) console.error("Demo seed failed", seeded.error.message);
    }
    window.location.assign("/dashboard");
  }

  return (
    <div>
      <button type="button" onClick={start} disabled={busy} className={className}>
        {busy ? busyLabel : label}
        {!busy && children}
      </button>
      <div ref={box} className="mt-2 empty:hidden" />
      {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
    </div>
  );
}
