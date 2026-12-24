// AdSense low-value-content remediation (balanced plan, Dec 2026) +
// sitemap hygiene (24 Dec 2026): the sitemap must only list indexable,
// self-canonical URLs that return 200. Excluded, still live for readers:
//  - templated setup/pricing siblings (noindexed, balanced plan)
//  - permanent-redirect sources (lib/redirects.js) — they 308 elsewhere
//  - posts whose canonical points at a different page on this site
// Restore a setup/pricing post: add slug to ALLOWLIST, or set
// noindex:false in frontmatter. Redirect/canonical exclusions cannot be
// overridden that way — fix the redirect/canonical instead.
import { REDIRECT_SOURCE_SLUGS } from "./redirects.js";

const SITE_URL = "https://joetech360.ng";

export const INDEX_ALLOWLIST = new Set([
  "christmas-week-flyers-whatsapp-status-small-business-nigeria",
]);
const WORST_SLUG = /(setup|pricing)/;

export function isIndexablePost(post) {
  if (!post || !post.slug) return false;
  // Redirect sources never belong in the sitemap, whatever frontmatter says.
  if (REDIRECT_SOURCE_SLUGS.has(post.slug)) return false;
  // Non-self canonical on this site: the canonical target is the indexable
  // URL, not this one. (Off-site/stale canonicals fall back to self in
  // canonicalFor, so they stay indexable.)
  const canonical = post.canonicalUrl;
  if (typeof canonical === "string" && canonical.startsWith(SITE_URL)) {
    const normalized = canonical.replace(/\/$/, "");
    if (normalized !== `${SITE_URL}/blog/${post.slug}`) return false;
  }
  if (post.noindex === true) return false;
  if (post.noindex === false) return true;
  if (INDEX_ALLOWLIST.has(post.slug)) return true;
  return !WORST_SLUG.test(post.slug);
}
