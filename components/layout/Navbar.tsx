"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { BUSINESS, ROUTES } from "@/lib/constants";
import { getWhatsAppUrl, getCallUrl } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  {
    label: "Routes",
    href: "/routes",
    children: ROUTES.slice(0, 8).map((r) => ({
      label: `${r.from} → ${r.to}`,
      href: `/routes/${r.slug}`,
    })),
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [routesOpen, setRoutesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRoutesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_40px_rgba(0,0,0,0.6)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#D94A4A] flex items-center justify-center font-bold text-white text-lg transition-transform group-hover:scale-105">
              D
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-base leading-tight tracking-tight">
                Dharvika
              </div>
              <div className="text-[#B0B0B0] text-xs tracking-widest uppercase">
                Tours & Travels
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              "children" in link ? (
                <div key={link.label} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setRoutesOpen(!routesOpen)}
                    className="flex items-center gap-1 px-4 py-2 text-[#B0B0B0] hover:text-white text-sm font-medium transition-colors rounded-lg hover:bg-white/5"
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${routesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {routesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-[#111111] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setRoutesOpen(false)}
                            className="flex items-center px-4 py-2.5 text-[#B0B0B0] hover:text-white hover:bg-white/5 text-sm transition-colors"
                          >
                            <span className="mr-2 text-[#D94A4A]">→</span>
                            {child.label}
                          </Link>
                        ))}
                        <Link
                          href="/routes"
                          onClick={() => setRoutesOpen(false)}
                          className="flex items-center px-4 py-3 text-[#D94A4A] hover:bg-[#D94A4A]/10 text-sm font-semibold border-t border-white/[0.06] transition-colors"
                        >
                          View All Routes →
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-[#B0B0B0] hover:text-white text-sm font-medium transition-colors rounded-lg hover:bg-white/5 link-underline"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={getWhatsAppUrl(BUSINESS.name + " - Quick Enquiry")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl btn-whatsapp text-sm"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              href={getCallUrl()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl btn-primary text-sm"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#0B0B0B]/98 backdrop-blur-xl border-t border-white/[0.06]"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) =>
                "children" in link ? (
                  <div key={link.label}>
                    <div className="px-3 py-2 text-[#B0B0B0] text-sm font-semibold uppercase tracking-widest">
                      Routes
                    </div>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center px-4 py-2.5 text-[#B0B0B0] hover:text-white text-sm transition-colors"
                      >
                        <span className="mr-2 text-[#D94A4A]">→</span>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center px-3 py-3 text-white hover:bg-white/5 rounded-xl text-base font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <div className="pt-4 grid grid-cols-2 gap-3">
                <a
                  href={getWhatsAppUrl("Hello Dharvika!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl btn-whatsapp text-sm font-semibold"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <a
                  href={getCallUrl()}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl btn-primary text-sm font-semibold"
                >
                  <Phone size={16} />
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
