"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Phone, MapPin, Star } from "lucide-react";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";
import { WHATSAPP_MESSAGES } from "@/lib/constants";

const DESTINATIONS = [
  {
    id: "ujjain",
    name: "Ujjain",
    subtitle: "Mahakal Darshan",
    desc: "Experience the divine aura of Mahakaleshwar Jyotirlinga. Bhasma Aarti, Ram Ghat, and the magnificent Mahakal Corridor — all with a dedicated taxi from Indore.",
    distance: "55 km • 1.5 hrs",
    fare: "From ₹1,200",
    highlights: ["Mahakaleshwar Temple", "Bhasma Aarti", "Mahakal Corridor", "Ram Ghat"],
    bg: "from-orange-950/40 to-[#0B0B0B]",
    accent: "#f97316",
    cta: "Book Mahakal Taxi",
    waMsg: WHATSAPP_MESSAGES.mahakal,
    emoji: "🕉️",
    imageQuery: "ujjain mahakal temple",
  },
  {
    id: "omkareshwar",
    name: "Omkareshwar",
    subtitle: "Sacred Island Temple",
    desc: "Where the Narmada River embraces the Om-shaped island. Visit the Omkareshwar Jyotirlinga, cruise the sacred river, and experience true spiritual serenity.",
    distance: "80 km • 2 hrs",
    fare: "From ₹1,600",
    highlights: ["Omkareshwar Jyotirlinga", "Narmada River", "Om Island", "Kedareshwar Temple"],
    bg: "from-blue-950/40 to-[#0B0B0B]",
    accent: "#3b82f6",
    cta: "Book Omkareshwar Taxi",
    waMsg: WHATSAPP_MESSAGES.omkareshwar,
    emoji: "🌊",
    imageQuery: "omkareshwar temple narmada",
  },
  {
    id: "maheshwar",
    name: "Maheshwar",
    subtitle: "Heritage Ghats & Fort",
    desc: "Discover Ahilyabai Holkar's timeless capital on the Narmada. Stone ghats, the majestic Maheshwar Fort, ancient temples, and world-famous Maheshwari sarees.",
    distance: "90 km • 2.5 hrs",
    fare: "From ₹1,800",
    highlights: ["Ahilya Fort", "Maheshwar Ghats", "Rajwada", "Narmada Aarti"],
    bg: "from-amber-950/40 to-[#0B0B0B]",
    accent: "#f59e0b",
    cta: "Book Maheshwar Taxi",
    waMsg: "Hello! I want to book Indore to Maheshwar taxi. Please share fare.",
    emoji: "🏯",
    imageQuery: "maheshwar fort ghats",
  },
  {
    id: "indore",
    name: "Indore City Tour",
    subtitle: "The Heart of Madhya Pradesh",
    desc: "Explore India's cleanest city. From the royal Rajwada to the vibrant 56 Dukan, Sarafa Night Bazaar, Patalpani Waterfall, and Devi Ahilya Airport — all in one premium tour.",
    distance: "Local • Flexible",
    fare: "From ₹800",
    highlights: ["Rajwada Palace", "56 Dukan", "Sarafa Bazaar", "Kanch Mandir", "Lal Bagh Palace"],
    bg: "from-purple-950/40 to-[#0B0B0B]",
    accent: "#8b5cf6",
    cta: "Book City Tour",
    waMsg: "Hello! I want to book an Indore city tour taxi. Please share details.",
    emoji: "🏙️",
    imageQuery: "indore rajwada palace",
  },
];

