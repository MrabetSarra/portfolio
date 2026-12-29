"use client";

import React from "react";
import { ABOUT, SITE } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { HairlineRule, Reveal, SectionLabel } from "./MotionPrimitives";

export function About() {
  return (
    <section id="about" className="relative bg-ivory py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <HairlineRule className="mb-10" />

        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <SectionLabel index={ABOUT.sectionIndex} label={ABOUT.sectionLabel} />
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal/55">
            {SITE.editionLabel}
          </p>
        </div>

        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Framed Personal Photograph */}
          <Reveal className="lg:col-span-5">
            <figure className="group">
              <div className="relative bg-white p-3 md:p-4">
                <ArtworkFrame
                  variant="portrait-about"
                  surface="ivory"
                  aspectClass="aspect-[3/4]"
                  label={ABOUT.portraitLabel}
                  imageSrc={ABOUT.portraitSrc}
                  imageAlt={`Personal photograph placeholder for ${SITE.fullName}`}
                  index="01"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between border-t border-charcoal/15 pt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/65">
                <span>{ABOUT.captionLeft}</span>
                <span className="tabular-nums text-raspberry">
                  {ABOUT.captionRight}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right Column — Editorial Statement, Placeholder Copy & Metadata */}
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal delay={0.1}>
              <h2 className="font-display text-[clamp(2.35rem,4.5vw,4.15rem)] font-normal leading-[1.06] tracking-[-0.02em] text-charcoal">
                {ABOUT.pullQuoteLead}{" "}
                <em className="italic text-raspberry">
                  {ABOUT.pullQuoteItalic}
                </em>{" "}
                {ABOUT.pullQuoteEnd}
              </h2>
            </Reveal>

            <Reveal delay={0.18} className="mt-10 max-w-2xl space-y-6">
              {ABOUT.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.82] text-charcoal/80 md:text-[16px]"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {/* Swiss Metadata Blocks */}
            <Reveal delay={0.26} className="mt-14">
              <div className="grid grid-cols-1 border-t border-charcoal/20 sm:grid-cols-2">
                {ABOUT.metadata.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`border-b border-charcoal/20 py-5 ${
                      idx % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:pl-8"
                    }`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-raspberry">
                      {item.label}
                    </p>
                    <p className="mt-2 font-display text-2xl leading-tight text-charcoal">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
