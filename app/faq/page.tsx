import type { Metadata } from "next";
import { FAQS, BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";
import { ChevronDown, MessageCircle, Phone, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ — Taxi Booking in Indore | Dharvika Tours & Travels",
  description: `Frequently asked questions about taxi booking in Indore. Fares, vehicles, routes, cancellation, payment. ${BUSINESS.phone}`,
};

export default function FAQPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(faq => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="min-h-screen bg-[#0B0B0B] pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
              <HelpCircle size={14} />FAQ
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-[#B0B0B0] text-lg max-w-xl mx-auto">
              Everything about booking taxis, fares, fleet, and services with Dharvika Travels.
            </p>
          </div>

          <div className="space-y-2 mb-10">
            {FAQS.map((faq, i) => (
              <details key={i} className="card-premium rounded-xl overflow-hidden group">
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none gap-4">
                  <h2 className="text-[#B0B0B0] text-sm group-open:text-white font-medium">{faq.q}</h2>
                  <ChevronDown size={16} className="text-[#D94A4A] group-open:rotate-180 transition-transform duration-200 shrink-0" />
                </summary>
                <div className="px-5 pb-4 border-t border-white/[0.04]">
                  <p className="text-[#B0B0B0] text-sm pt-3 leading-relaxed">{faq.a}</p>
                  <a href={getWhatsAppUrl(`I have a question: ${faq.q}`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-[#25D366] text-xs font-semibold hover:underline">
                    <MessageCircle size={12} />Ask on WhatsApp
                  </a>
                </div>
              </details>
            ))}
          </div>

          <div className="gradient-border rounded-2xl p-8 text-center">
            <h3 className="text-white text-2xl font-bold mb-2">Still have questions?</h3>
            <p className="text-[#B0B0B0] mb-6">Our team is available 24/7 to answer any queries.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={getWhatsAppUrl("Hello! I have a question.")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-whatsapp font-semibold">
                <MessageCircle size={18} />Ask on WhatsApp
              </a>
              <a href={getCallUrl()} className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-primary font-semibold">
                <Phone size={18} />Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
