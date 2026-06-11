"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

export default function FloatingCTAs() {
  return (
    <div className="fixed bottom-24 right-4 sm:bottom-8 sm:right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <motion.a
        href={getWhatsAppUrl("Hello! I want to book a taxi with Dharvika Tours & Travels.")}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.7)] transition-shadow"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-20" style={{ animationDelay: "0.5s" }} />
        <MessageCircle size={26} className="text-white relative z-10" />
      </motion.a>

      {/* Call Button */}
      <motion.a
        href={getCallUrl()}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-[#D94A4A] flex items-center justify-center shadow-[0_4px_20px_rgba(217,74,74,0.5)] hover:shadow-[0_4px_30px_rgba(217,74,74,0.7)] transition-shadow"
        aria-label="Call Dharvika Travels"
      >
        <Phone size={22} className="text-white" />
      </motion.a>
    </div>
  );
}
