"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import { portfolioDataAr } from "@/data/portfolioAr";

export function ContactSection() {
  const { isArabic } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = portfolioData.socials.email;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formState.subject || `Portfolio Inquiry from ${formState.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 pt-16 pb-10 sm:pt-24 sm:pb-12 lg:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-emerald-400 uppercase">
            {isArabic ? "05 — تواصل معي" : "05 — GET IN TOUCH"}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
            {isArabic ? (
              <>
                لنعمل <span className="text-emerald-400">معاً.</span>
              </>
            ) : (
              <>
                LET&apos;S WORK <span className="text-emerald-400">TOGETHER.</span>
              </>
            )}
          </h2>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: Contact Info Cards */}
          <div className="space-y-4 lg:col-span-5">
            <motion.div
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b100e] p-5 transition-colors hover:border-emerald-500/45"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                    {isArabic ? "البريد الإلكتروني" : "Email"}
                  </p>
                  <a
                    href={portfolioData.socials.email}
                    dir="ltr"
                    className="block truncate text-sm font-medium text-white hover:text-emerald-400"
                  >
                    {portfolioData.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="ml-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </motion.div>

            <motion.a
              href={`https://wa.me/${portfolioData.phoneRaw.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0b100e] p-5 transition-colors hover:border-emerald-500/45"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                  {isArabic ? "واتساب" : "WhatsApp"}
                </p>
                <p dir="ltr" className="text-sm font-medium text-white">
                  {portfolioData.phone}
                </p>
              </div>
            </motion.a>

            <motion.div
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#0b100e] p-5 transition-colors hover:border-emerald-500/45"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                  {isArabic ? "الموقع" : "Location"}
                </p>
                <p className="text-sm font-medium text-white">
                  {isArabic ? portfolioDataAr.location : portfolioData.location}
                </p>
              </div>
            </motion.div>

            {/* Social links carried over from the hero for strict reference parity */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/15 hover:text-emerald-300"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/15 hover:text-emerald-300"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Send Message Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#0b100e] p-5 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-lg font-semibold text-white">
              {isArabic ? "أرسل رسالة" : "Send a message"}
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder={isArabic ? "الاسم" : "Your name"}
                value={formState.name}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, name: e.target.value }))
                }
                className="w-full rounded-xl border border-white/10 bg-[#050706] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500/60"
              />
              <input
                type="email"
                required
                placeholder={isArabic ? "البريد الإلكتروني" : "Your email"}
                value={formState.email}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, email: e.target.value }))
                }
                className="w-full rounded-xl border border-white/10 bg-[#050706] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500/60"
              />
            </div>

            <input
              type="text"
              required
              placeholder={isArabic ? "الموضوع" : "Subject"}
              value={formState.subject}
              onChange={(e) =>
                setFormState((s) => ({ ...s, subject: e.target.value }))
              }
              className="mt-4 w-full rounded-xl border border-white/10 bg-[#050706] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500/60"
            />

            <textarea
              rows={4}
              required
              placeholder={isArabic ? "رسالتك..." : "Your message"}
              value={formState.message}
              onChange={(e) =>
                setFormState((s) => ({ ...s, message: e.target.value }))
              }
              className="mt-4 w-full resize-none rounded-xl border border-white/10 bg-[#050706] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-emerald-500/60"
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-3.5 font-mono text-xs font-bold tracking-widest text-black uppercase transition-opacity hover:opacity-95"
            >
              <Send className="h-3.5 w-3.5" />
              {submitted
                ? isArabic
                  ? "جاري فتح تطبيق البريد..."
                  : "Opening Mail Client..."
                : isArabic
                  ? "إرسال الرسالة"
                  : "Send Message"}
            </motion.button>
          </form>
        </div>

        {/* Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center text-xs text-zinc-500 sm:mt-20 sm:flex-row sm:text-start">
          <p>
            © 2026 {isArabic ? portfolioDataAr.fullName : portfolioData.fullName}.{" "}
            {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </p>
          <p className="font-mono text-[11px]">
            {isArabic ? "صُمم وطُوّر بكل" : "Designed & built with"}{" "}
            <span className="text-emerald-400">♥</span>{" "}
            {isArabic ? "في مصر" : "in Egypt"}
          </p>
        </footer>
      </div>
    </section>
  );
}
