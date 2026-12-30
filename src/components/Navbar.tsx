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
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-250 ${
          scrolled
            ? "border-b border-white/12 surface-panel-strong"
            : "border-b border-white/8 bg-midnight/45 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1380px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Personal Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-3 text-ivory"
            aria-label="Sarra Mrabet — Home"
          >
            <span
              className="inline-flex h-7 w-7 items-center justify-center bg-raspberry font-display text-[11px] font-bold tracking-[0.04em] text-white transition-colors duration-200 group-hover:bg-aqua group-hover:text-midnight"
              aria-hidden="true"
            >
              SM
            </span>
            <span className="font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-ivory">
              {SITE.wordmark}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {SITE.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-[12px] font-medium tracking-[0.04em] text-ivory/80 transition-colors duration-200 hover:text-aqua"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-aqua transition-transform duration-250 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 bg-raspberry px-4 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-white transition-colors duration-200 hover:bg-aqua hover:text-midnight"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/22 text-ivory transition-colors hover:border-aqua hover:text-aqua md:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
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
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-midnight/96 px-6 py-6 text-ivory backdrop-blur-lg md:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/14 pb-5">
              <span className="flex items-center gap-3 font-display text-[13px] font-semibold uppercase tracking-[0.2em]">
                <span className="inline-flex h-7 w-7 items-center justify-center bg-raspberry text-[11px] font-bold tracking-[0.04em] text-white">
                  SM
                </span>
                {SITE.wordmark}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-ivory transition-colors hover:border-aqua hover:text-aqua"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav className="flex flex-col py-6" aria-label="Mobile primary">
              {SITE.nav.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.05 + idx * 0.05,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group flex items-center justify-between border-b border-white/12 py-4"
                >
                  <span className="font-display text-3xl font-medium tracking-[-0.02em] text-ivory transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-aqua">
                    {item.label}
                  </span>
                  <span className="font-display text-xs font-semibold tabular-nums text-aqua">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-white/14 pt-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/70">
                {SITE.positioning}
              </p>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 bg-raspberry px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-aqua hover:text-midnight"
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
