"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Star, Shield, Clock } from "lucide-react";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";
import { BUSINESS, WHATSAPP_MESSAGES } from "@/lib/constants";

const HERO_BADGES = [
  { icon: Star, label: "4.9★ Google Rating" },
  { icon: Shield, label: "Verified Business" },
  { icon: Clock, label: "24/7 Available" },
];

export default function HeroSection() {
  const vehicleRef = useRef<HTMLDivElement>(null);
  const headlightRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"loading" | "vehicle" | "content">("loading");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Phase 1: Logo → Phase 2: Vehicle enters → Phase 3: Content
    const t1 = setTimeout(() => setPhase("vehicle"), 600);
    const t2 = setTimeout(() => setPhase("content"), 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0B0B]"
    >
      {/* Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-[#D94A4A]/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#D94A4A]/3 blur-[100px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D94A4A]/20 to-transparent" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Cinematic Vehicle Scene */}
      <div className="absolute bottom-0 left-0 right-0 h-[55%] pointer-events-none overflow-hidden">
        {/* Road */}
        <div className="absolute bottom-0 left-0 right-0 h-24">
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent" />
          <div className="absolute bottom-6 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          {/* Road dashes */}
          <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-12">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: -80 }}
                animate={{ x: 80 }}
                transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity, ease: "linear" }}
                className="w-12 h-0.5 bg-white/10 rounded-full"
              />
            ))}
          </div>
        </div>

        {/* Vehicle - SVG Luxury SUV */}
        <AnimatePresence>
          {phase !== "loading" && (
            <motion.div
              ref={vehicleRef}
              initial={{ x: "-120%", opacity: 0 }}
              animate={{ x: "0%", opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="absolute bottom-16 left-1/2 -translate-x-1/2 w-[480px] sm:w-[600px] lg:w-[700px]"
            >
              {/* Headlight beams */}
              <motion.div
                ref={headlightRef}
                initial={{ opacity: 0, scaleX: 0.5 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-20 pointer-events-none"
                style={{
                  background: "conic-gradient(from 170deg at 0% 50%, rgba(255,240,180,0.15) 0deg, transparent 30deg)",
                  transformOrigin: "left center",
                }}
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.8, 0.5, 0.9, 0.6] }}
                transition={{ duration: 2, delay: 1.0 }}
                className="absolute right-8 top-[42%] w-3 h-3 rounded-full bg-[#FFE8A0] shadow-[0_0_20px_8px_rgba(255,232,160,0.4)]"
              />

              {/* Premium SUV SVG */}
              <svg viewBox="0 0 700 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-2xl">
                {/* Car body */}
                <path
                  d="M80 140 L80 110 Q85 75 120 65 L200 55 Q230 45 280 42 L380 40 Q430 38 480 50 L560 65 Q600 75 620 100 L640 120 L650 140 Z"
                  fill="#1a1a1a"
                  stroke="#333"
                  strokeWidth="1.5"
                />
                {/* Roof */}
                <path
                  d="M200 65 Q240 30 310 25 L400 22 Q460 22 510 45 L555 65"
                  fill="#141414"
                  stroke="#2a2a2a"
                  strokeWidth="1.5"
                />
                {/* Windows */}
                <path
                  d="M215 62 L255 32 L330 28 L330 62 Z"
                  fill="#0d1117"
                  stroke="#333"
                  strokeWidth="1"
                  opacity="0.9"
                />
                <path
                  d="M338 28 L420 28 L420 62 L338 62 Z"
                  fill="#0d1117"
                  stroke="#333"
                  strokeWidth="1"
                  opacity="0.9"
                />
                <path
                  d="M428 30 L505 48 L505 62 L428 62 Z"
                  fill="#0d1117"
                  stroke="#333"
                  strokeWidth="1"
                  opacity="0.9"
                />
                {/* Window reflections */}
                <path d="M220 60 L252 33 L260 35 L225 62 Z" fill="white" opacity="0.04" />
                <path d="M342 28 L360 28 L360 62 L342 62 Z" fill="white" opacity="0.03" />
                {/* Chrome strip */}
                <path
                  d="M120 95 L600 95"
                  stroke="#D94A4A"
                  strokeWidth="1.5"
                  opacity="0.7"
                />
                {/* Front bumper */}
                <path d="M615 115 L650 115 Q655 120 655 130 L655 140 L615 140 Z" fill="#1e1e1e" stroke="#2a2a2a" strokeWidth="1" />
                {/* Headlight */}
                <motion.ellipse
                  cx="632"
                  cy="108"
                  rx="14"
                  ry="6"
                  fill="#FFE8A0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0.7, 1, 0.8] }}
                  transition={{ duration: 2, delay: 1.0 }}
                />
                <motion.ellipse
                  cx="632"
                  cy="108"
                  rx="18"
                  ry="9"
                  fill="none"
                  stroke="#FFE8A0"
                  strokeWidth="1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.5, 0.3, 0.6] }}
                  transition={{ duration: 2, delay: 1.1 }}
                />
                {/* Grille */}
                <rect x="617" y="118" width="30" height="16" rx="2" fill="#0d0d0d" stroke="#333" strokeWidth="0.5" />
                {[0, 1, 2].map((i) => (
                  <line key={i} x1={621 + i * 9} y1="118" x2={621 + i * 9} y2="134" stroke="#D94A4A" strokeWidth="0.8" opacity="0.6" />
                ))}
                {/* Rear light */}
                <rect x="85" y="100" width="18" height="8" rx="2" fill="#D94A4A" opacity="0.8" />
                {/* Wheels */}
                <circle cx="180" cy="148" r="28" fill="#111" stroke="#2a2a2a" strokeWidth="2" />
                <circle cx="180" cy="148" r="20" fill="#0d0d0d" />
                <circle cx="180" cy="148" r="8" fill="#1a1a1a" stroke="#444" strokeWidth="1" />
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <line
                    key={angle}
                    x1={180 + 9 * Math.cos((angle * Math.PI) / 180)}
                    y1={148 + 9 * Math.sin((angle * Math.PI) / 180)}
                    x2={180 + 18 * Math.cos((angle * Math.PI) / 180)}
                    y2={148 + 18 * Math.sin((angle * Math.PI) / 180)}
                    stroke="#555"
                    strokeWidth="1.5"
                  />
                ))}
                <circle cx="520" cy="148" r="28" fill="#111" stroke="#2a2a2a" strokeWidth="2" />
                <circle cx="520" cy="148" r="20" fill="#0d0d0d" />
                <circle cx="520" cy="148" r="8" fill="#1a1a1a" stroke="#444" strokeWidth="1" />
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <line
                    key={angle}
                    x1={520 + 9 * Math.cos((angle * Math.PI) / 180)}
                    y1={148 + 9 * Math.sin((angle * Math.PI) / 180)}
                    x2={520 + 18 * Math.cos((angle * Math.PI) / 180)}
                    y2={148 + 18 * Math.sin((angle * Math.PI) / 180)}
                    stroke="#555"
                    strokeWidth="1.5"
                  />
                ))}
                {/* Ground shadow */}
                <ellipse cx="350" cy="176" rx="260" ry="12" fill="black" opacity="0.5" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Headlight floor illumination */}
        <AnimatePresence>
          {phase !== "loading" && (
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="absolute bottom-12 right-1/4 w-80 h-32 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at top, rgba(255,240,180,0.08) 0%, transparent 70%)",
                transformOrigin: "top center",
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-40 sm:pb-52 lg:pb-60">
        <AnimatePresence>
          {phase === "content" && (
            <div className="max-w-3xl">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full badge-accent mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-[#D94A4A] animate-pulse" />
                <span>Indore's Most Trusted Taxi Service</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-4"
              >
                <span className="text-white">Premium Taxi </span>
                <span className="gradient-text">& Travel</span>
                <br />
                <span className="text-white">Services in Indore</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-[#B0B0B0] text-lg sm:text-xl mb-8 leading-relaxed"
              >
                Airport Transfers • Ujjain • Omkareshwar • Corporate Travel • Tempo Traveller Rentals
              </motion.p>

              {/* Phone */}
              <motion.a
                href={getCallUrl()}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="inline-flex items-center gap-2 text-2xl sm:text-3xl font-bold text-white mb-8 hover:text-[#D94A4A] transition-colors group"
              >
                <Phone size={28} className="text-[#D94A4A] group-hover:animate-bounce" />
                {BUSINESS.phone}
              </motion.a>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mb-10"
              >
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.default)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 px-7 py-4 rounded-2xl btn-whatsapp text-base font-bold shadow-[0_8px_30px_rgba(37,211,102,0.3)]"
                >
                  <MessageCircle size={22} />
                  Get Fare On WhatsApp
                </a>
                <a
                  href={getCallUrl()}
                  className="flex items-center justify-center gap-3 px-7 py-4 rounded-2xl btn-primary text-base font-bold shadow-[0_8px_30px_rgba(217,74,74,0.3)]"
                >
                  <Phone size={22} />
                  Call Now — Free Quote
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                {HERO_BADGES.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-[#B0B0B0] text-sm">
                    <Icon size={14} className="text-[#D94A4A]" />
                    {label}
                  </div>
                ))}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Loading / Logo phase */}
        {phase === "loading" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[50vh]"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#D94A4A] flex items-center justify-center text-white text-4xl font-bold shadow-[0_0_60px_rgba(217,74,74,0.5)] mb-4">
              D
            </div>
            <div className="text-[#B0B0B0] text-sm tracking-widest uppercase">Dharvika Tours & Travels</div>
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      {phase === "content" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-20 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[#555] text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-[#D94A4A] to-transparent"
          />
        </motion.div>
      )}
    </section>
  );
}
