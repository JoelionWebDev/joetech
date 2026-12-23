// AdSense low-value-content remediation (balanced plan, Dec 2026).
// Visibility-preserving: most posts stay indexed. Only the worst
// templated setup/pricing siblings are noindexed (still live for readers).
// Restore a post: add slug to ALLOWLIST, or set noindex:false in frontmatter.
export const INDEX_ALLOWLIST = new Set([
  "christmas-week-flyers-whatsapp-status-small-business-nigeria",
]);
const WORST_SLUG = /(setup|pricing)/;
export function isIndexablePost(post) {
  if (!post || !post.slug) return false;
  if (post.noindex === true) return false;
  if (post.noindex === false) return true;
  if (INDEX_ALLOWLIST.has(post.slug)) return true;
  return !WORST_SLUG.test(post.slug);
}
