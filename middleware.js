import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * Refreshes the Supabase auth session on auth/forum/profile
 * requests so server
 * components always see the current user. No-ops entirely until
 * Supabase is configured (env vars set in Vercel).
 */
export async function middleware(request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );
      },
    },
  });

  // Refresh the session if it is expired — this is what keeps the user
  // signed in across server components.
  await supabase.auth.getUser();

  return supabaseResponse;
}

export const config = {
  // Only routes that actually read the session. Previously this ran
  // Supabase auth.getUser() on EVERY page (all 1,250+ blog posts
  // included), a major contributor to Cloudflare free-tier CPU
  // limit failures. Static/content pages need no session refresh.
  // /forum topic/list pages are static and check sign-in in the
  // browser; running auth.getUser() on them was burning Worker CPU
  // and 500ing indexed forum URLs. Only the new-question page (and
  // auth/profile) still needs the server session refresh.
  matcher: ["/auth/:path*", "/forum/new", "/profile/:path*"],
};
