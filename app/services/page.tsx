import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { SERVICES, BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Taxi Services in Indore | Airport, Outstation, Corporate | Dharvika",
  description: `Complete taxi services in Indore — airport transfers, outstation, corporate travel, wedding cars, tempo traveller rental. ${BUSINESS.phone}`,
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">Our Services</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Complete Transportation Solutions
          </h1>
          <p className="text-[#B0B0B0] text-lg max-w-2xl mx-auto">
            From airport transfers to pilgrimages — every transportation need covered by Dharvika.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <div key={service.id} id={service.id} className="card-premium rounded-2xl p-6">
              <div className="text-4xl mb-3">{service.icon}</div>
              <h2 className="text-white text-lg font-bold mb-2">{service.title}</h2>
              <p className="text-[#B0B0B0] text-sm leading-relaxed mb-4">{service.desc}</p>
              <div className="flex gap-3">
                <a href={getWhatsAppUrl(`Hello! I'm interested in ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-4 py-2 rounded-xl btn-whatsapp text-xs font-semibold">
                  <MessageCircle size={14} />{service.cta}
                </a>
                <a href={getCallUrl()} className="flex items-center gap-1.5 px-4 py-2 rounded-xl btn-outline text-xs">
                  <Phone size={14} />Call
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
