"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-charcoal/12 bg-ivory/95 backdrop-blur-sm"
            : "border-b border-transparent bg-ivory/80"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Personal Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 text-charcoal"
            aria-label="Sarra Mrabet — Home"
          >
            <span
              className="inline-block h-2 w-2 bg-raspberry transition-transform duration-300 group-hover:rotate-45"
              aria-hidden="true"
            />
            <span className="text-[12px] font-bold uppercase tracking-[0.26em] text-charcoal">
              {SITE.wordmark}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-9 md:flex"
          >
            {SITE.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/78 transition-colors duration-200 hover:text-charcoal"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-raspberry transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Desktop Contact CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 border border-raspberry bg-raspberry px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-charcoal hover:border-charcoal"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-raspberry hover:text-raspberry md:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-raspberry px-6 py-6 text-ivory md:hidden"
          >
            <div className="flex items-center justify-between border-b border-ivory/20 pb-5">
              <span className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.26em]">
                <span className="inline-block h-2 w-2 bg-aqua" aria-hidden="true" />
                {SITE.wordmark}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/35 text-ivory transition-colors hover:border-aqua hover:text-aqua"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav className="flex flex-col gap-2 py-8" aria-label="Mobile primary">
              {SITE.nav.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + idx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group flex items-baseline justify-between border-b border-ivory/15 py-3.5"
                >
                  <span className="font-display text-5xl leading-none tracking-[-0.01em] text-ivory transition-transform duration-300 group-hover:translate-x-2">
                    {item.label}
                  </span>
                  <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-aqua">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-ivory/20 pt-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/75">
                {SITE.positioning}
              </p>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 bg-aqua px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-white"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
