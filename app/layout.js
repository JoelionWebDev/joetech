import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Script from "next/script";
import { PHONE_SCHEMA } from "../lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata = {
  verification: {
    google: "017dd4ca92c4e3ae",
  },
  title: {
    default:
      "Joetech — Web Dev, Branding & Digital Marketing Agency in Lagos, Nigeria",
    template: "%s | Joetech",
  },
  description:
    "Joetech is a Business Digital Branding agency based in Lekki, Lagos, Nigeria. We build websites, graphics & branding, advertising, and apps — and promote your brand digitally.",
  keywords: [
    "business digital branding Lagos",
    "web development Lagos",
    "digital marketing agency Nigeria",
    "branding agency Lagos",
    "Joetech",
    "app development Nigeria",
    "advertising agency Lagos",
    "Lekki digital agency",
  ],
  alternates: { canonical: "https://joetech360.ng" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Joetech",
    title: "Joetech — Business Digital Branding in Lagos, Nigeria",
    description:
      "Business Digital Branding agency based in Lekki, Lagos, Nigeria. Websites, graphics & branding, advertising, and apps — we build, design, and promote your brand digitally.",
    url: "https://joetech360.ng",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joetech — Web Dev, Branding & Digital Marketing Agency",
    description:
      "Web/app development, branding, and digital marketing agency based in Lekki, Lagos, Nigeria.",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  other: {
    monetag: "6dcf449a7b1c18b13902530309563e88", // moved the meta tag here
  },
};

const siteUrl = "https://joetech360.ng";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Joetech",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Web/app development, branding, and digital marketing agency based in Lekki, Lagos, Nigeria.",
  foundingDate: "2026-02",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lekki Phase 1",
    addressLocality: "Lekki",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE_SCHEMA,
    contactType: "customer service",
    availableLanguage: ["English"],
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=100094879577107",
    "https://www.youtube.com/@joetechstudio",
    "https://www.linkedin.com/in/igonojoe/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense verification */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7364299840292438"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <div className="print:hidden"><Navbar /></div>
        {children}
        <div className="print:hidden"><Footer /></div>

        {/* Schema.org */}
        <Script
          id="schema-org"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TKTH13W8EM"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TKTH13W8EM');
          `}
        </Script>

        {/* Monetag / MoneyTag Script - Correct way */}
        {/* <Script
          src="https://quge5.com/88/tag.min.js"
          data-zone="275492"
          data-cfasync="false"
          strategy="afterInteractive"
        /> */}

        {/* Monetag tag - nap5k (formerly joetech.name.ng - commented out 2027-01-01 per Joel) */}
        {/* <Script id="monetag-tag" strategy="afterInteractive">
          {`
            (function(s){s.dataset.zone='12200750',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
          `}
        </Script> */}

        {/* Monetag vignette - n6wxm (formerly joetech.name.ng - commented out 2027-01-01 per Joel) */}
        {/* <Script id="monetag-vignette" strategy="afterInteractive">
          {`
            (function(s){s.dataset.zone='12200757',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))
          `}
        </Script> */}
      </body>
    </html>
  );
}
