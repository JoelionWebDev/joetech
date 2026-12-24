// app/january-website/page.jsx
import Link from "next/link";

// Prerendered at build time — no per-request Worker CPU.
export const dynamic = "force-static";

export const metadata = {
  title: {
    absolute:
      "LIMITED-TIME JANUARY OFFER — JANUARY WEBSITE DEAL! Get Your Professional Website for Just ₦120,000 — Price: ₦120,000 you pay | Joetech",
  },
  description:
    "LIMITED-TIME JANUARY OFFER — JANUARY WEBSITE DEAL! Get your professional website for just ₦120,000. Price: ₦120,000 you pay, with a FREE New Year Promo Pack. ₦40,000 deposit, 5 slots only. Domain and hosting separate at registrar cost.",
  alternates: { canonical: "https://joetech360.ng/january-website" },
  openGraph: {
    title: "JANUARY WEBSITE DEAL! Get Your Professional Website for Just ₦120,000 — Joetech",
    description:
      "Professional business website + Google Business Profile + WhatsApp button. FREE New Year Promo Pack included. ₦40,000 deposit, 5 slots only.",
    url: "https://joetech360.ng/january-website",
  },
};

const WHATSAPP_URL =
  "https://wa.me/2348167099131?text=" +
  encodeURIComponent(
    "Hello Joetech, I want the January Website (price: ₦120,000 I pay). My business is:"
  );

