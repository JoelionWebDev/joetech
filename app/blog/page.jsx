import { Suspense } from "react";
import { getAllPosts, SITE_URL } from "../../lib/blog";
import BlogListClient from "./BlogListClient";
import BlogListView from "./BlogListView";

// Fully static: prerendered at build time. Filtering, pagination and
// search run client-side from the static /blog-posts.json index, so
// /blog (and every ?page/?category/?tag/?search variant) costs no
// Worker CPU per request. Canonical points at /blog, so filtered
// variants stay out of the index as duplicates.
export const dynamic = "force-static";

export const metadata = {
  title: "Blog — Tech Insights, AI Guides & Digital Marketing Tips | Joetech",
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
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

function pick(post) {
  return {
    slug: post.slug,
    title: post.title || "",
    excerpt: post.excerpt || "",
    category: post.category || "",
    tags: post.tags || [],
    publishDate: post.publishDate || post.date || "",
    readingTime: post.readingTime || post.readTime || "",
    coverImage: post.coverImage || "",
    featured: Boolean(post.featured),
  };
}

export default function BlogListingPage() {
  const allPosts = getAllPosts();
  const initialPosts = allPosts.slice(0, 12).map(pick);
  const featured = allPosts.filter((p) => p.featured).slice(0, 2).map(pick);
  const allCategories = [
    ...new Set(allPosts.map((p) => p.category).filter(Boolean)),
  ];

  return (
    <Suspense
      fallback={
        <BlogListView
          allPosts={initialPosts}
          featured={featured}
          allCategories={allCategories}
        />
      }
    >
      <BlogListClient
        initialPosts={initialPosts}
        featured={featured}
        allCategories={allCategories}
      />
    </Suspense>
  );
}
