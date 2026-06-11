"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Briefcase, Phone, MessageCircle, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { FLEET, WHATSAPP_MESSAGES } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

const VEHICLE_COLORS: Record<string, string> = {
  "sedan": "#3b82f6",
  "premium sedan": "#8b5cf6",
  "hatchback": "#06b6d4",
  "mpv": "#10b981",
  "suv": "#f59e0b",
  "premium suv": "#D94A4A",
  "luxury suv": "#D94A4A",
  "luxury van": "#D94A4A",
  "mini bus": "#14b8a6",
};

function VehicleIllustration({ vehicle, active }: { vehicle: typeof FLEET[number]; active: boolean }) {
  const color = VEHICLE_COLORS[vehicle.category.toLowerCase()] || "#D94A4A";
  const isLarge = vehicle.passengers >= 13;

  if (isLarge) {
    return (
      <svg viewBox="0 0 700 200" fill="none" className="w-full" xmlns="http://www.w3.org/2000/svg">
        {/* Van/Bus body */}
        <path d="M60 140 L60 80 Q62 55 90 50 L580 50 Q620 52 640 75 L650 100 L650 140 Z" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="1.5" />
        <path d="M80 50 L80 90 L620 90 L620 50 Z" fill="#0d1117" stroke="#333" strokeWidth="1" opacity="0.9" />
        {/* Window row */}
        {[0,1,2,3,4,5,6].map(i => (
          <rect key={i} x={90 + i * 75} y="55" width="60" height="30" rx="3" fill="#0a0e14" stroke="#1a2030" strokeWidth="1" />
        ))}
        <line x1="80" y1="95" x2="630" y2="95" stroke={color} strokeWidth="1.5" opacity="0.6" />
        {/* Wheels */}
        {[150, 540].map(cx => (
          <g key={cx}>
            <circle cx={cx} cy="148" r="26" fill="#111" stroke="#2a2a2a" strokeWidth="2" />
            <circle cx={cx} cy="148" r="18" fill="#0d0d0d" />
            <circle cx={cx} cy="148" r="7" fill="#1a1a1a" stroke="#444" strokeWidth="1" />
            {[0,60,120,180,240,300].map(a => (
              <line key={a} x1={cx + 8*Math.cos(a*Math.PI/180)} y1={148+8*Math.sin(a*Math.PI/180)} x2={cx + 16*Math.cos(a*Math.PI/180)} y2={148+16*Math.sin(a*Math.PI/180)} stroke="#555" strokeWidth="1.5" />
            ))}
          </g>
        ))}
        {/* Headlight */}
        <motion.ellipse cx="638" cy="90" rx="10" ry="5" fill="#FFE8A0" animate={active ? { opacity: [0.6,1,0.7,1] } : { opacity: 0.4 }} transition={{ duration: 2, repeat: Infinity }} />
        <ellipse cx="638" cy="90" rx="14" ry="8" fill="none" stroke="#FFE8A0" strokeWidth="0.8" opacity="0.3" />
        <ellipse cx="350" cy="173" rx="260" ry="10" fill="black" opacity="0.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 700 200" fill="none" className="w-full" xmlns="http://www.w3.org/2000/svg">
      <path d="M80 140 L80 110 Q85 75 120 65 L200 55 Q230 45 280 42 L380 40 Q430 38 480 50 L560 65 Q600 75 620 100 L640 120 L650 140 Z" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="1.5" />
      <path d="M200 65 Q240 30 310 25 L400 22 Q460 22 510 45 L555 65" fill="#141414" stroke="#2a2a2a" strokeWidth="1.5" />
      {/* Windows */}
      <path d="M215 62 L255 32 L330 28 L330 62 Z" fill="#0d1117" stroke="#333" strokeWidth="1" opacity="0.9" />
      <path d="M338 28 L420 28 L420 62 L338 62 Z" fill="#0d1117" stroke="#333" strokeWidth="1" opacity="0.9" />
      <path d="M428 30 L505 48 L505 62 L428 62 Z" fill="#0d1117" stroke="#333" strokeWidth="1" opacity="0.9" />
      {/* Chrome */}
      <path d="M120 95 L600 95" stroke={color} strokeWidth="1.5" opacity="0.6" />
      {/* Headlight */}
      <motion.ellipse
        cx="632" cy="108" rx="14" ry="6" fill="#FFE8A0"
        animate={active ? { opacity: [0.6, 1, 0.7, 1] } : { opacity: 0.3 }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {/* Rear light */}
      <rect x="85" y="100" width="16" height="7" rx="2" fill="#D94A4A" opacity="0.7" />
      {/* Wheels */}
      {[180, 520].map(cx => (
        <g key={cx}>
          <circle cx={cx} cy="148" r="28" fill="#111" stroke="#2a2a2a" strokeWidth="2" />
          <circle cx={cx} cy="148" r="20" fill="#0d0d0d" />
          <circle cx={cx} cy="148" r="8" fill="#1a1a1a" stroke="#444" strokeWidth="1" />
          {[0,60,120,180,240,300].map(a => (
            <line key={a} x1={cx + 9*Math.cos(a*Math.PI/180)} y1={148+9*Math.sin(a*Math.PI/180)} x2={cx + 18*Math.cos(a*Math.PI/180)} y2={148+18*Math.sin(a*Math.PI/180)} stroke="#555" strokeWidth="1.5" />
          ))}
        </g>
      ))}
      <ellipse cx="350" cy="176" rx="255" ry="11" fill="black" opacity="0.5" />
    </svg>
  );
}

export default function ChooseYourRide() {
  const [activeIndex, setActiveIndex] = useState(6); // Innova Crysta default
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const fleet = [...FLEET];
  const current = fleet[activeIndex];

  function navigate(dir: number) {
    if (isAnimating) return;
    setDirection(dir);
    setIsAnimating(true);
    setActiveIndex((i) => (i + dir + fleet.length) % fleet.length);
    setTimeout(() => setIsAnimating(false), 700);
  }

  return (
    <section className="section-padding bg-[#0B0B0B] relative overflow-hidden" id="fleet">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4"
          >
            <span>Premium Fleet</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3"
          >
            Choose Your Ride
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#B0B0B0] text-lg max-w-xl mx-auto"
          >
            Swipe through our premium fleet. Select your vehicle and it arrives for you.
          </motion.p>
        </div>

        {/* Vehicle Carousel */}
        <div className="relative">
          {/* Vehicle Stage */}
          <div className="relative h-64 sm:h-80 overflow-hidden mb-4">
            {/* Ground glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-20 rounded-full bg-[#D94A4A]/5 blur-3xl" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ x: direction > 0 ? "-100%" : "100%", opacity: 0, scale: 0.85 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: direction > 0 ? "60%" : "-60%", opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-end justify-center pb-4 px-8"
              >
                {/* Headlight beam effect on arrival */}
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute right-1/4 top-1/3 w-48 h-16 pointer-events-none"
                  style={{
                    background: "conic-gradient(from 170deg at 0% 50%, rgba(255,240,180,0.1) 0deg, transparent 25deg)",
                    transformOrigin: "left center",
                  }}
                />
                <div className="w-full max-w-lg">
                  <VehicleIllustration vehicle={current} active={true} />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav arrows */}
            <button
              onClick={() => navigate(-1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors z-10"
              aria-label="Previous vehicle"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => navigate(1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors z-10"
              aria-label="Next vehicle"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Vehicle dots indicator */}
          <div className="flex justify-center gap-2 mb-8">
            {fleet.map((v, i) => (
              <button
                key={v.id}
                onClick={() => { setDirection(i > activeIndex ? 1 : -1); setActiveIndex(i); }}
                className={`transition-all duration-300 rounded-full ${
                  i === activeIndex
                    ? "w-8 h-2 bg-[#D94A4A]"
                    : "w-2 h-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={v.name}
              />
            ))}
          </div>

          {/* Vehicle Info Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {/* Specs */}
              <div className="gradient-border rounded-2xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="badge-accent inline-flex px-3 py-1 rounded-full text-xs mb-2">
                      {current.category}
                    </div>
                    <h3 className="text-white text-2xl font-bold">{current.name}</h3>
                  </div>
                  {"featured" in current && current.featured && (
                    <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#D94A4A]/20 border border-[#D94A4A]/30">
                      <Star size={12} className="text-[#D94A4A] fill-[#D94A4A]" />
                      <span className="text-[#D94A4A] text-xs font-semibold">Premium</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4 mb-5">
                  <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <Users size={18} className="text-[#D94A4A] mx-auto mb-1" />
                    <div className="text-white font-bold text-lg">{current.passengers}</div>
                    <div className="text-[#B0B0B0] text-xs">Passengers</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <Briefcase size={18} className="text-[#D94A4A] mx-auto mb-1" />
                    <div className="text-white font-bold text-lg">{current.luggage}</div>
                    <div className="text-[#B0B0B0] text-xs">Luggage</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <Star size={18} className="text-[#D94A4A] mx-auto mb-1" />
                    <div className="text-white font-bold text-sm">{current.comfort}</div>
                    <div className="text-[#B0B0B0] text-xs">Comfort</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {current.uses.map((use) => (
                    <span key={use} className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#B0B0B0] text-xs">
                      {use}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col justify-center gap-4">
                <div className="text-[#B0B0B0] text-sm">Book the <span className="text-white font-semibold">{current.name}</span> now</div>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.fleet(current.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl btn-whatsapp text-base font-bold"
                >
                  <MessageCircle size={20} />
                  Get {current.name} Quote on WhatsApp
                </a>
                <a
                  href={getCallUrl()}
                  className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl btn-primary text-base font-bold"
                >
                  <Phone size={20} />
                  Call to Book {current.name}
                </a>
                <p className="text-[#555] text-xs text-center">
                  Professional driver included • AC vehicle • Instant confirmation
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnail strip */}
        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {fleet.map((v, i) => (
            <motion.button
              key={v.id}
              onClick={() => { setDirection(i > activeIndex ? 1 : -1); setActiveIndex(i); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border transition-all duration-300 ${
                i === activeIndex
                  ? "border-[#D94A4A] bg-[#D94A4A]/10 text-white"
                  : "border-white/[0.08] bg-white/[0.02] text-[#B0B0B0] hover:border-white/20"
              }`}
            >
              <span className="text-2xl">{v.emoji}</span>
              <span className="text-xs font-medium whitespace-nowrap">{v.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