function Icon({ children, className = "h-7 w-7" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

const icons = {
  website: (
    <Icon>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01M7 14h5M7 17h8" />
    </Icon>
  ),
  google: (
    <Icon>
      <path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.7" />
    </Icon>
  ),
  whatsapp: (
    <Icon>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9 8.8c.3 2.5 3.7 5.8 6.2 6.2l1.1-1.5 2.2 1c-.2 1.4-1.2 2.2-2.7 2.1C11.1 16.2 7.8 12.9 7.4 8.2 7.3 6.7 8.1 5.7 9.5 5.5l1 2.2L9 8.8Z" />
    </Icon>
  ),
  gift: (
    <Icon>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M5 12v8h14v-8M12 8v12M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3ZM12 8a3 3 0 1 0-3-3c0 2 3 3 3 3Z" />
    </Icon>
  ),
  shield: (
    <Icon className="h-5 w-5">
      <path d="M12 3l7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  ),
  check: (
    <Icon className="h-5 w-5">
      <path d="m5 12 4 4L19 6" />
    </Icon>
  ),
  spark: (
    <Icon className="h-5 w-5">
      <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </Icon>
  ),
};

const includes = [
  {
    icon: icons.website,
    eyebrow: "Your online home",
    title: "Professional business website",
    body: "A fast, mobile-friendly page that presents your business, services and contact details properly — built by a developer, not left to a prompt.",
    accent: "from-blue-600 to-cyan-500",
    soft: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  },
  {
    icon: icons.google,
    eyebrow: "Be found nearby",
    title: "Google Business Profile setup",
    body: "Your business set up to be found on Google Search and Maps, so nearby customers can call, get directions and message you.",
    accent: "from-violet-600 to-fuchsia-500",
    soft: "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  },
  {
    icon: icons.whatsapp,
    eyebrow: "Turn visits into chats",
    title: "WhatsApp button",
    body: "Visitors tap once and land in your WhatsApp, ready to enquire or order. No forms sitting unread.",
    accent: "from-emerald-500 to-green-600",
    soft: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  },
  {
    icon: icons.gift,
    eyebrow: "Included free",
    title: "FREE New Year Promo Pack",
    body: "Included free with this offer: 3 flyers, a WhatsApp status video and captions to announce your new website.",
    accent: "from-amber-500 to-orange-600",
    soft: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  },
];

const trustPoints = [
  "Professional architecture",
  "SEO basics included",
  "Modern mobile-first design",
  "Tested before handover",
];

const steps = [
  {
    title: "Message Joetech",
    body: "Tell us about your business on WhatsApp.",
  },
  {
    title: "Confirm your slot",
    body: "We confirm your slot and the exact domain/hosting cost before any deposit.",
  },
  {
    title: "Pay ₦40,000 deposit",
    body: "Send your business details, photos and services, then we start building.",
  },
  {
    title: "Ready in 7 days",
    body: "Your website is ready in 7 days; you pay the ₦80,000 balance when it is ready.",
  },
];

const faqs = [
  {
    q: "How much is it in total?",
    a: "Price: ₦120,000 you pay for the package: professional business website, Google Business Profile setup, WhatsApp button and the FREE New Year Promo Pack. You start with a ₦40,000 deposit and pay the ₦80,000 balance when your website is ready in 7 days.",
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

function WhatsAppButton({ children, className = "" }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-3 rounded-full bg-emerald-500 px-7 py-4 text-base font-extrabold text-white shadow-xl shadow-emerald-950/20 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-300/60 sm:px-9 sm:text-lg ${className}`}
    >
      <span className="transition-transform duration-300 group-hover:scale-110">
        {icons.whatsapp}
      </span>
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, body }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.28em] text-blue-600 dark:text-blue-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
          {body}
        </p>
      ) : null}
    </div>
  );
}

function ZohoLeadForm() {
  const inputClassName =
    "mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3.5 text-base text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500";
  const labelClassName =
    "block text-sm font-extrabold text-slate-800 dark:text-slate-100";

  return (
    <form
      id="webform7756771000000638668"
      action="https://crm.zoho.com/crm/WebToLeadForm"
      method="POST"
      name="WebToLeads7756771000000638668"
      data-wf-submit="checkMandatory7756771000000638668"
      acceptCharset="UTF-8"
      className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-6 text-left shadow-2xl shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900 sm:p-10"
    >
      <input
        type="hidden"
        name="xnQsjsdp"
        value="210f962caffa10c368cfcc52c62b491c3906f11c71efce25f9a45a328c6b21c6"
      />
      <input type="hidden" name="zc_gad" id="zc_gad" value="" />
      <input
        type="hidden"
        name="xmIwtLD"
        value="fbce5fa86453f8b8331d52ddc7412bd267ca6413e769a766aaac1cbe1df71be72c11d9af323071780613a2e063d008f6"
      />
      <input type="hidden" name="actionType" value="TGVhZHM=" />
      <input type="hidden" name="returnURL" value="null" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="Company" className={labelClassName}>
            Business name <span aria-hidden="true" className="text-rose-600">*</span>
          </label>
          <input
            id="Company"
            name="Company"
            type="text"
            autoComplete="organization"
            required
            placeholder="Your business name"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="First_Name" className={labelClassName}>
            First name
          </label>
          <input
            id="First_Name"
            name="First Name"
            type="text"
            autoComplete="given-name"
            placeholder="First name"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="Last_Name" className={labelClassName}>
            Last name <span aria-hidden="true" className="text-rose-600">*</span>
          </label>
          <input
            id="Last_Name"
            name="Last Name"
            type="text"
            autoComplete="family-name"
            required
            placeholder="Last name"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="Mobile" className={labelClassName}>
            WhatsApp number <span aria-hidden="true" className="text-rose-600">*</span>
          </label>
          <input
            id="Mobile"
            name="Mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            placeholder="e.g. 0803 000 0000"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="Phone" className={labelClassName}>
            Phone
          </label>
          <input
            id="Phone"
            name="Phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Alternative phone number"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="Email" className={labelClassName}>
            Email
          </label>
          <input
            id="Email"
            name="Email"
            type="email"
            autoComplete="email"
            placeholder="you@business.com"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="LEADCF1" className={labelClassName}>
            Service needed
          </label>
          <input
            id="LEADCF1"
            name="LEADCF1"
            type="text"
            placeholder="e.g. January Website"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="LEADCF66" className={labelClassName}>
            Budget (₦)
          </label>
          <input
            id="LEADCF66"
            name="LEADCF66"
            type="text"
            maxLength="16"
            data-wf-input="restrictNumber7756771000000638668"
            data-wf-chars="0-9.%-"
            inputMode="numeric"
            min="0"
            step="any"
            placeholder="e.g. 120000"
            className={inputClassName}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="Description" className={labelClassName}>
            Message
          </label>
          <textarea
            id="Description"
            name="Description"
            rows="5"
            placeholder="Tell us about your business and what the website should help customers do."
            className={`${inputClassName} resize-y`}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-base font-extrabold text-white shadow-xl shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
        >
          Request my January Website
        </button>
        <button
          type="reset"
          className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-4 font-bold text-slate-700 transition hover:border-slate-400 hover:text-slate-950 focus:outline-none focus:ring-4 focus:ring-slate-500/15 dark:border-slate-700 dark:text-slate-200 dark:hover:text-white"
        >
          Clear form
        </button>
      </div>

      <p className="mt-5 text-sm leading-6 text-slate-500 dark:text-slate-400">
        Fields marked * are required. We will use your details to respond to
        this enquiry.
      </p>
      <input type="text" style={{ display: "none" }} name="aG9uZXlwb3Q" defaultValue="" />
      <span
        id="wfConfig7756771000000638668"
        className="wfaWebformConfigAnchor"
        data-wf-config='{"formId":"7756771000000638668","actiononsubmit":2,"msgs":{"validEmail":"Please enter a valid email address.","cannotEmpty":"cannot be empty.","fileUpload":"Please select a file to upload.","cannotNone":"cannot be none."},"mndFields":[{"name":"Company","label":"Business"},{"name":"Last Name","label":"Last Name"},{"name":"Mobile","label":"WhatsApp"}],"isReCaptchaEnabled":false,"isNumberFieldUsed":true,"isCheckboxPresent":false,"isPrivacyTool":false,"isInvFieldUsed":true,"isDateFieldUsed":false,"type":0,"bindCaptchaFocusListener":false,"isCookieConsentFlowEnabled":true,"isCaptcha":false,"isfileUp":false,"isWebformsActionEnabled":true,"htmlFormName":"WebToLeads7756771000000638668","picklistPresent":false,"isZLiveDeskTracking":false}'
        data-ajax-replace-pending="true"
      ></span>
      <script src="https://crm.zoho.com/crm/javascript/webform-runtime.js"></script>
      <script
        id="wf_anal"
        src="https://crm.zohopublic.com/crm/WebFormAnalyticsServeServlet?rid=c9f3f2a0cd9cff134a708cb650979fa4f27016917f27cff14501927a44e21b7223cadcea62eea64fdf9b7e0ae7036d2cgidafc96fd83ccfd0afa02e91950c6df72a0f0ecfd0ce584e2ea3c370f9363bded8gid2c1da8cd584211e7875ef056a0ea6498abf36a4c598b24ad65e8577f7a6f4dbagid9a4a27f59c7029abe9dd66d7f6d9f7fd282e075aff9874d6b8edae1753840cd8&tw=054b17c9e87d3539d927b664cb522e44321c5f69fb1bdc8b10dd992eac7a57dd&version=v2"
      ></script>
    </form>
  );
}

export default function JanuaryWebsitePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 pb-24 text-slate-900 dark:bg-slate-950 dark:text-white md:pb-0">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20"
          style={{
            background:
              "radial-gradient(circle at 15% 10%, rgba(34,211,238,.42), transparent 34%), radial-gradient(circle at 85% 5%, rgba(217,70,239,.38), transparent 32%), radial-gradient(circle at 50% 110%, rgba(37,99,235,.55), transparent 45%), linear-gradient(135deg, #020617 0%, #172554 48%, #312e81 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)",
            backgroundSize: "54px 54px",
            maskImage: "linear-gradient(to bottom, black, transparent 88%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 88%)",
          }}
        />
        <div aria-hidden="true" className="absolute -left-24 top-40 -z-10 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-20 top-20 -z-10 h-80 w-80 rounded-full bg-fuchsia-500/25 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:pb-28 lg:pt-24">
          <div className="text-center lg:text-left">
            <div className="mb-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-100 shadow-lg backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,.95)]" />
                LIMITED-TIME JANUARY OFFER · 5 slots only
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/15 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-100 backdrop-blur">
                {icons.spark} FREE New Year Promo Pack
              </span>
            </div>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-cyan-200">
              Joetech · joetech360.ng
            </p>
            <h1 className="text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              JANUARY WEBSITE DEAL!
              <span className="mt-3 block bg-gradient-to-r from-cyan-300 via-blue-300 to-fuchsia-300 bg-clip-text text-transparent">
                Get Your Professional Website for Just ₦120,000
              </span>
            </h1>
            <p className="mt-5 text-lg font-extrabold text-emerald-300 sm:text-xl">
              Price: ₦120,000 you pay — start with a ₦40,000 deposit.
            </p>

            <p className="mx-auto mt-7 max-w-2xl text-xl font-semibold leading-8 text-white sm:text-2xl lg:mx-0">
              We don&apos;t only build websites, we build brands digitally.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg lg:mx-0">
              Professional business website + Google Business Profile setup +
              WhatsApp button, with a FREE New Year Promo Pack included. Get
              found on Google and contacted on WhatsApp this January.
            </p>

            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <WhatsAppButton>Claim a slot on WhatsApp</WhatsAppButton>
              <a
                href="#what-you-get"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/25"
              >
                See what you get ↓
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold text-blue-100 lg:justify-start">
              <span className="inline-flex items-center gap-2 text-emerald-300">
                {icons.shield} ₦40,000 deposit to start
              </span>
              <span>₦80,000 balance when ready</span>
              <span>Ready in 7 days</span>
            </div>
          </div>

          {/* Offer card */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/35 via-blue-600/20 to-fuchsia-500/35 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
              <div className="rounded-[1.55rem] bg-white p-6 text-slate-950 shadow-2xl dark:bg-slate-900 dark:text-white sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-blue-600 dark:text-blue-400">
                      LIMITED-TIME JANUARY OFFER
                    </p>
                    <p className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Price: ₦120,000 you pay</p>
                    <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      Start with ₦40,000 deposit
                    </p>
                  </div>
                  <span className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-3 text-white shadow-lg shadow-blue-600/30">
                    {icons.website}
                  </span>
                </div>

                <div className="mt-7 space-y-3">
                  {includes.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-800/70"
                    >
                      <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl ${item.soft}`}>
                        {item.icon}
                      </span>
                      <span className="font-bold leading-6">{item.title}</span>
                      <span className="ml-auto flex-none text-emerald-500">{icons.check}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl bg-slate-950 py-4 text-center text-white dark:divide-slate-700 dark:bg-slate-800">
                  <div className="px-2">
                    <p className="text-xl font-black sm:text-2xl">5</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-300">Slots</p>
                  </div>
                  <div className="px-2">
                    <p className="text-xl font-black sm:text-2xl">7 days</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-300">Delivery</p>
                  </div>
                  <div className="px-2">
                    <p className="text-xl font-black sm:text-2xl">₦40k</p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-300">Deposit</p>
                  </div>
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Domain and hosting are paid separately at registrar cost, in
                  your own name. Exact amount confirmed before any deposit.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-slate-950/35 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-3 px-4 py-5 text-center text-xs font-bold uppercase tracking-[0.14em] text-blue-100 sm:px-6 md:grid-cols-4 lg:px-8">
            {trustPoints.map((point) => (
              <span key={point} className="inline-flex items-center justify-center gap-2">
                <span className="text-emerald-300">{icons.check}</span>
                {point}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section id="what-you-get" className="relative mx-auto max-w-7xl scroll-mt-8 px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Everything working together"
          title="What you get"
          body="Not just a page online — a complete path from Google search to a WhatsApp conversation with your business."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {includes.map((item, index) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900 sm:p-9"
            >
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accent}`} />
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/5 transition duration-500 group-hover:scale-150" />
              <div className="relative flex items-start justify-between gap-5">
                <span className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-xl`}>
                  {item.icon}
                </span>
                <span className="text-5xl font-black text-slate-100 dark:text-slate-800">
                  0{index + 1}
                </span>
              </div>
              <p className="relative mt-7 text-xs font-extrabold uppercase tracking-[0.24em] text-blue-600 dark:text-blue-400">
                {item.eyebrow}
              </p>
              <h3 className="relative mt-3 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="relative mt-4 leading-8 text-slate-600 dark:text-slate-300">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-4xl items-start gap-4 rounded-3xl border border-blue-200 bg-blue-50 p-6 text-left dark:border-blue-900 dark:bg-blue-950/50 sm:items-center sm:p-7">
          <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/25">
            {icons.shield}
          </span>
          <p className="leading-7 text-slate-700 dark:text-blue-100">
            <strong className="text-slate-950 dark:text-white">No surprise costs.</strong>{" "}
            Domain and hosting are paid separately at registrar cost, in your
            own name. We tell you the exact amount before any deposit.
          </p>
        </div>
      </section>

      {/* Brand statement */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] bg-slate-950 px-6 py-16 text-center text-white shadow-2xl sm:px-10 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(circle at 12% 20%, rgba(34,211,238,.35), transparent 30%), radial-gradient(circle at 88% 80%, rgba(217,70,239,.32), transparent 32%), linear-gradient(120deg, #020617, #172554 55%, #2e1065)",
            }}
          />
          <div className="relative mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-cyan-100">
              {icons.spark} The Joetech difference
            </span>
            <h2 className="mt-7 text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              We don&apos;t only build websites,
              <span className="block bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent">
                we build brands digitally.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
              Your website, Google profile, WhatsApp ordering, flyers and
              social presence work together as one brand customers can find,
              trust and contact.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3 text-sm font-bold">
              {["Website", "Google profile", "WhatsApp", "Flyers", "Social presence"].map((item) => (
                <span key={item} className="rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[.92fr_1.08fr]">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.28em] text-blue-600 dark:text-blue-400">
              Real work. Real business.
            </p>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              Built by Joetech, trusted by real businesses
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Joetech built the{" "}
              <a
                href="https://www.dephantomhotelgroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-blue-600 underline decoration-blue-300 decoration-2 underline-offset-4 hover:text-blue-500 dark:text-blue-400"
              >
                De Phantom Continental Hotel Group
              </a>{" "}
              website, with dedicated pages for each property so guests can
              check availability and reach each branch directly.
            </p>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              Joetech (joetech360.ng) is a Lekki web, branding and digital
              marketing agency founded in February 2026 by Igono Joel, a web
              developer with 6+ years of experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-100"
              >
                See our projects <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 font-bold text-slate-900 transition hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:text-blue-300"
              >
                Client testimonials
              </Link>
            </div>
          </div>

          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-violet-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-950/10 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-800/70">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-3 truncate rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-500 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                  dephantomhotelgroup.com
                </span>
              </div>
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-950 p-7 text-white sm:p-10">
                <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-300/25 blur-3xl" />
                <p className="relative text-xs font-extrabold uppercase tracking-[0.26em] text-cyan-200">
                  Featured Joetech project
                </p>
                <h3 className="relative mt-4 max-w-md text-3xl font-black leading-tight sm:text-4xl">
                  De Phantom Continental Hotel Group
                </h3>
                <p className="relative mt-4 max-w-lg leading-7 text-blue-100">
                  Dedicated property pages that help guests check availability
                  and reach each branch directly.
                </p>
                <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
                  {["Property pages", "Direct contact", "Mobile-ready"].map((item) => (
                    <span key={item} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center text-sm font-bold backdrop-blur">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-slate-200 text-center dark:divide-slate-800">
                <div className="px-3 py-6">
                  <p className="text-2xl font-black text-slate-950 dark:text-white">6+</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Years building</p>
                </div>
                <div className="px-3 py-6">
                  <p className="text-2xl font-black text-slate-950 dark:text-white">Lekki</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Lagos agency</p>
                </div>
                <div className="px-3 py-6">
                  <p className="text-2xl font-black text-slate-950 dark:text-white">2026</p>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Joetech founded</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-900/60 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Simple from start to launch"
            title="How it works"
            body="Four clear steps. You always know the cost, what we need from you, and when your website will be ready."
          />

          <ol className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div aria-hidden="true" className="absolute left-8 right-8 top-10 hidden h-px bg-gradient-to-r from-blue-200 via-violet-300 to-emerald-200 xl:block dark:from-blue-900 dark:via-violet-800 dark:to-emerald-900" />
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="group relative rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
              >
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-xl font-black text-white shadow-xl shadow-blue-600/25 transition duration-300 group-hover:scale-110">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-xl font-black text-slate-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Before you message us"
          title="Questions, answered"
          body="Clear answers on price, timing, domain and hosting — before you pay anything."
        />

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.q}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 font-extrabold text-slate-950 marker:hidden dark:text-white sm:px-8 sm:py-6 [&::-webkit-details-marker]:hidden">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-blue-50 text-sm font-black text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {index + 1}
                </span>
                <span className="flex-1 text-base sm:text-lg">{faq.q}</span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-slate-950 text-xl font-light text-white transition duration-300 group-open:rotate-45 dark:bg-white dark:text-slate-950"
                >
                  +
                </span>
              </summary>
              <div className="border-t border-slate-100 px-6 pb-6 pt-5 dark:border-slate-800 sm:px-8 sm:pb-8">
                <p className="pl-0 leading-8 text-slate-600 dark:text-slate-300 sm:pl-14">
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Lead form */}
      <section
        id="request-website"
        className="scroll-mt-8 border-y border-slate-200 bg-slate-100 px-4 py-20 dark:border-slate-800 dark:bg-slate-900/60 sm:px-6 lg:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Start here"
            title="Request your January Website"
            body="Tell us about your business and we will follow up on WhatsApp to confirm your slot and the exact domain and hosting cost before any deposit."
          />
          <ZohoLeadForm />
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center text-white shadow-2xl sm:px-10 lg:py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 15% 15%, rgba(52,211,153,.38), transparent 30%), radial-gradient(circle at 85% 10%, rgba(217,70,239,.35), transparent 32%), linear-gradient(125deg, #082f49 0%, #1d4ed8 48%, #6d28d9 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,.85) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <div className="relative mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-100 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              January slots are limited
            </span>
            <h2 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              5 slots. ₦40,000 deposit.
              <span className="block text-cyan-200">Ready in 7 days.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
              January customers start online. Make sure they find you, trust
              you, and can contact you on WhatsApp.
            </p>
            <WhatsAppButton className="mt-9">Message Joetech on WhatsApp</WhatsAppButton>
            <p className="mt-6 text-sm font-semibold text-blue-100">
              Joetech · joetech360.ng · info@joetech360.ng
            </p>
          </div>
        </div>
      </section>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-slate-950/90 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-18px_45px_rgba(2,6,23,.35)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-black text-white">January Website Deal · Price: ₦120,000 you pay</p>
            <p className="mt-0.5 truncate text-xs font-semibold text-blue-200">
              ₦40,000 deposit · 5 slots only
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-none items-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/30 transition active:scale-[.98]"
          >
            <span aria-hidden="true">{icons.whatsapp}</span>
            WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
