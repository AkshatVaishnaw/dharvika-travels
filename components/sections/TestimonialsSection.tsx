"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const REVIEWS = [
  { name: "Rahul Sharma", location: "Indore", rating: 5, text: "Booked Innova Crysta for Ujjain darshan. Driver was professional, vehicle was spotless. WhatsApp booking was instant. Highly recommend Dharvika!", trip: "Indore → Ujjain", date: "2 weeks ago" },
  { name: "Priya Joshi", location: "Indore", rating: 5, text: "Used for airport drop at 4 AM. Driver arrived 10 mins early, very courteous. No extra charges. Will always use Dharvika for airport transfers.", trip: "Airport Transfer", date: "1 month ago" },
  { name: "Vikram Patel", location: "Mumbai", rating: 5, text: "Hired Tempo Traveller for family pilgrimage — Ujjain, Omkareshwar, Maheshwar. Everything was perfectly arranged. The driver was fantastic and knew all the routes.", trip: "Pilgrimage Tour", date: "3 weeks ago" },
  { name: "Sneha Gupta", location: "Indore", rating: 5, text: "Corporate travel for our entire team. Monthly package is very economical. Drivers are always on time and professional. Best cab service in Indore!", trip: "Corporate Travel", date: "1 week ago" },
  { name: "Amit Verma", location: "Bhopal", rating: 5, text: "Booked for Indore to Omkareshwar round trip. Fortuner was immaculate, AC was perfect, driver very helpful during temple visits. 10/10 experience.", trip: "Indore → Omkareshwar", date: "2 months ago" },
  { name: "Deepa Malhotra", location: "Indore", rating: 5, text: "Wedding car booking for my son. Innova Crysta was beautifully decorated. Very professional team. Highly recommended for wedding transportation!", trip: "Wedding Car", date: "1 month ago" },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  function prev() { setCurrent(i => (i - 1 + REVIEWS.length) % REVIEWS.length); }
  function next() { setCurrent(i => (i + 1) % REVIEWS.length); }

  return (
    <section className="section-padding bg-[#0B0B0B] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/3 w-72 h-72 rounded-full bg-[#D94A4A]/4 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <Star size={14} className="fill-[#D94A4A]" />
            <span>4.9★ on Google</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            What Our Passengers Say
          </motion.h2>
          <p className="text-[#B0B0B0] text-lg">500+ happy passengers. Every trip, on time and comfortable.</p>
        </div>

        {/* Featured review */}
        <div className="relative max-w-3xl mx-auto mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="gradient-border rounded-3xl p-8 sm:p-10"
            >
              <Quote size={40} className="text-[#D94A4A]/30 mb-4" />
              <p className="text-white text-lg leading-relaxed mb-6">&ldquo;{REVIEWS[current].text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#D94A4A]/20 flex items-center justify-center text-[#D94A4A] font-bold text-lg">
                    {REVIEWS[current].name[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{REVIEWS[current].name}</div>
                    <div className="text-[#555] text-sm">{REVIEWS[current].location} • {REVIEWS[current].date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-0.5 justify-end mb-1">
                    {[...Array(REVIEWS[current].rating)].map((_, i) => (
                      <Star key={i} size={14} className="text-[#D94A4A] fill-[#D94A4A]" />
                    ))}
                  </div>
                  <div className="text-[#555] text-xs">{REVIEWS[current].trip}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? "w-6 bg-[#D94A4A]" : "bg-white/20"}`} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* All reviews grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.1 }}
              onClick={() => setCurrent(i)}
              className={`card-premium rounded-xl p-5 cursor-pointer transition-all ${i === current ? "border-[#D94A4A]/40 bg-[#D94A4A]/5" : ""}`}
            >
              <div className="flex items-center gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={12} className="text-[#D94A4A] fill-[#D94A4A]" />
                ))}
              </div>
              <p className="text-[#B0B0B0] text-sm leading-relaxed mb-3 line-clamp-3">&ldquo;{review.text}&rdquo;</p>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#D94A4A]/20 flex items-center justify-center text-[#D94A4A] text-xs font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <div className="text-white text-xs font-medium">{review.name}</div>
                  <div className="text-[#555] text-xs">{review.trip}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
