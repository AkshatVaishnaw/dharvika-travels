import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS, ROUTES, SERVICES } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/[0.06]">
      {/* CTA Strip */}
      <div className="bg-[#D94A4A] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-white font-bold text-lg">Ready to Travel?</div>
            <div className="text-white/80 text-sm">Get instant fare on WhatsApp in 60 seconds</div>
          </div>
          <div className="flex gap-3">
            <a
              href={getWhatsAppUrl("Hello! I want to book a taxi.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-[#D94A4A] rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              <MessageCircle size={16} />
              Get Fare on WhatsApp
            </a>
            <a
              href={getCallUrl()}
              className="flex items-center gap-2 px-5 py-2.5 bg-white/20 text-white border border-white/30 rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#D94A4A] flex items-center justify-center font-bold text-white text-lg">
                D
              </div>
              <div>
                <div className="text-white font-bold leading-tight">Dharvika</div>
                <div className="text-[#B0B0B0] text-xs tracking-widest uppercase">Tours & Travels</div>
              </div>
            </div>
            <p className="text-[#B0B0B0] text-sm leading-relaxed mb-5">
              Premium taxi service in Indore. Airport transfers, pilgrimages, corporate travel, and outstation trips — reliable, safe, and on time.
            </p>
            <div className="space-y-3">
              <a href={getCallUrl()} className="flex items-center gap-2 text-white hover:text-[#D94A4A] transition-colors text-sm">
                <Phone size={15} className="text-[#D94A4A]" />
                {BUSINESS.phone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 text-[#B0B0B0] hover:text-white transition-colors text-sm">
                <Mail size={15} className="text-[#D94A4A]" />
                {BUSINESS.email}
              </a>
              <a
                href="https://www.instagram.com/dharvikatravels"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#B0B0B0] hover:text-white transition-colors text-sm"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#D94A4A]"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                {BUSINESS.instagram}
              </a>
              <div className="flex items-start gap-2 text-[#B0B0B0] text-sm">
                <MapPin size={15} className="text-[#D94A4A] mt-0.5 shrink-0" />
                <span>{BUSINESS.address.full}</span>
              </div>
            </div>
          </div>

          {/* Routes */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Popular Routes</h3>
            <ul className="space-y-2">
              {ROUTES.slice(0, 8).map((route) => (
                <li key={route.slug}>
                  <Link
                    href={`/routes/${route.slug}`}
                    className="flex items-center gap-2 text-[#B0B0B0] hover:text-white text-sm transition-colors link-underline"
                  >
                    <span className="text-[#D94A4A] text-xs">→</span>
                    {route.from} to {route.to}
                    <span className="text-[#555] text-xs ml-auto">{route.fare}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/routes" className="text-[#D94A4A] text-sm font-medium hover:underline">
                  View All Routes →
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Our Services</h3>
            <ul className="space-y-2">
              {SERVICES.slice(0, 9).map((s) => (
                <li key={s.id}>
                  <Link
                    href="/services"
                    className="flex items-center gap-2 text-[#B0B0B0] hover:text-white text-sm transition-colors"
                  >
                    <span className="text-xs">{s.icon}</span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + Address */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">Quick Links</h3>
            <ul className="space-y-2 mb-8">
              {[
                { label: "Book Airport Taxi", href: "/services#airport" },
                { label: "Mahakal Darshan Taxi", href: "/routes/indore-to-ujjain" },
                { label: "Omkareshwar Trip", href: "/routes/indore-to-omkareshwar" },
                { label: "Tempo Traveller Rental", href: "/fleet#tempo-traveller" },
                { label: "Corporate Travel", href: "/services#corporate" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact Us", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[#B0B0B0] hover:text-white text-sm transition-colors link-underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Map Embed */}
            <div className="rounded-xl overflow-hidden border border-white/[0.06] h-28">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.4!2d75.858!3d22.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQzJzEyLjAiTiA3NcKwNTEnMjguOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dharvika Tours & Travels Office Location"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.04] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#555] text-xs">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="text-[#555] hover:text-[#B0B0B0] text-xs transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-[#555] hover:text-[#B0B0B0] text-xs transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="text-[#555] hover:text-[#B0B0B0] text-xs transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
