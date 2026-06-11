import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Phone, MapPin, Clock, Gauge, Star, ChevronDown } from "lucide-react";
import { ROUTES, FLEET, FAQS, BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

const ROUTE_DETAILS: Record<string, {
  desc: string;
  highlights: string[];
  tips: string[];
  faqs: { q: string; a: string }[];
}> = {
  "indore-to-ujjain": {
    desc: "Indore to Ujjain is one of the most sought-after religious routes in Madhya Pradesh. The journey takes you to the sacred city of Mahakaleshwar, home to one of the 12 Jyotirlingas. Dharvika provides reliable, comfortable taxis for this 55 km journey.",
    highlights: ["Mahakaleshwar Temple", "Bhasma Aarti at dawn", "Mahakal Corridor", "Ram Ghat", "Harsiddhi Temple", "Kal Bhairav Temple"],
    tips: ["Book early morning departure for Bhasma Aarti", "Round trip recommended", "Bhasma Aarti bookings open 1 month in advance"],
    faqs: [
      { q: "What is the taxi fare from Indore to Ujjain?", a: "One-way taxi fare from Indore to Ujjain starts from ₹1,200 for a sedan. Innova Crysta starts from ₹1,800. Contact us for exact fare." },
      { q: "How long does it take from Indore to Ujjain?", a: "The distance is approximately 55 km and travel time is about 1.5 hours depending on traffic." },
      { q: "Do you offer Indore to Ujjain round trip?", a: "Yes, round trips start from ₹2,200 for sedan. Driver waits during your darshan." },
    ],
  },
  "indore-to-omkareshwar": {
    desc: "Omkareshwar is a sacred island where the holy Narmada River takes the shape of the Hindu symbol 'Om'. Located 80 km from Indore, it houses the Omkareshwar Jyotirlinga. Dharvika offers premium taxis for this spiritual journey.",
    highlights: ["Omkareshwar Jyotirlinga", "Narmada River cruise", "Om Island", "Kedareshwar Temple", "Siddhnath Temple", "Mamleshwar Temple"],
    tips: ["Start early morning to avoid rush", "Carry comfortable walking shoes for temple ghats", "Return trips available from temple"],
    faqs: [
      { q: "What is the taxi fare from Indore to Omkareshwar?", a: "One-way taxi fare starts from ₹1,600. Round trip from ₹2,800. Contact us for exact fare based on vehicle." },
      { q: "How far is Omkareshwar from Indore?", a: "Omkareshwar is approximately 80 km from Indore and takes about 2 hours by cab." },
    ],
  },
  "indore-to-maheshwar": {
    desc: "Maheshwar, the ancient capital of Ahilyabai Holkar, sits on the northern bank of the Narmada River. Famous for its stunning ghats, Maheshwar Fort, and world-famous Maheshwari sarees. Only 90 km from Indore.",
    highlights: ["Ahilya Fort", "Maheshwar Ghats", "Narmada Aarti", "Rajwada Palace", "Maheshwari Textile", "Baneshwar Temple"],
    tips: ["Best visited in morning for ghat photography", "Narmada Aarti is beautiful at sunset", "Combine with Omkareshwar for a full day trip"],
    faqs: [
      { q: "What is the distance from Indore to Maheshwar?", a: "Maheshwar is 90 km from Indore, approximately 2.5 hours by taxi." },
      { q: "What is the taxi fare from Indore to Maheshwar?", a: "One-way taxi starts from ₹1,800. Round trip with waiting from ₹3,200." },
    ],
  },
  "indore-to-mandu": {
    desc: "Mandu (Mandavgad) is a stunning hill fort complex known for its Afghan architecture, massive ramparts, and romantic history of Baz Bahadur and Rani Roopmati. Located 100 km from Indore.",
    highlights: ["Jahaz Mahal", "Hindola Mahal", "Rani Roopmati Pavilion", "Baz Bahadur Palace", "Jama Masjid Mandu", "Ashrafi Mahal"],
    tips: ["Carry water and snacks", "Best during monsoon for lush greenery", "Hire a local guide at Mandu gate"],
    faqs: [
      { q: "How far is Mandu from Indore?", a: "Mandu is approximately 100 km from Indore, about 2.5 hours by cab." },
      { q: "What is the taxi fare from Indore to Mandu?", a: "One-way taxi fare from ₹2,000. Full day round trip from ₹3,600." },
    ],
  },
  "indore-to-pachmarhi": {
    desc: "Pachmarhi is Madhya Pradesh's only hill station, located in the Satpura Range at an altitude of 1,067m. Known for its waterfalls, caves, and colonial history. Located 250 km from Indore.",
    highlights: ["Bee Falls", "Dhupgarh Peak", "Jata Shankar Cave", "Pandav Caves", "Satpura Tiger Reserve", "Duchess Falls"],
    tips: ["Best season October to March", "Book 2-3 day package for full experience", "Carry warm clothes for evenings"],
    faqs: [
      { q: "How far is Pachmarhi from Indore?", a: "Pachmarhi is approximately 250 km from Indore, about 5 hours by taxi." },
      { q: "What is the taxi fare from Indore to Pachmarhi?", a: "One-way taxi fare starts from ₹4,500. Day trip not recommended — book 2-day package." },
    ],
  },
  "indore-to-bhopal": {
    desc: "Bhopal, the City of Lakes and capital of Madhya Pradesh, is 190 km from Indore. Home to the Bhimbetka rock shelters, Van Vihar, Upper Lake, and excellent cuisine.",
    highlights: ["Upper Lake (Bada Talab)", "Van Vihar National Park", "Bhimbetka Rock Shelters", "Shaukat Mahal", "Taj-ul-Masajid", "State Museum"],
    tips: ["One-way or round trip available", "Bhimbetka is a UNESCO World Heritage Site — must visit", "Good highway, 3.5 hour comfortable journey"],
    faqs: [
      { q: "What is the taxi fare from Indore to Bhopal?", a: "Taxi fare starts from ₹3,500 for sedan (one-way). Innova from ₹4,500. Contact for exact fare." },
      { q: "How long is Indore to Bhopal by taxi?", a: "Distance is 190 km, takes approximately 3.5 hours on NH47." },
    ],
  },
  "indore-to-gwalior": {
    desc: "Gwalior, known for its magnificent fort and cultural heritage, is 430 km from Indore. An overnight journey or early departure is recommended for this historic city.",
    highlights: ["Gwalior Fort", "Jai Vilas Palace", "Tansen Tomb", "Sas Bahu Temple", "Man Singh Palace"],
    tips: ["Recommended to start early morning", "Stay overnight for comfortable sightseeing", "Gwalior Fort requires 3-4 hours to explore"],
    faqs: [
      { q: "What is the taxi fare from Indore to Gwalior?", a: "Taxi fare starts from ₹7,500 for sedan. Distance is 430 km." },
    ],
  },
  "indore-to-ratlam": {
    desc: "Ratlam, famous for its sev and historical significance, is 130 km from Indore. Quick 2.5-hour journey by comfortable taxi.",
    highlights: ["Ratlam Sev", "Sailana Wildlife Sanctuary", "Bajranggarh Fort", "Neemuch Mata Temple"],
    tips: ["Quick day trip possible", "Try famous Ratlami sev on the way back"],
    faqs: [
      { q: "What is the taxi fare from Indore to Ratlam?", a: "Taxi fare starts from ₹2,500 for sedan. Distance is 130 km, 2.5 hours." },
    ],
  },
  "indore-to-dewas": {
    desc: "Dewas is a major industrial and cultural hub just 35 km from Indore. Quick 45-minute journey for business or leisure.",
    highlights: ["Dewas Tekri Temple", "Industrial Area", "Chamunda Mata Temple"],
    tips: ["Quick trip — can be done in under an hour", "Good for day business trips"],
    faqs: [
      { q: "What is the taxi fare from Indore to Dewas?", a: "Taxi fare starts from ₹800 for sedan. Distance is 35 km, 45 minutes." },
    ],
  },
  "indore-to-khandwa": {
    desc: "Khandwa, the hometown of Kishore Kumar and Hoshangabad district, is 130 km from Indore. Known for temples and Narmada ghats.",
    highlights: ["Omkareshwar nearby", "Kishore Kumar's hometown", "Narmada Ghats", "Jhiri Mata Temple"],
    tips: ["Combine with Omkareshwar trip", "Comfortable 2.5-hour journey"],
    faqs: [
      { q: "What is the fare from Indore to Khandwa?", a: "Taxi fare starts from ₹2,500. Distance 130 km, travel time 2.5 hours." },
    ],
  },
  "indore-to-khargone": {
    desc: "Khargone is known for the sacred Anandeshwar Temple and proximity to Maheshwar. Located 115 km from Indore.",
    highlights: ["Anandeshwar Temple", "Maheshwar nearby", "Narmada River Ghats"],
    tips: ["Combine with Maheshwar trip", "Good road via NH47"],
    faqs: [
      { q: "What is the fare from Indore to Khargone?", a: "Taxi fare starts from ₹2,200. Distance 115 km, approximately 2.5 hours." },
    ],
  },
  "indore-to-burhanpur": {
    desc: "Burhanpur, the historic Mughal city on the Tapti River, is 170 km from Indore. Known for Shahi Qila and beautiful architecture.",
    highlights: ["Shahi Qila Burhanpur", "Asirgarh Fort", "Jama Masjid", "Tapti River Ghats"],
    tips: ["Asirgarh Fort visit requires 4WD inside fort", "Good road via NH52"],
    faqs: [
      { q: "What is the fare from Indore to Burhanpur?", a: "Taxi fare starts from ₹3,200. Distance 170 km, approximately 3.5 hours." },
    ],
  },
  "indore-to-jabalpur": {
    desc: "Jabalpur, gateway to Kanha and Bandhavgarh National Park, is 340 km from Indore. Known for the famous Marble Rocks at Bhedaghat.",
    highlights: ["Bhedaghat Marble Rocks", "Dhuandhar Waterfall", "Kanha National Park (nearby)", "Madan Mahal Fort"],
    tips: ["Book overnight stay", "Best season October-March for marble rocks", "Narmada boat ride at Bhedaghat is must"],
    faqs: [
      { q: "What is the fare from Indore to Jabalpur?", a: "Taxi fare starts from ₹6,000. Distance 340 km, approximately 6 hours." },
    ],
  },
  "indore-to-chhindwara": {
    desc: "Chhindwara in the Satpura Range is 280 km from Indore. Gateway to Pench Tiger Reserve and beautiful Satpura forests.",
    highlights: ["Pench Tiger Reserve (nearby)", "Tamia Hills", "Jatashankar Temple", "Patalkot Valley"],
    tips: ["Combine with Pachmarhi trip", "Best season November-March"],
    faqs: [
      { q: "What is the fare from Indore to Chhindwara?", a: "Taxi fare starts from ₹5,500. Distance 280 km, approximately 5.5 hours." },
    ],
  },
};

export async function generateStaticParams() {
  return ROUTES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const route = ROUTES.find((r) => r.slug === slug);
  if (!route) return { title: "Route Not Found" };

  return {
    title: `${route.from} to ${route.to} Taxi | Cab Service ${route.fare} | Dharvika Travels`,
    description: `Book ${route.from} to ${route.to} taxi at best price. ${route.distance} • ${route.time} • Starts from ${route.fare}. AC cab, professional driver. Call ${BUSINESS.phone}.`,
    keywords: [`${route.from.toLowerCase()} to ${route.to.toLowerCase()} taxi`, `${route.to.toLowerCase()} cab from ${route.from.toLowerCase()}`, `${route.from.toLowerCase()} to ${route.to.toLowerCase()} cab fare`, `${route.to.toLowerCase()} taxi booking indore`],
    openGraph: {
      title: `${route.from} to ${route.to} Taxi — Dharvika Travels`,
      description: `${route.distance} • ${route.time} • From ${route.fare}. Book now on WhatsApp.`,
    },
  };
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = ROUTES.find((r) => r.slug === slug);
  if (!route) notFound();

  const details = ROUTE_DETAILS[slug] || {
    desc: `Comfortable taxi service from ${route.from} to ${route.to}. ${route.distance} journey in ${route.time}. Professional driver, AC vehicle.`,
    highlights: [`${route.to} City`, "Professional Driver", "AC Vehicle", "Comfortable Journey"],
    tips: ["Book in advance for guaranteed availability", "WhatsApp booking for instant confirmation"],
    faqs: [
      { q: `What is the taxi fare from ${route.from} to ${route.to}?`, a: `Taxi fare starts from ${route.fare}. Contact us on WhatsApp for exact fare based on vehicle type.` },
      { q: `How long does it take from ${route.from} to ${route.to}?`, a: `The distance is ${route.distance} and travel time is approximately ${route.time}.` },
    ],
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${route.from} to ${route.to} Taxi Service`,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      address: { "@type": "PostalAddress", addressLocality: "Indore", addressRegion: "Madhya Pradesh", addressCountry: "IN" },
    },
    areaServed: [route.from, route.to],
    description: details.desc,
    offers: {
      "@type": "Offer",
      price: route.fare.replace(/[₹,]/g, ""),
      priceCurrency: "INR",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...details.faqs, ...FAQS.slice(0, 5)].map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />

      <div className="min-h-screen bg-[#0B0B0B]">
        {/* Hero */}
        <div className="relative pt-24 pb-16 bg-[#080808] border-b border-white/[0.06]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#D94A4A]/5 to-transparent pointer-events-none" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/routes" className="inline-flex items-center gap-2 text-[#B0B0B0] hover:text-white text-sm mb-6 transition-colors">
              <ArrowLeft size={16} />Back to All Routes
            </Link>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
              <MapPin size={14} />
              <span>Outstation Taxi</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              {route.from} to {route.to} Taxi
            </h1>
            <p className="text-[#B0B0B0] text-lg max-w-2xl mb-8">{details.desc}</p>

            {/* Route stats */}
            <div className="grid grid-cols-3 gap-4 mb-8 max-w-lg">
              <div className="gradient-border rounded-xl p-4 text-center">
                <Gauge size={20} className="text-[#D94A4A] mx-auto mb-1" />
                <div className="text-white font-bold">{route.distance}</div>
                <div className="text-[#555] text-xs">Distance</div>
              </div>
              <div className="gradient-border rounded-xl p-4 text-center">
                <Clock size={20} className="text-[#D94A4A] mx-auto mb-1" />
                <div className="text-white font-bold">{route.time}</div>
                <div className="text-[#555] text-xs">Travel Time</div>
              </div>
              <div className="gradient-border rounded-xl p-4 text-center">
                <span className="text-[#D94A4A] text-xl block mb-1">₹</span>
                <div className="text-white font-bold">{route.fare}</div>
                <div className="text-[#555] text-xs">From (Sedan)</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={getWhatsAppUrl(`Hello! I want to book ${route.from} to ${route.to} taxi. Please share fare details.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-7 py-4 rounded-2xl btn-whatsapp font-bold text-base"
              >
                <MessageCircle size={20} />
                Get Fare on WhatsApp
              </a>
              <a href={getCallUrl()} className="flex items-center justify-center gap-3 px-7 py-4 rounded-2xl btn-primary font-bold text-base">
                <Phone size={20} />
                Call to Book Now
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          {/* Highlights */}
          <div>
            <h2 className="text-white text-2xl font-bold mb-5">Places to Visit in {route.to}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {details.highlights.map((h) => (
                <div key={h} className="flex items-center gap-3 p-4 card-premium rounded-xl">
                  <Star size={14} className="text-[#D94A4A] shrink-0" />
                  <span className="text-[#B0B0B0] text-sm">{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fleet for this route */}
          <div>
            <h2 className="text-white text-2xl font-bold mb-5">Available Vehicles for this Route</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {FLEET.slice(0, 8).map((v) => (
                <div key={v.id} className="card-premium rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">{v.emoji}</div>
                  <div className="text-white text-sm font-semibold">{v.name}</div>
                  <div className="text-[#555] text-xs mt-1">{v.passengers} passengers</div>
                  <a
                    href={getWhatsAppUrl(`Hello! I want to book ${v.name} for ${route.from} to ${route.to}. Please share fare.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-[#25D366] text-xs font-semibold hover:underline"
                  >
                    <MessageCircle size={10} />Book
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Travel Tips */}
          <div>
            <h2 className="text-white text-2xl font-bold mb-5">Travel Tips</h2>
            <div className="space-y-3">
              {details.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 p-4 card-premium rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-[#D94A4A]/20 flex items-center justify-center text-[#D94A4A] text-xs font-bold shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-[#B0B0B0] text-sm">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-white text-2xl font-bold mb-5">FAQs — {route.from} to {route.to}</h2>
            <div className="space-y-3">
              {[...details.faqs, ...FAQS.slice(7, 12)].map((faq, i) => (
                <details key={i} className="card-premium rounded-xl overflow-hidden group">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none">
                    <span className="text-[#B0B0B0] text-sm group-open:text-white font-medium">{faq.q}</span>
                    <ChevronDown size={16} className="text-[#D94A4A] group-open:rotate-180 transition-transform duration-200 shrink-0" />
                  </summary>
                  <div className="px-5 pb-4 border-t border-white/[0.04]">
                    <p className="text-[#B0B0B0] text-sm pt-3">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="gradient-border rounded-2xl p-8 text-center">
            <h3 className="text-white text-2xl font-bold mb-3">Ready to Travel {route.from} → {route.to}?</h3>
            <p className="text-[#B0B0B0] mb-6">Confirm your booking now. We respond within minutes.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={getWhatsAppUrl(`Hello! I want to book taxi from ${route.from} to ${route.to}. When can I travel?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-7 py-4 rounded-xl btn-whatsapp font-bold"
              >
                <MessageCircle size={20} />Book on WhatsApp
              </a>
              <a href={getCallUrl()} className="flex items-center justify-center gap-3 px-7 py-4 rounded-xl btn-primary font-bold">
                <Phone size={20} />Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
