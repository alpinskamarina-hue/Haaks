"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { clearDemo } from "@/lib/demo";

// «Начать своё с чистого листа» on the demo banner: the samples go, the account and its 7 days stay.
// The cabinet then starts with the usual first steps (onboarding).
export async function resetDemo() {
  const { supabase, user } = await requireUser();
  const { data } = await supabase.from("profiles").select("demo_at").eq("id", user.id).maybeSingle<{ demo_at: string | null }>();
  if (data?.demo_at) await clearDemo(supabase, user.id, data.demo_at);
  redirect("/dashboard");
}
