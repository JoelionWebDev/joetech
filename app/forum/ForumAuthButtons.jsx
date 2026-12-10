"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createBrowserSupabaseClient } from "../../lib/supabase/client";
import ShowcaseForm from "./ShowcaseForm";

// Session-dependent forum UI, checked in the browser so /forum can stay
// fully static. Until the check resolves, both components render the
// signed-out variant — which is also the correct view in demo mode
// (Supabase not configured), so guests see no change.

function useSignedIn() {
  const [signedIn, setSignedIn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = createBrowserSupabaseClient();
        if (!supabase) return;
        const { data } = await supabase.auth.getUser();
        if (!cancelled && data?.user) setSignedIn(true);
      } catch {
        // Stay signed out on any error.
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { signedIn, ready };
}

/** Hero "My profile" link when signed in, "Create a free account" otherwise. */
export function ForumHeroAuth() {
  const { signedIn } = useSignedIn();
  if (signedIn) {
    return (
      <Link
        href="/profile"
        className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/20"
      >
        My profile
      </Link>
    );
  }
  return (
    <Link
      href="/auth/signup"
      className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-white/20"
    >
      Create a free account
    </Link>
  );
}

/** "Show your build" form with the browser-resolved signedIn value. */
export function ForumShowcaseAuth() {
  const { signedIn, ready } = useSignedIn();
  return <ShowcaseForm signedIn={ready ? signedIn : false} />;
}
