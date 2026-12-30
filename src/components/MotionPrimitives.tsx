"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = "", delay = 0, y = 16 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function LineReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: LineRevealProps) {
  return (
    <span className={`block overflow-hidden pb-[0.04em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "100%", opacity: 0 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={immediate ? undefined : VIEWPORT_ONCE}
        transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface SectionLabelProps {
  index: string;
  label: string;
  tone?: "dark" | "light";
  className?: string;
}

export function SectionLabel({
  index,
  label,
  tone = "dark",
  className = "",
}: SectionLabelProps) {
  const indexBg =
    tone === "light"
      ? "bg-aqua text-midnight"
      : "bg-raspberry text-white";
  const textColor =
    tone === "light" ? "text-ivory/90" : "text-aqua";

  return (
    <div
      className={`inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] ${className}`}
    >
      <span
        className={`inline-flex h-5 min-w-6 items-center justify-center px-1.5 font-display text-[11px] font-semibold tabular-nums ${indexBg}`}
      >
        {index}
      </span>
      <span className={textColor}>{label}</span>
    </div>
  );
}

export function ScrollHairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-aqua"
      style={{ scaleX }}
    />
  );
}
