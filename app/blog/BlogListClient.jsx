"use client";
// Client wrapper: reads ?page/?category/?tag/?search and loads the
// full static /blog-posts.json index for filtering/pagination/search
// in the browser — no per-request server render, no Worker CPU.
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import BlogListView from "./BlogListView";

export default function BlogListClient({ initialPosts, featured, allCategories }) {
  const params = useSearchParams();
  const [allPosts, setAllPosts] = useState(initialPosts);
  // Filtered variants (?tag=/?search=/?category=/?page=) must not be
  // indexed — empty tag pages were discovered by Google (GSC 2026-12-20).
  useEffect(() => {
    const filtered = ["tag", "search", "category", "page"].some((k) => params.get(k));
    if (!filtered) return;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, follow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [params]);
  useEffect(() => {
    let cancelled = false;
    fetch("/blog-posts.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (!cancelled && Array.isArray(data) && data.length) setAllPosts(data); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  return (
    <BlogListView
      allPosts={allPosts}
      featured={featured}
      allCategories={allCategories}
      page={parseInt(params.get("page")) || 1}
      category={params.get("category") || ""}
      tag={params.get("tag") || ""}
      search={params.get("search") || ""}
    />
  );
}
