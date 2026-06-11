import type { Metadata } from "next";
import { MessageCircle, Phone, Shield, Star, Users, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us | Dharvika Tours & Travels — Premium Taxi in Indore",
  description: `About Dharvika Tours & Travels — Indore's trusted taxi service. Professional drivers, premium fleet, 24/7 service. ${BUSINESS.phone}`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <Shield size={14} />About Us
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Indore&apos;s Most Trusted<br /><span className="gradient-text">Taxi Service</span>
          </h1>
          <p className="text-[#B0B0B0] text-lg max-w-2xl mx-auto">
            Dharvika Tours & Travels was founded with a single mission — to provide premium, reliable, and safe transportation across Madhya Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-14">
          <div>
            <h2 className="text-white text-2xl font-bold mb-4">Our Story</h2>
            <div className="space-y-4 text-[#B0B0B0] leading-relaxed">
              <p>Dharvika Tours & Travels is based in Indore, Madhya Pradesh — the heart of India. We started with a vision to elevate the taxi experience in Indore from ordinary to exceptional.</p>
              <p>Today, we serve thousands of passengers annually — from families visiting Mahakaleshwar to corporate executives needing premium transfers, from students needing safe transport to pilgrims travelling to Omkareshwar.</p>
              <p>Our team of professional, police-verified drivers combined with a well-maintained premium fleet ensures every journey is comfortable, safe, and on time.</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { icon: Star, title: "4.9★ Google Rating", desc: "Consistently rated highly by our passengers for punctuality and service." },
              { icon: Shield, title: "Police Verified Drivers", desc: "All our drivers undergo thorough background verification and training." },
              { icon: Clock, title: "24/7 Operations", desc: "We're available round the clock, 365 days a year for all your travel needs." },
              { icon: Users, title: "500+ Happy Clients", desc: "From individual travelers to corporates, our client base speaks for our quality." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 card-premium rounded-xl p-4">
                <item.icon size={20} className="text-[#D94A4A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold text-sm">{item.title}</div>
                  <div className="text-[#555] text-xs mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="gradient-border rounded-2xl p-8 text-center">
          <h3 className="text-white text-2xl font-bold mb-2">Let&apos;s Travel Together</h3>
          <p className="text-[#B0B0B0] mb-6">Reach out for bookings, quotes, or any enquiry. We respond immediately.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={getWhatsAppUrl("Hello! I want to know more about Dharvika Travels.")} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-whatsapp font-semibold">
              <MessageCircle size={18} />WhatsApp Us
            </a>
            <a href={getCallUrl()} className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-primary font-semibold">
              <Phone size={18} />Call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
