// app/january-website/page.jsx
import Link from "next/link";

// Prerendered at build time — no per-request Worker CPU.
export const dynamic = "force-static";

export const metadata = {
  title: { absolute: "January Website ₦120,000 — One-Page Website + Google Profile + WhatsApp | Joetech" },
  description:
    "Lagos business owners: one-page professional website, Google Business Profile setup and WhatsApp button for ₦120,000, with a FREE New Year Promo Pack. ₦40,000 deposit, 5 slots only. Domain and hosting separate at registrar cost.",
  alternates: { canonical: "https://joetech360.ng/january-website" },
  openGraph: {
    title: "January Website ₦120,000 — Joetech",
    description:
      "One-page website + Google Business Profile + WhatsApp button. FREE New Year Promo Pack included. ₦40,000 deposit, 5 slots only.",
    url: "https://joetech360.ng/january-website",
  },
};

const WHATSAPP_URL =
  "https://wa.me/2348167099131?text=" +
  encodeURIComponent(
    "Hello Joetech, I want the January Website (₦120,000 promo). My business is:"
  );

const includes = [
  {
    title: "One-page professional website",
    body: "A fast, mobile-friendly page that presents your business, services and contact details properly — built by a developer, not left to a prompt.",
  },
  {
    title: "Google Business Profile setup",
    body: "Your business set up to be found on Google Search and Maps, so nearby customers can call, get directions and message you.",
  },
  {
    title: "WhatsApp button",
    body: "Visitors tap once and land in your WhatsApp, ready to enquire or order. No forms sitting unread.",
  },
  {
    title: "FREE New Year Promo Pack",
    body: "Included free with this offer: 3 flyers, a WhatsApp status video and captions to announce your new website.",
  },
];

const steps = [
  "Message Joetech on WhatsApp and tell us about your business.",
  "We confirm your slot and the exact domain/hosting cost before any deposit.",
  "Pay the ₦40,000 deposit and send your business details, photos and services.",
  "Your website is ready in 7 days; you pay the ₦80,000 balance when it is ready.",
];

const faqs = [
  {
    q: "How much is it in total?",
    a: "₦120,000 for the package: one-page website, Google Business Profile setup, WhatsApp button and the FREE New Year Promo Pack. You start with a ₦40,000 deposit and pay the ₦80,000 balance when your website is ready in 7 days.",
  },
  {
    q: "Is domain and hosting included?",
    a: "No. Domain and hosting are paid separately at registrar cost, in your own name. We tell you the exact amount before you pay any deposit, so there are no surprises.",
  },
  {
    q: "How many slots are available?",
    a: "5 slots only for this January offer. When they are filled, the offer closes.",
  },
  {
    q: "Who builds the website?",
    a: "Joetech (joetech360.ng), a Lekki web, branding and digital marketing agency founded by Igono Joel, a web developer with 6+ years of experience. Your site gets professional architecture, SEO basics, modern mobile-friendly design and testing — the things a generated page alone cannot take responsibility for.",
  },
  {
    q: "Can I see work Joetech has done?",
    a: "Yes. Joetech built the De Phantom Continental Hotel Group website (dephantomhotelgroup.com), with dedicated pages for each property so guests can check availability and reach each branch directly.",
  },
  {
    q: "What do you need from me?",
    a: "Your business name, services, location, phone/WhatsApp number and any photos or logo you have. We guide you through the rest on WhatsApp.",
  },
];

export default function JanuaryWebsitePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center">
          <p className="inline-block bg-white/15 rounded-full px-4 py-1 text-sm font-semibold mb-6">
            5 slots only · January offer
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-5">
            January Website — ₦120,000
          </h1>
          <p className="text-lg sm:text-xl text-blue-50 max-w-3xl mx-auto mb-4">
            We don&apos;t only build websites, we build brands digitally.
          </p>
          <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto mb-10">
            One-page professional website + Google Business Profile setup +
            WhatsApp button, with a FREE New Year Promo Pack
            included. Get found on Google and contacted on WhatsApp this
            January.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-full text-lg shadow-lg hover:bg-blue-50 transition-colors"
          >
            Claim a slot on WhatsApp
          </a>
          <p className="mt-5 text-blue-100 text-sm">
            Start with ₦40,000 deposit · Balance ₦80,000 when ready in 7 days
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
          What you get
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {includes.map((item) => (
            <div
              key={item.title}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-sm"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-600 dark:text-gray-400 mt-10">
          Domain and hosting are paid separately at registrar cost, in your
          own name. We tell you the exact amount before any deposit.
        </p>
      </section>

      {/* Brand */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">We don&apos;t only build websites, we build brands digitally.</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">Your website, Google profile, WhatsApp ordering, flyers and social presence work together as one brand customers can find, trust and contact.</p>
      </section>

      {/* Proof */}
      <section className="bg-gray-50 dark:bg-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-5">
            Built by Joetech, trusted by real businesses
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-5">
            Joetech built the{" "}
            <a
              href="https://www.dephantomhotelgroup.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-semibold"
            >
              De Phantom Continental Hotel Group
            </a>{" "}
            website, with dedicated pages for each property so guests can
            check availability and reach each branch directly.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Joetech (joetech360.ng) is a Lekki web, branding and digital
            marketing agency founded in February 2026 by Igono Joel, a web
            developer with 6+ years of experience.
          </p>
          <p className="mt-6">
            <Link href="/projects" className="text-blue-600 hover:underline">
              See our projects
            </Link>{" "}
            ·{" "}
            <Link href="/testimonials" className="text-blue-600 hover:underline">
              Client testimonials
            </Link>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
          How it works
        </h2>
        <ol className="space-y-5">
          {steps.map((step, i) => (
            <li key={step} className="flex gap-4">
              <span className="flex-none w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed pt-1">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 dark:bg-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">
            Questions, answered
          </h2>
          <div className="space-y-8">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-10 lg:p-14 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            5 slots. ₦40,000 deposit. Ready in 7 days.
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8">
            January customers start online. Make sure they find you, trust
            you, and can contact you on WhatsApp.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-full text-lg shadow-lg hover:bg-blue-50 transition-colors"
          >
            Message Joetech on WhatsApp
          </a>
          <p className="mt-5 text-blue-100 text-sm">
            Joetech · joetech360.ng · info@joetech360.ng
          </p>
        </div>
      </section>
    </main>
  );
}
