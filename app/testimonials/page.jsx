// app/testimonials/page.jsx
import { TestimonialCard } from "./TestimonialCard";

// Prerendered at build time — no per-request Worker CPU.
export const dynamic = "force-static";

export const metadata = {
  title: { absolute: "Client Testimonials — What Businesses Say About Joetech" },
  description:
    "Read what Nigerian businesses say about working with Joetech on websites, branding and digital marketing, from hotels and real estate to electrical services.",
  alternates: { canonical: "https://joetech360.ng/testimonials" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Client Testimonials — What Businesses Say About Joetech",
    description:
      "Real feedback from Joetech clients in hospitality, real estate and electrical services.",
    url: "https://joetech360.ng/testimonials",
  },
};

const testimonials = [
  {
    id: 1,
    name: "Mr Olusola Sanni",
    role: "Manager, De Phantom Continental Hotel Group",
    company: "De Phantom Continental Hotel Group",
    message:
      "Joetech rebuilt our hotel group's site with dedicated pages for each property and confirmed this page loads noticeably faster. What impressed me most is that guests can check availability and reach each branch directly — and we've seen more direct enquiries since launch.",
    rating: 5,
    image: "/testimony/dephantom-rep.jpeg",
    url: "https://www.dephantomhotelgroup.com",
  },
  {
    id: 2,
    name: "Engr. (Dr.) Jerry Patrick",
    role: "CEO, First Choice Afro Villa",
    company: "First Choice Afro Villa",
    message:
      "For a villa business, first impressions are everything. Joetech gave us a clean, elegant site that presents each property properly and loads fast on mobile, where most of our guests browse. Managing the content is straightforward now, and it has genuinely strengthened our brand.",
    rating: 5,
    image: "/testimony/firstchoice-rep.jpeg",
    url: "https://www.firstchoiceafrovilla.com",
  },
  {
    id: 3,
    name: "Mr Victor Ajaye",
    role: "Enamis Systems",
    company: "Enamis Systems",
    message:
      "As an electrical and smart solutions company, we needed a site that could explain six different services clearly and capture serious quote requests. Joetech delivered exactly that — the detailed quote form has brought in better-qualified leads, and the site is easy for our team to update.",
    rating: 5,
    image: "/testimony/enamis-logo.png",
    useLogo: true,
    url: "https://www.enamissystems.name.ng",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Clients Say
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say
            about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
}
