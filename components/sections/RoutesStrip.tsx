"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Navigation } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export default function RoutesStrip() {
  return (
    <section className="section-padding bg-[#080808]" id="routes">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <Navigation size={14} />
            <span>All Routes</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Popular Outstation Routes
          </motion.h2>
          <p className="text-[#B0B0B0]">Transparent pricing. Comfortable journey. Book instantly on WhatsApp.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {ROUTES.map((route, i) => (
            <motion.div
              key={route.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: (i % 4) * 0.06 }}
            >
              <Link href={`/routes/${route.slug}`} className="card-premium rounded-xl p-4 flex items-center justify-between group">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-2 h-2 rounded-full bg-[#D94A4A]" />
                    <span className="text-[#B0B0B0] text-xs">{route.from}</span>
                    <ArrowRight size={10} className="text-[#555]" />
                    <span className="text-white text-xs font-semibold">{route.to}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#555] text-xs">{route.distance}</span>
                    <span className="text-[#555] text-xs">•</span>
                    <span className="text-[#555] text-xs">{route.time}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[#D94A4A] font-bold text-sm">{route.fare}</div>
                  <ArrowRight size={14} className="text-[#333] group-hover:text-[#D94A4A] transition-colors ml-auto mt-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
