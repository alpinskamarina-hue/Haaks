import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { LANGS, type Lang } from "@/lib/i18n";

// Target of the email login and confirmation links, and of «Continue with Google».
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // Only paths inside the cabinet, so the link cannot send people elsewhere.
  const next = searchParams.get("next");
  const target = next?.startsWith("/dashboard") ? next : "/dashboard";

  // A guest tried to add a Google account that already belongs to another Haaks account.
  const errorCode = searchParams.get("error_code") ?? "";
  if (!code && /identity_already_exists|already/i.test(errorCode + (searchParams.get("error_description") ?? ""))) {
    return NextResponse.redirect(`${origin}/dashboard/save-account?error=google_taken`);
  }

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Google sign-ups carry no page language: the cabinet of a brand-new account starts in it.
      const lang = searchParams.get("lang") as Lang | null;
      const user = data.user;
      if (user && lang && (LANGS as readonly string[]).includes(lang) && !user.user_metadata?.lang) {
        const fresh = Date.now() - new Date(user.created_at).getTime() < 10 * 60 * 1000;
        await supabase.auth.updateUser({ data: { lang } });
        if (fresh) await supabase.from("profiles").update({ language: lang }).eq("id", user.id);
      }
      return NextResponse.redirect(`${origin}${target}`);
    }
  }

  return NextResponse.redirect(`${origin}/?error=login`);
}
