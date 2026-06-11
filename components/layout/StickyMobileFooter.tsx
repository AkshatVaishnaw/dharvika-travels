"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Car } from "lucide-react";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export default function StickyMobileFooter() {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 2, type: "spring", stiffness: 200, damping: 25 }}
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#0B0B0B]/98 backdrop-blur-xl border-t border-white/[0.08] safe-area-inset-bottom"
    >
      <div className="grid grid-cols-3 divide-x divide-white/[0.06]">
        <a
          href={getCallUrl()}
          className="flex flex-col items-center justify-center py-3 gap-1 text-white hover:bg-white/5 active:bg-white/10 transition-colors"
        >
          <Phone size={20} className="text-[#D94A4A]" />
          <span className="text-xs font-medium text-[#B0B0B0]">Call</span>
        </a>

        <a
          href={getWhatsAppUrl("Hello! I want to book a taxi.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 gap-1 text-white hover:bg-white/5 active:bg-white/10 transition-colors"
        >
          <MessageCircle size={20} className="text-[#25D366]" />
          <span className="text-xs font-medium text-[#B0B0B0]">WhatsApp</span>
        </a>

        <a
          href={getWhatsAppUrl("Hello! I want to book a taxi right now.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 gap-1 bg-[#D94A4A] hover:bg-[#c03a3a] active:bg-[#b03030] transition-colors"
        >
          <Car size={20} className="text-white" />
          <span className="text-xs font-bold text-white">Book Taxi</span>
        </a>
      </div>
    </motion.div>
  );
}
