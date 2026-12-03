import type { SupabaseClient } from "@supabase/supabase-js";

// Demo cabinet: every row of the account made at or before profiles.demo_at is a sample of «Marek»
// (seed_demo() in the database). Removing them uses the visitor's own rights (RLS); rows the visitor
// made themselves are newer and stay. Children first, orders last, then end_demo() clears the flag
// and the sample profile fields.
const SAMPLE_TABLES = ["works", "receipts", "documents", "invoices", "quotes", "orders"] as const;

export async function clearDemo(supabase: SupabaseClient, userId: string, demoAt: string) {
  for (const table of SAMPLE_TABLES) {
    const { error } = await supabase.from(table).delete().eq("user_id", userId).lte("created_at", demoAt);
    if (error) console.error(`clearDemo ${table}`, error.message);
  }
  const { error } = await supabase.rpc("end_demo");
  if (error) console.error("end_demo", error.message);
}