function DestinationCard({ dest, index }: { dest: typeof DESTINATIONS[number]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="gradient-border rounded-3xl overflow-hidden group cursor-pointer"
    >
      {/* Image area with parallax */}
      <div className="relative h-52 overflow-hidden bg-[#111]">
        <motion.div style={{ y }} className="absolute inset-0">
          {/* Gradient overlay representing destination atmosphere */}
          <div className={`absolute inset-0 bg-gradient-to-br ${dest.bg} opacity-80`} />
          {/* Destination emoji as hero visual */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="text-9xl opacity-30 select-none"
            >
              {dest.emoji}
            </motion.div>
          </div>
        </motion.div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

        {/* Top badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <div className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: dest.accent + "40", border: `1px solid ${dest.accent}50` }}>
            {dest.subtitle}
          </div>
        </div>

        {/* Distance / Fare */}
        <div className="absolute bottom-4 right-4 text-right">
          <div className="text-white text-xs opacity-70">{dest.distance}</div>
          <div className="text-white font-bold text-sm">{dest.fare}</div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-white text-xl font-bold mb-2">{dest.name}</h3>
        <p className="text-[#B0B0B0] text-sm leading-relaxed mb-4">{dest.desc}</p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2 mb-5">
          {dest.highlights.map((h) => (
            <div key={h} className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs text-[#B0B0B0]">
              <Star size={10} style={{ color: dest.accent }} />
              {h}
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex gap-3">
          <a
            href={getWhatsAppUrl(dest.waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl btn-whatsapp text-sm font-semibold"
          >
            <MessageCircle size={16} />
            {dest.cta}
          </a>
          <a
            href={getCallUrl()}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl btn-outline text-sm"
          >
            <Phone size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function DestinationsSection() {
  return (
    <section className="section-padding bg-[#0B0B0B] relative overflow-hidden" id="destinations">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#D94A4A]/3 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <MapPin size={14} />
            <span>Popular Destinations</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            Where Do You Want to Go?
          </motion.h2>
          <p className="text-[#B0B0B0] text-lg max-w-2xl mx-auto">
            From spiritual pilgrimages to heritage explorations — we take you there comfortably and on time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DESTINATIONS.map((dest, i) => (
            <DestinationCard key={dest.id} dest={dest} index={i} />
          ))}
        </div>

        {/* Mahakal Featured Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 gradient-border rounded-3xl p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-950/30 to-transparent pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold mb-4">
                🕉️ Most Booked Route
              </div>
              <h3 className="text-white text-2xl sm:text-3xl font-extrabold mb-3">
                Mahakal Darshan from Indore
              </h3>
              <p className="text-[#B0B0B0] mb-4">
                Join thousands of devotees who travel with us for Bhasma Aarti and Mahakaleshwar Temple darshan.
                Early morning departures available. Round trip packages starting at ₹2,200.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[["4:00 AM", "Early Morning"], ["8:00 AM", "Morning"], ["Custom", "Your Time"]].map(([time, label]) => (
                  <div key={label} className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="text-white font-bold text-sm">{time}</div>
                    <div className="text-[#555] text-xs">{label}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.mahakal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl btn-whatsapp font-semibold text-sm"
                >
                  <MessageCircle size={16} />
                  Book Mahakal Taxi
                </a>
                <a href={getCallUrl()} className="flex items-center gap-2 px-6 py-3 rounded-xl btn-outline text-sm">
                  <Phone size={16} />
                  Call Now
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.03, 1], rotate: [0, 1, -1, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="text-[10rem] select-none opacity-20"
              >
                🕉️
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Airport section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 gradient-border rounded-3xl p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/30 to-transparent pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4">
                ✈️ 24/7 Airport Service
              </div>
              <h3 className="text-white text-2xl sm:text-3xl font-extrabold mb-3">
                Devi Ahilya Airport — Indore
              </h3>
              <p className="text-[#B0B0B0] mb-4">
                Premium airport pick & drop from Indore Airport (IDR). Flight tracking, no hidden charges, air-conditioned vehicles. Professional drivers greet you at arrivals.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[["Flight Tracking", "Real-time monitoring"], ["Meet & Greet", "Professional drivers"], ["No Hidden Fee", "Transparent pricing"], ["Instant Booking", "Confirm in minutes"]].map(([title, sub]) => (
                  <div key={title} className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#D94A4A] mt-1.5 shrink-0" />
                    <div>
                      <div className="text-white text-sm font-medium">{title}</div>
                      <div className="text-[#555] text-xs">{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.airport)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl btn-whatsapp font-semibold text-sm"
                >
                  <MessageCircle size={16} />
                  Book Airport Taxi
                </a>
                <a href={getCallUrl()} className="flex items-center gap-2 px-6 py-3 rounded-xl btn-outline text-sm">
                  <Phone size={16} />
                  Call Now
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-[8rem] select-none opacity-20"
              >
                ✈️
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
