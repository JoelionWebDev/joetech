import { getAllPosts, SITE_URL } from "../../lib/blog";
import BlogListClient from "./BlogListClient";

export async function generateMetadata() {
  return {
    title:
      "Blog — Tech Insights, AI Guides & Digital Marketing Tips | Joetech",
    description:
      "Explore Joetech's blog for expert insights on web development, app development, UI/UX design, digital marketing, and AI-powered tech education. Learn tech skills with AI.",
    alternates: { canonical: `${SITE_URL}/blog` },
    openGraph: {
      type: "website",
      title: "Joetech Blog — Tech Insights & AI-Powered Learning Guides",
      description:
        "Learn web development, app development, design, and digital marketing with AI. Expert guides and weekly tech insights from Joetech, Lagos.",
      url: `${SITE_URL}/blog`,
    },
    twitter: {
      card: "summary_large_image",
      title: "Joetech Blog — Tech Insights & AI Learning Guides",
      description:
        "Expert guides on web dev, app dev, UI/UX, and digital marketing with AI.",
    },
    // One static metadata set for the page. Filtered variants
    // (?page=, ?category=, ?tag=, ?search=) share the /blog canonical
    // above, so search engines consolidate them instead of indexing
    // each variant — the per-variant noindex this replaces is no
    // longer needed now that every variant serves the same static HTML.
    robots: { index: true, follow: true, "max-image-preview": "large" },
  };
}

// Fully static: prerendered once at build time. There is no `revalidate`
// and no `searchParams` here on purpose — either one would make every
// /blog request hit the server handler. Filtering, search and pagination
// happen in the browser (BlogListClient) from the build-time index at
// /blog-posts.json, so no /blog request ever reaches the server.
export default function BlogListingPage() {
  const allPosts = getAllPosts();
  const pick = (p) => ({
    slug: p.slug,
    title: p.title || "",
    excerpt: p.excerpt || "",
    category: p.category || "",
    tags: p.tags || [],
    publishDate: p.publishDate || p.date || "",
    readingTime: p.readingTime || p.readTime || "",
    coverImage: p.coverImage || "",
    featured: Boolean(p.featured),
  });
  // Only page 1 travels in the HTML. The full index (~700 KB) is a
  // separate static file fetched by the client component when needed.
  const initialPosts = allPosts.slice(0, 12).map(pick);
  const featured = allPosts.filter((p) => p.featured).slice(0, 2).map(pick);
  const categories = [
    ...new Set(allPosts.map((p) => p.category).filter(Boolean)),
  ];

  return (
    <BlogListClient
      initialPosts={initialPosts}
      totalCount={allPosts.length}
      categories={categories}
      featured={featured}
    />
  );
}
