"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

// Client-side forum list: the full topic list is rendered from the static
// page props, then filtered/searched in the browser, so /forum costs zero
// Netlify function invocations. Reads ?category= / ?search= on load so
// shared filtered links still land on the right view.

// Reads the URL query string and reports it up. It renders nothing and
// lives inside its own Suspense boundary, so the rest of this page can
// stay fully static: useSearchParams() must never be read while the
// page itself is prerendered.
function SearchParamsReader({ onParams }) {
  const params = useSearchParams();
  useEffect(() => {
    onParams({
      category: params.get("category") || "",
      search: params.get("search") || "",
    });
  }, [params, onParams]);
  return null;
}

function buildForumUrl(category, search) {
  const q = new URLSearchParams();
  if (category) q.set("category", category);
  if (search) q.set("search", search);
  return `/forum${q.toString() ? `?${q.toString()}` : ""}`;
}

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return d || "";
  }
}

function initials(name) {
  return String(name || "J")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function ForumListClient({ topics, categories }) {
  const [filters, setFilters] = useState({ category: "", search: "" });

  const applyParams = useCallback((p) => {
    setFilters({ category: p.category, search: p.search });
  }, []);

  const { category, search } = filters;

  function syncUrl(c, s) {
    window.history.replaceState(null, "", buildForumUrl(c, s));
  }

  function pickCategory(c) {
    setFilters((f) => ({ ...f, category: c }));
    syncUrl(c, search);
  }

  function onSearchInput(value) {
    setFilters((f) => ({ ...f, search: value }));
    syncUrl(category, value);
  }

  let filtered = [...topics];
  if (category) {
    filtered = filtered.filter(
      (t) => t.category?.toLowerCase() === category.toLowerCase(),
    );
  }
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.title?.toLowerCase().includes(q) ||
        t.body?.toLowerCase().includes(q),
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsReader onParams={applyParams} />
      </Suspense>

      {/* Search + categories */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchInput(e.target.value)}
          placeholder="Search questions… e.g. Next.js, SEO, WhatsApp"
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
        >
          Search
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => pickCategory("")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${!category ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-blue-300"}`}
        >
          All topics
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => pickCategory(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${category === c ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-blue-300"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Topic list */}
      <div className="mt-6 space-y-3">
        {filtered.length === 0 && (
          <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-slate-200">
            <p className="font-display text-lg font-bold text-slate-900">
              No questions here yet
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {search || category
                ? "Try a different search or category."
                : "Be the first to ask — someone else is probably stuck on the same thing."}
            </p>
            <Link
              href="/forum/new"
              className="mt-4 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Ask the first question
            </Link>
          </div>
        )}

        {filtered.map((t) => (
          <Link
            key={t.slug}
            href={`/forum/${t.slug}`}
            className="block rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-blue-300"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {t.category}
              </span>
              {t.solved && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  ✓ Solved
                </span>
              )}
              {t.is_seed && (
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                  Starter discussion
                </span>
              )}
            </div>
            <h2 className="font-display mt-2 text-lg font-bold leading-snug text-slate-900">
              {t.title}
            </h2>
            <p className="mt-1 line-clamp-2 text-sm text-slate-600">
              {t.body?.split("\n").find((l) => l.trim()) || ""}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-[10px] font-bold text-white">
                  {initials(t.author_name)}
                </span>
                {t.author_name}
              </span>
              <span>{formatDate(t.created_at)}</span>
              <span className="font-medium text-slate-700">
                {t.replyCount} {t.replyCount === 1 ? "reply" : "replies"}
              </span>
              {t.site_url && <span>🔗 Has a live link</span>}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
