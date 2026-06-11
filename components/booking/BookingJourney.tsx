"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Clock, Gauge, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { ROUTES, FLEET, WHATSAPP_MESSAGES } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

const VEHICLE_TYPES = FLEET.slice(0, 6).map(v => ({ id: v.id, name: v.name, emoji: v.emoji, passengers: v.passengers }));

export default function BookingJourney() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRoute, setSelectedRoute] = useState<typeof ROUTES[number] | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<typeof VEHICLE_TYPES[number] | null>(null);
  const [animating, setAnimating] = useState(false);
  const [vehiclePos, setVehiclePos] = useState(0);
  const lineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (step === 3) {
      setVehiclePos(0);
      const interval = setInterval(() => {
        setVehiclePos(p => {
          if (p >= 100) { clearInterval(interval); return 100; }
          return p + 0.8;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [step]);

  function selectRoute(route: typeof ROUTES[number]) {
    setSelectedRoute(route);
    setAnimating(true);
    setTimeout(() => { setStep(2); setAnimating(false); }, 300);
  }

  function selectVehicle(v: typeof VEHICLE_TYPES[number]) {
    setSelectedVehicle(v);
    setAnimating(true);
    setTimeout(() => { setStep(3); setAnimating(false); }, 300);
  }

  function reset() {
    setStep(1);
    setSelectedRoute(null);
    setSelectedVehicle(null);
    setVehiclePos(0);
  }

  return (
    <section className="section-padding bg-[#080808] relative overflow-hidden" id="booking">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#D94A4A]/4 blur-[120px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <span>Live Journey Preview</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            Plan Your Journey
          </motion.h2>
          <p className="text-[#B0B0B0] text-lg">Select destination → Choose vehicle → Watch your journey come alive</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                s < step ? "bg-[#D94A4A] text-white" :
                s === step ? "bg-[#D94A4A] text-white ring-4 ring-[#D94A4A]/30" :
                "bg-white/10 text-[#555]"
              }`}>
                {s < step ? "✓" : s}
              </div>
              <span className={`text-sm font-medium hidden sm:block transition-colors ${s === step ? "text-white" : "text-[#555]"}`}>
                {s === 1 ? "Destination" : s === 2 ? "Vehicle" : "Journey"}
              </span>
              {s < 3 && <ArrowRight size={14} className="text-[#333] hidden sm:block" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Select Destination */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-[#D94A4A]" />
                Where do you want to go?
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {ROUTES.map((route) => (
                  <motion.button
                    key={route.slug}
                    onClick={() => selectRoute(route)}
                    whileHover={{ scale: 1.03, borderColor: "rgba(217,74,74,0.5)" }}
                    whileTap={{ scale: 0.97 }}
                    className="card-premium rounded-xl p-4 text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-1 mb-2">
                      <div className="w-2 h-2 rounded-full bg-[#D94A4A] route-dot" />
                      <span className="text-[#555] text-xs">→</span>
                      <div className="w-2 h-2 rounded-full bg-white/30" />
                    </div>
                    <div className="text-white text-sm font-semibold">{route.to}</div>
                    <div className="text-[#B0B0B0] text-xs mt-1">{route.distance} • {route.fare}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Select Vehicle */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <div className="flex items-center gap-3 mb-6">
                <button onClick={reset} className="text-[#D94A4A] text-sm hover:underline">← Change destination</button>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
                  <Navigation size={14} className="text-[#D94A4A]" />
                  <span className="text-white">Indore → <strong>{selectedRoute?.to}</strong></span>
                  <span className="text-[#B0B0B0]">• {selectedRoute?.distance} • {selectedRoute?.time}</span>
                </div>
              </div>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <span>Select Your Vehicle</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {VEHICLE_TYPES.map((v) => (
                  <motion.button
                    key={v.id}
                    onClick={() => selectVehicle(v)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="card-premium rounded-xl p-4 text-center cursor-pointer"
                  >
                    <div className="text-4xl mb-2">{v.emoji}</div>
                    <div className="text-white text-sm font-semibold">{v.name}</div>
                    <div className="text-[#B0B0B0] text-xs mt-1">{v.passengers} passengers</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Journey Animation */}
          {step === 3 && selectedRoute && selectedVehicle && (
            <motion.div key="step3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <div className="flex items-center justify-between mb-6">
                <button onClick={() => setStep(2)} className="text-[#D94A4A] text-sm hover:underline">← Change vehicle</button>
                <div className="text-[#B0B0B0] text-sm">{selectedVehicle.name} • {selectedRoute.to}</div>
              </div>

              {/* Route Visualizer */}
              <div className="gradient-border rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-1">From</div>
                    <div className="text-white font-bold text-lg flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#D94A4A] route-dot" />
                      Indore
                    </div>
                  </div>
                  <div className="flex-1 mx-6 relative">
                    {/* SVG Route Line */}
                    <svg viewBox="0 0 400 60" className="w-full" xmlns="http://www.w3.org/2000/svg">
                      {/* Background line */}
                      <path d="M20 30 Q100 10 200 30 Q300 50 380 30" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" strokeDasharray="6 4" />
                      {/* Animated progress line */}
                      <motion.path
                        d="M20 30 Q100 10 200 30 Q300 50 380 30"
                        stroke="#D94A4A"
                        strokeWidth="2.5"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: vehiclePos / 100 }}
                        transition={{ duration: 0.05 }}
                      />
                      {/* Vehicle dot */}
                      <motion.circle
                        r="6" fill="#D94A4A"
                        initial={{ offsetDistance: "0%" }}
                        animate={{ offsetDistance: `${vehiclePos}%` }}
                        style={{
                          offsetPath: "path('M20 30 Q100 10 200 30 Q300 50 380 30')",
                          filter: "drop-shadow(0 0 6px #D94A4A)",
                        }}
                      />
                      {/* Start dot */}
                      <circle cx="20" cy="30" r="5" fill="#D94A4A" />
                      {/* End dot */}
                      <circle cx="380" cy="30" r="5" fill={vehiclePos >= 100 ? "#D94A4A" : "rgba(255,255,255,0.2)"} />
                    </svg>
                    <div className="text-center text-[#555] text-xs mt-1">{selectedRoute.distance}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#B0B0B0] text-xs uppercase tracking-widest mb-1">To</div>
                    <div className={`font-bold text-lg flex items-center gap-2 justify-end transition-colors ${vehiclePos >= 100 ? "text-[#D94A4A]" : "text-white/40"}`}>
                      {selectedRoute.to}
                      <div className={`w-3 h-3 rounded-full border-2 transition-colors ${vehiclePos >= 100 ? "bg-[#D94A4A] border-[#D94A4A]" : "border-white/20"}`} />
                    </div>
                  </div>
                </div>

                {/* Journey Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 rounded-xl bg-white/[0.03]">
                    <Gauge size={16} className="text-[#D94A4A] mx-auto mb-1" />
                    <div className="text-white font-bold">{selectedRoute.distance}</div>
                    <div className="text-[#555] text-xs">Distance</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/[0.03]">
                    <Clock size={16} className="text-[#D94A4A] mx-auto mb-1" />
                    <div className="text-white font-bold">{selectedRoute.time}</div>
                    <div className="text-[#555] text-xs">Travel Time</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-white/[0.03]">
                    <span className="text-[#D94A4A] text-lg block mb-1">{selectedVehicle.emoji}</span>
                    <div className="text-white font-bold text-sm">{selectedVehicle.name}</div>
                    <div className="text-[#555] text-xs">Your Ride</div>
                  </div>
                </div>
              </div>

              {/* Fare + CTAs */}
              <div className="gradient-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-[#B0B0B0] text-sm">Estimated fare</div>
                    <div className="text-white text-3xl font-extrabold">{selectedRoute.fare}</div>
                    <div className="text-[#555] text-xs mt-1">*Exact fare shared on WhatsApp</div>
                  </div>
                  <div className="text-right text-sm text-[#B0B0B0]">
                    <div>Indore → {selectedRoute.to}</div>
                    <div className="text-white font-semibold">{selectedVehicle.name}</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={getWhatsAppUrl(WHATSAPP_MESSAGES.route("Indore", selectedRoute.to))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-4 rounded-xl btn-whatsapp font-bold text-sm"
                  >
                    <MessageCircle size={18} />
                    Get Exact Fare on WhatsApp
                  </a>
                  <a
                    href={getCallUrl()}
                    className="flex items-center justify-center gap-2 py-4 rounded-xl btn-primary font-bold text-sm"
                  >
                    <Phone size={18} />
                    Call to Confirm Booking
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
