"use client";

import { useEffect, useState } from "react";
import { createBrowserSupabaseClient } from "../../lib/supabase/client";

/**
 * Client-side session check for forum pages.
 *
 * Forum topic/list pages are static (prerendered) so Googlebot and
 * visitors get them instantly without burning Cloudflare Worker CPU.
 * Anything that depends on who is signed in (reply form, solution
 * button, profile link) resolves here in the browser instead of in a
 * server component. `loading` is true until the check settles, so
 * callers can show a neutral placeholder for a brief moment.
 */
export function useSessionUser({ withProfile = false } = {}) {
  const [state, setState] = useState({
    user: null,
    profile: null,
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const supabase = createBrowserSupabaseClient();
      if (!supabase) {
        if (!cancelled) setState({ user: null, profile: null, loading: false });
        return;
      }
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        let profile = null;
        if (user && withProfile) {
          const { data } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .maybeSingle();
          profile = data || null;
        }
        if (!cancelled) setState({ user: user || null, profile, loading: false });
      } catch {
        if (!cancelled) setState({ user: null, profile: null, loading: false });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [withProfile]);

  return state;
}
