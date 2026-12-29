"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Refined editorial deceleration curve (zero bounce, quiet confidence).
 */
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

/**
 * Subtle vertical reveal used across editorial blocks and metadata.
 */
export function Reveal({ children, className = "", delay = 0, y = 22 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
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

/**
 * Masked baseline typographic entrance for monumental display headlines.
 */
export function LineReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: LineRevealProps) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "105%", opacity: 0 }}
        animate={immediate ? { y: "0%", opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
        viewport={immediate ? undefined : VIEWPORT_ONCE}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface SectionLabelProps {
  index: string;
  label: string;
  tone?: "dark" | "raspberry" | "light";
  className?: string;
}

/**
 * Standardized Swiss section eyebrow with tabular index & crisp horizontal rule.
 */
export function SectionLabel({
  index,
  label,
  tone = "dark",
  className = "",
}: SectionLabelProps) {
  const indexColor =
    tone === "light" ? "text-aqua" : "text-raspberry";
  const textColor =
    tone === "light" ? "text-ivory/85" : "text-charcoal/80";
  const ruleColor =
    tone === "light" ? "bg-ivory/35" : "bg-charcoal/30";

  return (
    <div
      className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${className}`}
    >
      <span className={`tabular-nums ${indexColor}`}>{index}</span>
      <span className={`h-px w-8 ${ruleColor}`} aria-hidden="true" />
      <span className={textColor}>{label}</span>
    </div>
  );
}

/**
 * Minimal top scroll progress hairline in Deep Raspberry.
 */
export function ScrollHairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-raspberry"
      style={{ scaleX }}
    />
  );
}

/**
 * Hairline horizontal rule that draws itself from left to right on enter.
 */
export function HairlineRule({
  className = "",
  light = false,
  delay = 0,
}: {
  className?: string;
  light?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      className={`h-px w-full origin-left ${
        light ? "bg-ivory/25" : "bg-charcoal/20"
      } ${className}`}
    />
  );
}
