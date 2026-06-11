import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Navigation, MessageCircle, Phone } from "lucide-react";
import { ROUTES, BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Outstation Taxi Routes from Indore | Cab Service Indore",
  description: `All outstation taxi routes from Indore. Ujjain, Omkareshwar, Bhopal, Pachmarhi and more. ${BUSINESS.phone}`,
};

export default function RoutesPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <Navigation size={14} />
            <span>Outstation Routes</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Taxi Routes from Indore
          </h1>
          <p className="text-[#B0B0B0] text-lg max-w-2xl mx-auto">
            Comfortable, reliable outstation taxi service from Indore to all major destinations across Madhya Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROUTES.map((route) => (
            <Link
              key={route.slug}
              href={`/routes/${route.slug}`}
              className="card-premium rounded-2xl p-5 group"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-[#D94A4A] route-dot" />
                <span className="text-[#B0B0B0] text-sm">{route.from}</span>
                <ArrowRight size={14} className="text-[#555]" />
                <span className="text-white font-semibold">{route.to}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-[#555] mb-3">
                <span>{route.distance}</span>
                <span>•</span>
                <span>{route.time}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#D94A4A] font-bold text-lg">{route.fare}</span>
                <ArrowRight size={16} className="text-[#333] group-hover:text-[#D94A4A] transition-colors" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-[#B0B0B0] mb-4">Don&apos;t see your route? We cover all destinations.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={getWhatsAppUrl("Hello! I need a custom route taxi.")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl btn-whatsapp font-semibold">
              <MessageCircle size={18} />Get Custom Route Quote
            </a>
            <a href={getCallUrl()} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl btn-outline">
              <Phone size={18} />Call for Routes
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
