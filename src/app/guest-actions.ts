"use server";

import { headers } from "next/headers";
import { createServerAccountClient } from "@/lib/supabase/server";

export type GuestTicketResult = { ok: true; ticket: string } | { ok: false; error: "check" | "limit" | "failed" };

// Step before a guest account is created: the Cloudflare Turnstile token is checked here with the
// secret key, then the database issues a one-time ticket. Supabase only creates a guest account
// with a fresh ticket (hook_before_user_created), so a bot cannot skip this step.
export async function getGuestTicket(turnstileToken: string): Promise<GuestTicketResult> {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "";

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    if (!turnstileToken || turnstileToken.length > 4096) return { ok: false, error: "check" };
    const body = new URLSearchParams({ secret, response: turnstileToken });
    if (ip) body.set("remoteip", ip);
    try {
      const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
      const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
      if (!data.success) {
        console.warn("Turnstile check failed", data["error-codes"]);
        return { ok: false, error: "check" };
      }
    } catch (error) {
      console.error("Turnstile verify request failed", error);
      return { ok: false, error: "failed" };
    }
  } else {
    console.warn("TURNSTILE_SECRET_KEY not set: guest start without the bot check");
  }

  try {
    const server = await createServerAccountClient();
    const { data, error } = await server.rpc("issue_guest_ticket", { p_ip: ip.slice(0, 64) });
    if (error) {
      if (error.message.includes("guest_limit")) return { ok: false, error: "limit" };
      console.error("issue_guest_ticket failed", error.message);
      return { ok: false, error: "failed" };
    }
    return { ok: true, ticket: String(data) };
  } catch (error) {
    console.error("Guest ticket failed", error);
    return { ok: false, error: "failed" };
  }
}
