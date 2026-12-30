"use client";

import React from "react";
import { ABOUT, SITE } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { Reveal, SectionLabel } from "./MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="relative border-b border-white/12 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/14 pb-6 md:mb-14">
          <SectionLabel index={ABOUT.sectionIndex} label={ABOUT.sectionLabel} />
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/60">
            {SITE.editionLabel}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Translucent Framed Photograph */}
          <Reveal className="lg:col-span-4">
            <figure className="surface-panel group border border-white/14 p-3">
              <ArtworkFrame
                variant="portrait-about"
                surface="ivory"
                aspectClass={ABOUT.portraitSrc ? "aspect-square" : "aspect-[3/4]"}
                label={ABOUT.portraitLabel}
                imageSrc={ABOUT.portraitSrc}
                imageAlt={`${SITE.fullName} in front of the ESPRIT logo wall`}
              />
              <figcaption className="mt-3 flex items-center justify-between border-t border-white/12 px-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/70">
                <span>{ABOUT.captionLeft}</span>
                <span className="tabular-nums text-aqua">
                  {ABOUT.captionRight}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right Column — Summary Statement, Paragraphs & Facts Grid */}
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                {ABOUT.headingLead}{" "}
                <span className="text-aqua">{ABOUT.headingAccent}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {ABOUT.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.78] text-ivory/82"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.2} className="mt-12">
              <div className="surface-panel grid grid-cols-1 border border-white/14 sm:grid-cols-2">
                {ABOUT.metadata.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`p-6 ${
                      idx < 2 ? "border-b border-white/12" : ""
                    } ${
                      idx === 2 ? "border-b border-white/12 sm:border-b-0" : ""
                    } ${idx % 2 === 1 ? "sm:border-l sm:border-white/12" : ""}`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
                      {item.label}
                    </p>
                    <p className="mt-2 font-display text-lg font-medium text-white">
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
