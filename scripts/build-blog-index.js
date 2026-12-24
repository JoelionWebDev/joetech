// scripts/build-blog-index.js
//
// Build-time index of every blog post: reads content/blog/*.mdx frontmatter
// and writes one static JSON file to public/blog-posts.json.
//
// Runs automatically before `next build` via the `prebuild` npm script and
// after install via `postinstall` (the Cloudflare build command does not run
// npm's prebuild hook, so postinstall is what generates the index there).
// A generated copy is committed as a fallback so a bare `next build` always
// resolves the import.
//
// Why an index file: lib/blog.js used to read the post files from disk on
// every request. That works on a normal Node server (Netlify) but Cloudflare
// Workers have no disk, so every blog read came back empty there. The index
// is bundled into the Worker at build time, so the blog list, sitemap and
// homepage previews work on Workers too. On Node the disk is still read
// first, so new posts appear immediately without a rebuild.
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
      updatedDate: data.updatedDate || data.publishDate || data.date || "",
      date: data.date || data.publishDate || "",
      readingTime: data.readingTime || data.readTime || "",
      readTime: data.readTime || data.readingTime || "",
      coverImage: data.coverImage || "",
      featured: Boolean(data.featured),
      noindex: data.noindex === true ? true : data.noindex === false ? false : undefined,
      // Needed by lib/indexing.js so non-self-canonical posts stay out
      // of the sitemap even when served from the bundled index.
      canonicalUrl: typeof data.canonicalUrl === "string" ? data.canonicalUrl : undefined,
    };
  })
  .sort((a, b) => new Date(b.publishDate || b.date) - new Date(a.publishDate || a.date));

fs.writeFileSync(OUT, JSON.stringify(posts));
console.log(`blog index: ${posts.length} posts -> public/blog-posts.json`);
