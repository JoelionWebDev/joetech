import Link from "next/link";
import { getForumTopics, getShowcases } from "../../lib/forum";
import { isSupabaseConfigured } from "../../lib/supabase/client";
import { SITE_URL } from "../../lib/site";
import ShowcaseForm from "./ShowcaseForm";
import { ForumAuthButton, ForumTopicList } from "./ForumClient";

// Static: prerendered with every topic at build time. Search/filter
// and signed-in state resolve in the browser (ForumClient), so this
// page never renders on demand or checks auth on the server.
export const dynamic = "force-static";

export const metadata = {
  title: "Tech Forum — Ask questions, show your builds | Joetech",
  description:
    "The Joetech tech forum: ask web, AI, SEO and freelancing questions, get answers from builders, and show the projects you built.",
  alternates: { canonical: `${SITE_URL}/forum` },
  openGraph: {
    type: "website",
    title: "Joetech Tech Forum — Ask + Build",
    description:
      "Ask tech questions, get real answers, and show what you built. Free for every Nigerian builder.",
    url: `${SITE_URL}/forum`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Joetech Tech Forum — Ask + Build",
    description:
      "Ask tech questions, get real answers, and show what you built.",
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return d || "";
  }
}

export default async function ForumPage() {
  const [topics, showcases] = await Promise.all([
    getForumTopics(),
    getShowcases(),
  ]);
  const live = isSupabaseConfigured();
  // Only serialisable fields cross to the client list component.
  const listTopics = topics.map((t) => ({
    slug: t.slug,
    title: t.title,
    body: t.body || "",
    category: t.category,
    solved: Boolean(t.solved),
    is_seed: Boolean(t.is_seed),
    author_name: t.author_name,
    created_at: t.created_at,
    replyCount: t.replyCount || 0,
    site_url: t.site_url || "",
  }));

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-4 pb-12 pt-14 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">
            Joetech Forum
          </p>
          <h1 className="font-display mt-2 text-4xl font-bold leading-tight sm:text-5xl">
            Ask. Build. Show it off.
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-blue-100">
            Stuck on a website, an AI tool, SEO or a client? Ask the question
            — and when you finish building something, show it to the community.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/forum/new"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-lg"
            >
              Ask a question →
            </Link>
            <ForumAuthButton />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {!live && (
          <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Preview mode.</strong> These are starter discussions to
            show how the forum works — real questions from members will appear
            here once sign-in is connected. Reading is open to everyone;
            posting opens with accounts.
          </div>
        )}

        <ForumTopicList topics={listTopics} />

        {/* Show your build */}
        <section className="mt-12 rounded-3xl bg-gradient-to-br from-slate-900 to-blue-950 p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold">
                Show your build 🚀
              </h2>
              <p className="mt-1 max-w-xl text-sm text-blue-100">
                Finished a website, an app or a tool? Share the live link and
                the stack — other builders will see it, and clients sometimes
                find their developer here.
              </p>
            </div>
            <ShowcaseForm />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {showcases.map((s) => (
              <article
                key={s.id}
                className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15"
              >
                <h3 className="font-display text-base font-bold leading-snug">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-blue-300">
                  {s.stack}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">
                  {s.description}
                </p>
                <a
                  href={s.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-white underline decoration-blue-300 underline-offset-2 hover:text-blue-200"
                >
                  Visit live site →
                </a>
                <p className="mt-3 text-xs text-blue-200/70">
                  Shared by {s.author_name}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
