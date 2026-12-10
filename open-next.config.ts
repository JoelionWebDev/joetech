// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default defineCloudflareConfig({
	// R2 incremental cache: prerendered pages (blog posts, ISR pages) are
	// stored in the `joetech-cache` R2 bucket and served from there.
	// Without this, the Worker has no cache to serve them from and must
	// re-render every dynamic-route page on each request — which fails for
	// pages that read files from disk (blog posts 404).
	// See https://opennext.js.org/cloudflare/caching for more details
	incrementalCache: r2IncrementalCache,
});
