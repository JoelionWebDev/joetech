// scripts/build-blog-index.js
//
// Build-time index for the client-side /blog listing: reads every
// content/blog/*.mdx frontmatter field the listing needs and writes one
// static JSON file to public/blog-posts.json.
//
// Runs automatically before `next build` via the `prebuild` npm script,
// so the index is always current on every deploy. The file is generated,
// never committed — do not add it to a push list.
//
// Why a separate file: the full index is ~700 KB for 1,100+ posts. That
// must not travel inside the /blog HTML. As its own static file it is
// served from the CDN and fetched once by BlogListClient.
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const BLOG_DIR = path.join(__dirname, "..", "content", "blog");
const OUT = path.join(__dirname, "..", "public", "blog-posts.json");

const files = fs.existsSync(BLOG_DIR)
  ? fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"))
  : [];

const posts = files
  .map((f) => {
    const { data } = matter(fs.readFileSync(path.join(BLOG_DIR, f), "utf8"));
    return {
      slug: f.replace(/\.mdx$/, ""),
      title: data.title || "",
      excerpt: data.excerpt || "",
      category: data.category || "",
      tags: data.tags || [],
      publishDate: data.publishDate || data.date || "",
      readingTime: data.readingTime || data.readTime || "",
      coverImage: data.coverImage || "",
      featured: Boolean(data.featured),
    };
  })
  .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));

fs.writeFileSync(OUT, JSON.stringify(posts));
console.log(`blog index: ${posts.length} posts -> public/blog-posts.json`);
