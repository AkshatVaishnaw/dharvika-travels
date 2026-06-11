import type { Metadata } from "next";
import { MessageCircle, Phone, Users, Briefcase, Star } from "lucide-react";
import { FLEET, BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cab Fleet — Innova Crysta, Fortuner, Tempo Traveller, Urbania | Dharvika",
  description: `Premium taxi fleet in Indore. Innova Crysta, Fortuner, Urbania, Tempo Traveller, Sedan. Hire now. ${BUSINESS.phone}`,
};

export default function FleetPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">Our Fleet</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Premium Vehicle Fleet</h1>
          <p className="text-[#B0B0B0] text-lg max-w-2xl mx-auto">
            AC vehicles, professional drivers, all maintained to highest standards. Choose the right vehicle for your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLEET.map((vehicle) => (
            <div key={vehicle.id} id={vehicle.id} className="card-premium rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-4xl mb-2">{vehicle.emoji}</div>
                  <div className="badge-accent inline-flex px-3 py-1 rounded-full text-xs mb-2">{vehicle.category}</div>
                  <h2 className="text-white text-xl font-bold">{vehicle.name}</h2>
                </div>
                {"featured" in vehicle && vehicle.featured && (
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#D94A4A]/10 border border-[#D94A4A]/20">
                    <Star size={10} className="text-[#D94A4A] fill-[#D94A4A]" />
                    <span className="text-[#D94A4A] text-xs">Premium</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <Users size={14} className="text-[#D94A4A] mx-auto mb-1" />
                  <div className="text-white font-bold text-sm">{vehicle.passengers}</div>
                  <div className="text-[#555] text-xs">Passengers</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <Briefcase size={14} className="text-[#D94A4A] mx-auto mb-1" />
                  <div className="text-white font-bold text-sm">{vehicle.luggage}</div>
                  <div className="text-[#555] text-xs">Luggage</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <Star size={14} className="text-[#D94A4A] mx-auto mb-1" />
                  <div className="text-white font-bold text-xs">{vehicle.comfort}</div>
                  <div className="text-[#555] text-xs">Comfort</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {vehicle.uses.map(use => (
                  <span key={use} className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-[#B0B0B0] text-xs">{use}</span>
                ))}
              </div>

              <div className="flex gap-2">
                <a href={getWhatsAppUrl(`Hello! I want to book a ${vehicle.name}. Please share details.`)} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl btn-whatsapp text-xs font-semibold">
                  <MessageCircle size={14} />WhatsApp
                </a>
                <a href={getCallUrl()} className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl btn-outline text-xs">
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
