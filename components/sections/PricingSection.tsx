"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Info } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

const PRICE_CATEGORIES = [
  {
    id: "outstation",
    label: "Outstation",
    items: ROUTES.map(r => ({ route: `${r.from} → ${r.to}`, distance: r.distance, time: r.time, sedan: r.fare, suv: "On Request", innova: "On Request" })),
  },
  {
    id: "local",
    label: "Local / Hourly",
    items: [
      { route: "4 Hrs / 40 Km", distance: "Minimum package", time: "4 hours", sedan: "₹800", suv: "₹1,200", innova: "₹1,400" },
      { route: "8 Hrs / 80 Km", distance: "Full day", time: "8 hours", sedan: "₹1,400", suv: "₹2,000", innova: "₹2,400" },
      { route: "12 Hrs / 120 Km", distance: "Extended day", time: "12 hours", sedan: "₹1,800", suv: "₹2,800", innova: "₹3,200" },
    ],
  },
  {
    id: "airport",
    label: "Airport Transfer",
    items: [
      { route: "City → Airport", distance: "One way drop", time: "Up to 45 mins", sedan: "₹350", suv: "₹500", innova: "₹600" },
      { route: "Airport → City", distance: "One way pickup", time: "Up to 45 mins", sedan: "₹400", suv: "₹550", innova: "₹650" },
      { route: "Airport Round Trip", distance: "Same day return", time: "Flexible", sedan: "₹700", suv: "₹950", innova: "₹1,100" },
    ],
  },
];

export default function PricingSection() {
  const [active, setActive] = useState("outstation");

  const current = PRICE_CATEGORIES.find(c => c.id === active)!;

  return (
    <section className="section-padding bg-[#080808] relative overflow-hidden" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <span>Transparent Pricing</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            Fare Guide
          </motion.h2>
          <p className="text-[#B0B0B0] text-lg max-w-xl mx-auto">
            Transparent, competitive pricing. No hidden charges. Contact us for exact seasonal fare.
          </p>
        </div>

        {/* Note */}
        <div className="flex items-start gap-3 px-5 py-3 rounded-xl bg-[#D94A4A]/10 border border-[#D94A4A]/20 mb-8 max-w-2xl mx-auto">
          <Info size={16} className="text-[#D94A4A] mt-0.5 shrink-0" />
          <p className="text-[#B0B0B0] text-sm">
            Prices shown are indicative base fares. Final fare depends on vehicle type, travel date, and trip details.
            <strong className="text-white"> Contact us on WhatsApp for exact fare and seasonal pricing.</strong>
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {PRICE_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active === cat.id ? "bg-[#D94A4A] text-white" : "bg-white/[0.04] text-[#B0B0B0] border border-white/[0.08] hover:bg-white/[0.08]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Pricing Table */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="gradient-border rounded-2xl overflow-hidden"
        >
          {/* Table header */}
          <div className="grid grid-cols-4 gap-4 px-5 py-3 bg-white/[0.03] border-b border-white/[0.06]">
            <div className="text-[#B0B0B0] text-xs font-semibold uppercase tracking-widest">Route / Service</div>
            <div className="text-[#B0B0B0] text-xs font-semibold uppercase tracking-widest text-center">Sedan</div>
            <div className="text-[#B0B0B0] text-xs font-semibold uppercase tracking-widest text-center">Ertiga/SUV</div>
            <div className="text-[#B0B0B0] text-xs font-semibold uppercase tracking-widest text-center">Innova</div>
          </div>
          {current.items.slice(0, 10).map((item, i) => (
            <div key={i} className={`grid grid-cols-4 gap-4 px-5 py-3.5 border-b border-white/[0.04] ${i % 2 === 0 ? "" : "bg-white/[0.01]"} hover:bg-white/[0.03] transition-colors`}>
              <div>
                <div className="text-white text-sm font-medium">{item.route}</div>
                <div className="text-[#555] text-xs">{item.time}</div>
              </div>
              <div className="text-white text-sm font-semibold text-center">{item.sedan}</div>
              <div className="text-[#B0B0B0] text-sm text-center">{item.suv}</div>
              <div className="text-[#B0B0B0] text-sm text-center">{item.innova}</div>
            </div>
          ))}
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-[#B0B0B0] mb-4">For Tempo Traveller, Urbania, Fortuner pricing — contact us directly.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={getWhatsAppUrl("Hello! I want to know the exact fare for my trip.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-whatsapp font-semibold"
            >
              <MessageCircle size={18} />
              Get Exact Fare on WhatsApp
            </a>
            <a href={getCallUrl()} className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl btn-outline">
              <Phone size={18} />
              Call for Pricing
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
