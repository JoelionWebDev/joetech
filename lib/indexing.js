// AdSense low-value-content remediation (Phase 0, Dec 2026).
// Reversible, code-level curation: posts stay live for readers, but only
// core Joetech topics are offered to search engines / AdSense review.
// To restore a post: add its slug to ALLOWLIST, or set noindex:false
// in its frontmatter. To force-hide: noindex:true in frontmatter.
export const INDEX_ALLOWLIST = new Set([
  "christmas-week-flyers-whatsapp-status-small-business-nigeria",
]);
const CORE_CATEGORIES = new Set([
  "Digital Marketing","Web Development","AI & Productivity","Online Selling",
  "Tech Education","Social Media","Social Media Marketing","Websites",
  "Marketing","Business Tools",
]);
const CORE_SLUG = /(website|seo|google|whatsapp|social|marketing|branding|chatgpt|software|ecommerce|hosting|domain|wordpress|shopify|instagram|facebook|linkedin|tiktok|youtube|content|advert|digital|online)/;
const OFF_TOPIC_SLUG = /(setup|pricing|production|farming|repair|workshop)/;
export function isIndexablePost(post) {
  if (!post || !post.slug) return false;
  if (post.noindex === true) return false;
  if (post.noindex === false) return true;
  if (INDEX_ALLOWLIST.has(post.slug)) return true;
  return CORE_CATEGORIES.has(post.category) && CORE_SLUG.test(post.slug) && !OFF_TOPIC_SLUG.test(post.slug);
}
