import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { publicEnv } from "@/lib/env";
import { guestExpired } from "@/lib/guest-i18n";

// Language addresses: haaks.app/pl, haaks.app/pl/pricing… show the same page in that language
// and remember the choice. Keep in sync with LANGS in src/lib/i18n.ts.
const LANG_PATH = /^\/(pl|ro|uk|ru|tr|en|nl)(\/pricing)?\/?$/;

// Keeps the Supabase session cookie fresh and guards the dashboard.
export async function middleware(request: NextRequest) {
  const langMatch = request.nextUrl.pathname.match(LANG_PATH);
  if (langMatch) {
    const [, lang, rest = ""] = langMatch;
    const url = request.nextUrl.clone();
    url.pathname = rest || "/";
    const headers = new Headers(request.headers);
    headers.set("x-haaks-lang", lang);
    const res = NextResponse.rewrite(url, { request: { headers } });
    res.cookies.set("lang", lang, { maxAge: 60 * 60 * 24 * 365, path: "/" });
    return res;
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    publicEnv().NEXT_PUBLIC_SUPABASE_URL,
    publicEnv().NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && request.nextUrl.pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  // A guest whose 7 trial days are over only sees «Save account» (their data stays).
  if (
    user?.is_anonymous &&
    guestExpired(user.created_at) &&
    request.nextUrl.pathname.startsWith("/dashboard") &&
    request.nextUrl.pathname !== "/dashboard/save-account"
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard/save-account";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/auth/:path*", "/(pl|ro|uk|ru|tr|en|nl)", "/(pl|ro|uk|ru|tr|en|nl)/pricing"],
};
