"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { FAQS } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-[#080808] relative overflow-hidden" id="faq">
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map(faq => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full badge-accent mb-4">
            <HelpCircle size={14} />
            <span>Frequently Asked Questions</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            Got Questions?
          </motion.h2>
          <p className="text-[#B0B0B0] text-lg">Everything you need to know about booking with Dharvika.</p>
        </div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: Math.min(i * 0.04, 0.3) }}
              className="card-premium rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <span className={`text-sm sm:text-base font-medium transition-colors ${open === i ? "text-white" : "text-[#B0B0B0]"}`}>
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-[#D94A4A] shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 border-t border-white/[0.04]">
                      <p className="text-[#B0B0B0] text-sm leading-relaxed pt-3">{faq.a}</p>
                      <a
                        href={getWhatsAppUrl(`Hello! I have a question: ${faq.q}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-3 text-[#25D366] text-xs font-semibold hover:underline"
                      >
                        <MessageCircle size={12} />
                        Ask on WhatsApp
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-[#B0B0B0] mb-4">Still have questions? We&apos;re here 24/7.</p>
          <a
            href={getWhatsAppUrl("Hello! I have a question about Dharvika Tours & Travels.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl btn-whatsapp font-semibold"
          >
            <MessageCircle size={18} />
            Ask Us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
