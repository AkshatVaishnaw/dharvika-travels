"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Shield, Clock, Users, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

const TRUST_ITEMS = [
  { icon: Shield, title: "Verified Local Business", desc: "Registered business with GST. Operating in Indore since years." },
  { icon: Clock, title: "24/7 Operation", desc: "Our fleet and team is available around the clock, every day of the year." },
  { icon: Users, title: "Professional Drivers", desc: "Police verified, trained, courteous drivers. Your safety is our priority." },
  { icon: MapPin, title: "Physical Office", desc: "Visit us at Vibrant Tower, AB Road, Indore. Real business, real people." },
];

export default function OfficeTrustSection() {
  return (
    <section className="section-padding bg-[#0B0B0B] relative overflow-hidden" id="about-us">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 rounded-full bg-[#D94A4A]/4 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Info */}
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
              <Shield size={14} />
              <span>Trusted Business</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              A Real Office.<br />Real People.<br /><span className="gradient-text">Real Trust.</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-[#B0B0B0] text-lg mb-6 leading-relaxed">
              Dharvika Tours &amp; Travels is a registered transportation company operating from Indore. We&apos;re not an app — we&apos;re a team of professionals committed to your comfortable and safe journey.
            </motion.p>

            {/* Contact details */}
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="space-y-3 mb-7">
              <a href={getCallUrl()} className="flex items-center gap-3 text-white hover:text-[#D94A4A] transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-[#D94A4A]/10 border border-[#D94A4A]/20 flex items-center justify-center">
                  <Phone size={16} className="text-[#D94A4A]" />
                </div>
                <div>
                  <div className="font-semibold">{BUSINESS.phone}</div>
                  <div className="text-[#555] text-xs">Call or WhatsApp</div>
                </div>
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 text-[#B0B0B0] hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                  <Mail size={16} className="text-[#D94A4A]" />
                </div>
                <div>
                  <div className="font-medium">{BUSINESS.email}</div>
                  <div className="text-[#555] text-xs">Email us anytime</div>
                </div>
              </a>
              <div className="flex items-start gap-3 text-[#B0B0B0]">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-[#D94A4A]" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{BUSINESS.address.line1}</div>
                  <div className="text-[#555] text-xs">{BUSINESS.address.line2}</div>
                  <div className="text-[#555] text-xs">{BUSINESS.address.area}, {BUSINESS.address.city} {BUSINESS.address.pin}</div>
                </div>
              </div>
            </motion.div>

            <div className="flex gap-3">
              <a href={getWhatsAppUrl("Hello! I want to visit your office.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-xl btn-whatsapp text-sm font-semibold">
                <MessageCircle size={16} />Get Directions
              </a>
              <a href={getCallUrl()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl btn-outline text-sm">
                <Phone size={16} />Call Us
              </a>
            </div>
          </div>

          {/* Right: Trust grid + Map */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {TRUST_ITEMS.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-premium rounded-xl p-4"
                >
                  <item.icon size={22} className="text-[#D94A4A] mb-2" />
                  <div className="text-white text-sm font-semibold mb-1">{item.title}</div>
                  <div className="text-[#555] text-xs leading-relaxed">{item.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* Google Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl overflow-hidden border border-white/[0.08] h-52"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.8788!2d75.853!3d22.717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd6e64f5fd21%3A0x72c7b1ecdcb29c3c!2sVibrant%20Tower%2C%20AB%20Rd%2C%20Indore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1712345678901"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dharvika Travels Office - Vibrant Tower, AB Road, Indore"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
