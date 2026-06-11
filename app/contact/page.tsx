import type { Metadata } from "next";
import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Dharvika Tours & Travels | Taxi Booking Indore",
  description: `Contact Dharvika Tours & Travels for taxi booking in Indore. Call or WhatsApp ${BUSINESS.phone}. Office at Vibrant Tower, AB Road, Indore.`,
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">Get In Touch</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Contact Us</h1>
          <p className="text-[#B0B0B0] text-lg max-w-xl mx-auto">
            Fastest response via WhatsApp. We reply within minutes, 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Details */}
          <div className="space-y-4">
            <a href={getCallUrl()} className="flex items-start gap-4 card-premium rounded-xl p-5 hover:border-[#D94A4A]/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#D94A4A]/10 flex items-center justify-center shrink-0">
                <Phone size={20} className="text-[#D94A4A]" />
              </div>
              <div>
                <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-0.5">Phone / WhatsApp</div>
                <div className="text-white font-bold text-lg">{BUSINESS.phone}</div>
                <div className="text-[#555] text-sm">Available 24/7</div>
              </div>
            </a>

            <a
              href={getWhatsAppUrl("Hello! I want to book a taxi with Dharvika Tours & Travels.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 card-premium rounded-xl p-5 hover:border-[#25D366]/40 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0">
                <MessageCircle size={20} className="text-[#25D366]" />
              </div>
              <div>
                <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-0.5">WhatsApp</div>
                <div className="text-white font-bold text-lg">{BUSINESS.phone}</div>
                <div className="text-[#555] text-sm">Fastest response channel</div>
              </div>
            </a>

            <a href={`mailto:${BUSINESS.email}`} className="flex items-start gap-4 card-premium rounded-xl p-5 hover:border-white/20 transition-all">
              <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center justify-center shrink-0">
                <Mail size={20} className="text-[#D94A4A]" />
              </div>
              <div>
                <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-0.5">Email</div>
                <div className="text-white font-semibold">{BUSINESS.email}</div>
                <div className="text-[#555] text-sm">For corporate enquiries</div>
              </div>
            </a>

            <div className="flex items-start gap-4 card-premium rounded-xl p-5">
              <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center justify-center shrink-0">
                <MapPin size={20} className="text-[#D94A4A]" />
              </div>
              <div>
                <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-0.5">Office Address</div>
                <div className="text-white font-semibold text-sm">{BUSINESS.address.line1}</div>
                <div className="text-[#555] text-sm">{BUSINESS.address.line2}</div>
                <div className="text-[#555] text-sm">{BUSINESS.address.area}, {BUSINESS.address.city} {BUSINESS.address.pin}</div>
              </div>
            </div>

            <div className="flex items-start gap-4 card-premium rounded-xl p-5">
              <div className="w-12 h-12 rounded-xl bg-white/[0.05] flex items-center justify-center shrink-0">
                <Clock size={20} className="text-[#D94A4A]" />
              </div>
              <div>
                <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-0.5">Working Hours</div>
                <div className="text-white font-semibold">24 Hours / 7 Days</div>
                <div className="text-[#555] text-sm">365 days a year</div>
              </div>
            </div>

            <a
              href="https://www.instagram.com/dharvikatravels"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 card-premium rounded-xl p-5 hover:border-pink-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-400"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </div>
              <div>
                <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-0.5">Instagram</div>
                <div className="text-white font-semibold">{BUSINESS.instagram}</div>
                <div className="text-[#555] text-sm">Follow for updates</div>
              </div>
            </a>
          </div>

          {/* Map + Quick CTA */}
          <div className="space-y-5">
            <div className="rounded-2xl overflow-hidden border border-white/[0.08] h-72">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.8788!2d75.853!3d22.717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd6e64f5fd21%3A0x72c7b1ecdcb29c3c!2sVibrant%20Tower%2C%20AB%20Rd%2C%20Indore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1712345678901"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dharvika Travels Office"
              />
            </div>

            <div className="gradient-border rounded-2xl p-6 text-center">
              <div className="text-white text-xl font-bold mb-2">Book Instantly</div>
              <p className="text-[#B0B0B0] text-sm mb-5">Tell us your destination and we&apos;ll confirm your ride in minutes.</p>
              <div className="space-y-3">
                <a
                  href={getWhatsAppUrl("Hello! I want to book a taxi.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 py-4 rounded-xl btn-whatsapp font-bold w-full"
                >
                  <MessageCircle size={20} />
                  Book on WhatsApp — Instant Reply
                </a>
                <a href={getCallUrl()} className="flex items-center justify-center gap-3 py-4 rounded-xl btn-primary font-bold w-full">
                  <Phone size={20} />
                  Call {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
