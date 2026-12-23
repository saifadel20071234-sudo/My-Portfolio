"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvToast, setCvToast] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCvClick = () => {
    if (portfolioData.cvUrl) {
      const link = document.createElement("a");
      link.href = portfolioData.cvUrl;
      link.download = `${portfolioData.fullName.replace(/\s+/g, "-")}-CV.pdf`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setCvToast(true);
    setTimeout(() => setCvToast(false), 3500);
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-black/85 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand */}
          <div className="flex flex-1 items-center">
            <a
              href="#home"
              className="group flex items-center gap-2.5 font-display text-base leading-none font-extrabold tracking-tight text-white transition-colors hover:text-emerald-300 sm:gap-3 sm:text-lg lg:text-xl"
            >
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-emerald-400/40 bg-black shadow-[0_0_14px_rgba(52,211,153,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9">
                <Image
                  src="/images/sa-logo.jpg"
                  alt="SA Logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </span>
              <span>
                Saif El-Islam Adel<span className="text-emerald-400">.</span>
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center justify-center gap-7 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm leading-none font-medium text-zinc-300 transition-colors hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex flex-1 items-center justify-end gap-3">
            <motion.button
              type="button"
              onClick={handleCvClick}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="hidden cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-[#0b100e] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-emerald-400/50 hover:text-emerald-300 sm:inline-flex"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              Download CV
              <Download className="h-3.5 w-3.5 text-zinc-400" />
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-zinc-200 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="border-b border-white/10 bg-black/95 px-6 py-5 backdrop-blur-xl md:hidden"
            >
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-base font-medium text-zinc-200 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    handleCvClick();
                  }}
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download CV
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {cvToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed right-5 bottom-5 z-50 rounded-xl border border-emerald-500/35 bg-[#0c1410]/95 px-4 py-3 text-xs text-zinc-200 backdrop-blur-md"
          >
            CV PDF is being finalized.
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
