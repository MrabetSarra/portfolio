"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HERO, SITE } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { EDITORIAL_EASE, LineReveal } from "./MotionPrimitives";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/12 pt-[4.5rem]"
    >
      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-[1380px] flex-col justify-between px-6 pb-10 pt-10 md:px-10 md:pt-14 lg:px-14 lg:pt-16">
        {/* Main Executive Split */}
        <div className="grid flex-1 grid-cols-1 items-center gap-12 py-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Positioning, Headline & Actions */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="mb-7 flex flex-wrap items-center gap-3"
            >
              <span className="surface-panel inline-flex items-center gap-2 border border-white/18 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory">
                <span className="h-1.5 w-1.5 bg-raspberry" aria-hidden="true" />
                {HERO.eyebrowRight}
              </span>
              <span className="inline-flex items-center gap-2 border border-aqua/40 bg-aqua/[0.12] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-aqua backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua" aria-hidden="true" />
                {HERO.availability}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-display text-lg font-medium tracking-[0.04em] text-aqua md:text-xl"
            >
              {SITE.fullName}
            </motion.p>

            <h1 className="mt-3 font-display text-[clamp(2.85rem,6.2vw,5.4rem)] font-semibold leading-[1.01] tracking-[-0.035em] text-white">
              <LineReveal immediate delay={0.12}>
                {HERO.displayLineOne}
              </LineReveal>
              <LineReveal immediate delay={0.2}>
                <span>{HERO.displayLineTwoPrefix} </span>
                <span className="text-aqua">{HERO.displayLineTwoItalic}</span>
              </LineReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-[56ch] text-[15px] leading-[1.72] text-ivory/82 md:text-[16px]"
            >
              {HERO.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 bg-raspberry px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-aqua hover:text-midnight"
              >
                <span>{HERO.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="surface-panel group inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors duration-200 hover:border-aqua hover:text-aqua"
              >
                <span>{HERO.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column — Translucent Framed Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="surface-panel mx-auto max-w-[420px] border border-white/16 p-3 lg:ml-auto lg:mr-0">
              <ArtworkFrame
                variant="portrait-hero"
                surface="aqua"
                aspectClass="aspect-[4/5]"
                label={HERO.portraitLabel}
                imageSrc={HERO.portraitSrc}
                imageAlt={`Portrait of ${SITE.fullName}`}
                imagePosition="object-bottom"
                priority
                index="PORTRAIT"
              />
              <div className="mt-3 flex items-center justify-between border-t border-white/12 px-1 pt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/75">
                <span>{SITE.wordmark}</span>
                <span className="text-aqua">{HERO.eyebrowLeft}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Structured Metadata Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55, ease: EDITORIAL_EASE }}
          className="surface-panel mt-8 grid grid-cols-1 border border-white/12 sm:grid-cols-3"
        >
          <div className="border-b border-white/12 px-5 py-4 sm:border-b-0 sm:border-r">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
              Location
            </span>
            <span className="mt-1 block font-display text-[15px] font-medium text-ivory">
              {HERO.location}
            </span>
          </div>
          <div className="border-b border-white/12 px-5 py-4 sm:border-b-0 sm:border-r">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
              Focus Area
            </span>
            <span className="mt-1 block font-display text-[15px] font-medium text-ivory">
              {HERO.focus}
            </span>
          </div>
          <div className="px-5 py-4">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
              Positioning
            </span>
            <span className="mt-1 block font-display text-[15px] font-medium text-ivory">
              {SITE.positioning}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
