"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HERO, SITE } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { EDITORIAL_EASE, LineReveal } from "./MotionPrimitives";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Restrained scroll-linked parallax on the portrait plate and geometric accent
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const stampY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory pt-20 swiss-grid-subtle"
    >
      {/* Vertical right-side architectural Aqua Splash block on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-[86%] w-[36%] bg-aqua/45 lg:block"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1440px] flex-col justify-between px-6 pb-10 pt-8 md:px-10 md:pt-12 lg:px-14 lg:pt-14">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/18 pb-5 text-[11px] font-semibold uppercase tracking-[0.22em]"
        >
          <div className="flex flex-wrap items-center gap-3 text-charcoal/85">
            <span>{HERO.eyebrowLeft}</span>
            <span className="h-1 w-1 bg-raspberry" aria-hidden="true" />
            <span>{HERO.eyebrowRight}</span>
          </div>

          <div className="flex items-center gap-2.5 text-charcoal/80">
            <span
              className="inline-block h-2 w-2 rounded-full bg-raspberry"
              aria-hidden="true"
            />
            <span>{HERO.availability}</span>
          </div>
        </motion.div>

        {/* Main Asymmetric Editorial Composition */}
        <div className="grid flex-1 grid-cols-1 items-center gap-12 py-10 md:py-14 lg:grid-cols-12 lg:gap-10 lg:py-12">
          {/* Left Typography Column */}
          <div className="lg:col-span-7 xl:col-span-7">
            {/* Prominent Personal Name */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="mb-6 flex items-center gap-4"
            >
              <span className="h-[2px] w-10 bg-raspberry" aria-hidden="true" />
              <span className="text-sm font-bold uppercase tracking-[0.28em] text-charcoal md:text-[15px]">
                {SITE.fullName}
              </span>
            </motion.div>

            {/* Monumental Display Headline */}
            <h1 className="font-display text-[clamp(3.6rem,9.2vw,8.4rem)] font-normal leading-[0.89] tracking-[-0.025em] text-charcoal">
              <LineReveal immediate delay={0.14}>
                {HERO.displayLineOne}
              </LineReveal>
              <LineReveal immediate delay={0.24}>
                <span>{HERO.displayLineTwoPrefix} </span>
                <em className="italic text-raspberry">
                  {HERO.displayLineTwoItalic}
                </em>
              </LineReveal>
              <LineReveal immediate delay={0.34}>
                {HERO.displayLineThree}
              </LineReveal>
            </h1>

            {/* Intro & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48, ease: EDITORIAL_EASE }}
              className="mt-8 max-w-xl space-y-8 md:mt-10"
            >
              <p className="border-l-2 border-aqua pl-5 text-[15px] leading-[1.7] text-charcoal/82 md:text-base">
                {HERO.introPlaceholder}
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-3 bg-charcoal px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:bg-raspberry hover:text-white"
                >
                  <span>{HERO.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 border-b border-charcoal/40 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal transition-colors duration-300 hover:border-raspberry hover:text-raspberry"
                >
                  <span>{HERO.secondaryCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Art-Directed Portrait Stage */}
          <div className="relative lg:col-span-5 xl:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.25, ease: EDITORIAL_EASE }}
              style={{ y: portraitY }}
              className="group relative mx-auto max-w-[440px] lg:ml-auto lg:mr-0"
            >
              {/* Solid offset architectural frame in Warm Ivory / White */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 h-full w-full border border-charcoal/25 bg-white"
              />

              <div className="relative">
                <ArtworkFrame
                  variant="portrait-hero"
                  surface="aqua"
                  aspectClass="aspect-[4/5]"
                  label={HERO.portraitLabel}
                  imageSrc={HERO.portraitSrc}
                  imageAlt={`Portrait placeholder for ${SITE.fullName}`}
                  index="00"
                />
              </div>

              {/* Floating Editorial Monogram Plate */}
              <motion.div
                style={{ y: stampY }}
                aria-hidden="true"
                className="absolute -left-6 top-10 hidden border border-raspberry bg-raspberry px-4 py-3 text-ivory sm:block lg:-left-10"
              >
                <p className="font-display text-2xl italic leading-none">SM</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-aqua">
                  FS / DEV
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Metadata Rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.62, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 gap-4 border-t border-charcoal/18 pt-5 text-[11px] uppercase tracking-[0.2em] sm:grid-cols-3"
        >
          <div>
            <span className="block text-charcoal/55">Based In</span>
            <span className="mt-1 block font-semibold text-charcoal">
              {HERO.location}
            </span>
          </div>
          <div>
            <span className="block text-charcoal/55">Primary Focus</span>
            <span className="mt-1 block font-semibold text-charcoal">
              {HERO.focus}
            </span>
          </div>
          <div className="sm:text-right">
            <a
              href="#about"
              className="inline-flex items-center gap-2 font-semibold text-raspberry transition-colors hover:text-charcoal"
            >
              <span>Scroll to Explore</span>
              <span aria-hidden="true" className="inline-block h-px w-6 bg-current" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
