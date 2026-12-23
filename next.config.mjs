/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "**.fbcdn.net",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/Freelance",
        destination: "/blog/first-freelance-client",
        permanent: true,
      },
      {
        source: "/freelance",
        destination: "/blog/first-freelance-client",
        permanent: true,
      },
      {
        source: "/learnTech",
        destination: "/learn-tech",
        permanent: true,
      },
      {
        source: "/tenAiTools",
        destination: "/ten-ai-tools",
        permanent: true,
      },
      {
        source: "/blog/building-personal-brand-tech",
        destination: "/blog/building-personal-brand-tech-professional",
        permanent: true,
      },
      {
        source: "/blog/payment-systems-web-app-integration",
        destination: "/blog/integrating-payment-systems-web-app-overview",
        permanent: true,
      },
      {
        source: "/blog/app-testing-qa-guide",
        destination: "/blog/app-testing-qa-why-app-isnt-ready",
        permanent: true,
      },
      {
        source: "/blog/building-saas-product-founders",
        destination: "/blog/building-saas-product-founders-guide",
        permanent: true,
      },
      {
        source: "/blog/complete-mobile-app-development-process",
        destination: "/blog/complete-mobile-app-development-process-explained",
        permanent: true,
      },
      {
        source: "/blog/website-vs-web-app-difference",
        destination: "/blog/website-vs-web-app-difference-which-business-needs",
        permanent: true,
      },
      { source: "/blog/real-cost-website-nigeria-2026", destination: "/blog/website-cost-nigeria-2026", permanent: true },
      { source: "/blog/website-cost-lagos-2026", destination: "/blog/website-cost-nigeria-2026", permanent: true },
      { source: "/blog/how-to-use-google-business-profile-get-more-customers-nigeria", destination: "/blog/how-to-use-google-business-profile-get-customers-nigeria", permanent: true },
      { source: "/blog/how-to-set-up-google-business-profile-get-customers-nigeria", destination: "/blog/how-to-use-google-business-profile-get-customers-nigeria", permanent: true },
      { source: "/blog/how-to-set-up-google-business-profile-nigeria", destination: "/blog/how-to-use-google-business-profile-get-customers-nigeria", permanent: true },
      { source: "/blog/how-to-use-google-maps-business-profile-customers-nigeria", destination: "/blog/how-to-use-google-maps-get-found-nigeria", permanent: true },
      { source: "/blog/how-to-use-google-maps-business-profile-nigeria", destination: "/blog/how-to-use-google-maps-get-found-nigeria", permanent: true },
      { source: "/blog/how-to-get-more-google-reviews-small-business-nigeria", destination: "/blog/how-to-get-customer-reviews-google-business-profile-nigeria", permanent: true },
      { source: "/blog/how-to-collect-customer-reviews-google-nigeria", destination: "/blog/how-to-get-customer-reviews-google-business-profile-nigeria", permanent: true },
      { source: "/blog/how-to-collect-customer-reviews-nigeria", destination: "/blog/how-to-get-customer-reviews-google-business-profile-nigeria", permanent: true },
      { source: "/blog/whatsapp-business-api-vs-regular", destination: "/blog/whatsapp-business-app-vs-api-nigeria", permanent: true },
      { source: "/blog/how-to-run-whatsapp-broadcast-list-nigeria", destination: "/blog/how-to-run-whatsapp-broadcast-lists-without-spam-nigeria", permanent: true },
      { source: "/blog/how-to-use-whatsapp-broadcast-lists", destination: "/blog/how-to-run-whatsapp-broadcast-lists-without-spam-nigeria", permanent: true },
      { source: "/blog/how-to-manage-whatsapp-broadcast-list-nigeria", destination: "/blog/how-to-run-whatsapp-broadcast-lists-without-spam-nigeria", permanent: true },
      { source: "/blog/how-to-write-product-descriptions-that-sell", destination: "/blog/how-to-write-product-descriptions-that-sell-whatsapp", permanent: true },
      { source: "/blog/how-to-write-product-descriptions-that-sell-nigeria", destination: "/blog/how-to-write-product-descriptions-that-sell-whatsapp", permanent: true },
      { source: "/blog/how-to-write-product-descriptions-sell-nigeria", destination: "/blog/how-to-write-product-descriptions-that-sell-whatsapp", permanent: true },
      { source: "/blog/how-to-create-whatsapp-catalogue-products-nigeria", destination: "/blog/how-to-set-up-whatsapp-business-catalog-nigeria", permanent: true },
      { source: "/blog/how-to-set-up-website-contact-form-enquiries-nigeria", destination: "/blog/how-to-set-up-website-contact-form-nigeria", permanent: true },
      { source: "/blog/website-vs-web-app-difference-business-owners", destination: "/blog/website-vs-web-app-difference-which-business-needs", permanent: true },
      { source: "/blog/how-to-create-business-logo-for-free", destination: "/blog/how-to-create-logo-business-free", permanent: true },
      { source: "/blog/ai-chatbots-customer-service", destination: "/blog/ai-agents-vs-chatbots-small-business-nigeria", permanent: true },
      { source: "/blog/two-whatsapp-accounts-on-one-phone", destination: "/blog/how-to-use-two-whatsapp-accounts-one-phone", permanent: true },
      { source: "/blog/recover-a-hacked-facebook-or-instagram-account", destination: "/blog/how-to-recover-hacked-facebook-instagram-account", permanent: true },
      { source: "/blog/how-to-use-google-forms-take-orders-nigeria", destination: "/blog/how-to-take-orders-google-forms-nigeria", permanent: true },
      { source: "/blog/how-to-use-google-forms-collect-orders", destination: "/blog/how-to-take-orders-google-forms-nigeria", permanent: true },
      { source: "/blog/how-to-use-google-meet-client-calls-nigeria", destination: "/blog/how-to-use-google-meet-business-calls", permanent: true },
      { source: "/blog/how-to-use-google-keep-organise-business-notes", destination: "/blog/how-to-use-google-keep-organise-business-nigeria", permanent: true },
      { source: "/blog/how-to-design-social-media-posts-canva-nigeria", destination: "/blog/how-to-use-canva-design-social-media-posts-business", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
