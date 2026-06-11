"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export default function ServicesSection() {
  return (
    <section className="section-padding bg-[#080808] relative overflow-hidden" id="services">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-[#D94A4A]/4 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <span>What We Offer</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            Our Services
          </motion.h2>
          <p className="text-[#B0B0B0] text-lg max-w-2xl mx-auto">
            From airport transfers to pilgrimages — complete transportation solutions for every need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="card-premium rounded-2xl p-5 group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-white font-semibold text-base mb-1.5">{service.title}</h3>
              <p className="text-[#B0B0B0] text-sm leading-relaxed mb-4">{service.desc}</p>
              <a
                href={getWhatsAppUrl(`Hello! I'm interested in ${service.title} service.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#25D366] text-xs font-semibold hover:underline"
              >
                <MessageCircle size={12} />
                {service.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 gradient-border rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div>
            <div className="text-white font-bold text-lg">Need a custom service?</div>
            <div className="text-[#B0B0B0] text-sm">Contact us — we arrange anything you need.</div>
          </div>
          <div className="flex gap-3">
            <a href={getWhatsAppUrl("Hello! I need a custom service.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-xl btn-whatsapp text-sm font-semibold">
              <MessageCircle size={16} />WhatsApp
            </a>
            <a href={getCallUrl()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl btn-outline text-sm">
              <Phone size={16} />Call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
