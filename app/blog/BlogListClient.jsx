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
