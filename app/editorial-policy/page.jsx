import Link from "next/link";
export const dynamic = "force-static";
export const metadata = {
  title: "Editorial Policy — How Joetech Researches and Corrects Content",
  description: "How Joetech writes, sources, prices and corrects its guides: first-hand testing, named sources, dated updates and a clear corrections process.",
  alternates: { canonical: "https://joetech360.ng/editorial-policy" },
};
export default function EditorialPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Editorial Policy</h1>
        <p className="text-gray-700 leading-relaxed mb-5">Joetech (joetech360.ng) is a Lekki web, branding and digital marketing agency founded in February 2026 by Igono Joel, a web developer with 6+ years of experience. This page explains how our content is made.</p>
        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-3">How we write</h2>
        <p className="text-gray-700 leading-relaxed mb-5">Guides are written for Nigerian small businesses from our client work, tool testing and official documentation. We name tools and sources, date pricing examples, and label estimates as estimates. We do not invent statistics, quotations or client results.</p>
        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-3">Curation</h2>
        <p className="text-gray-700 leading-relaxed mb-5">In December 2026 we began curating our archive: only core website, SEO, marketing, branding, AI-tool and online-selling guides are offered to search engines, while older general business-setup articles remain available to readers but are no longer indexed. This keeps the indexed site focused on what Joetech actually does.</p>
        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-3">Corrections</h2>
        <p className="text-gray-700 leading-relaxed mb-5">Spot an error? Email <a className="text-blue-600 hover:underline" href="mailto:info@joetech360.ng">info@joetech360.ng</a> with the page URL. We review corrections and update the article date when we change substance.</p>
        <p className="mt-10"><Link href="/about" className="text-blue-600 hover:underline">About Joetech</Link> · <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link></p>
      </div>
    </main>
  );
}
