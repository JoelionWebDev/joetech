import Link from "next/link";

export const metadata = {
  title: "Question not found — Joetech Forum",
  robots: { index: false, follow: false },
};

export default function ForumNotFound() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-3xl font-bold text-slate-900">Question not found</h1>
        <p className="mt-3 text-slate-600">This forum question does not exist or has been moved.</p>
        <Link href="/forum" className="mt-6 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700">
          Browse all questions
        </Link>
      </div>
    </main>
  );
}
