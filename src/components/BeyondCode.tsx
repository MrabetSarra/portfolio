"use client";

import React from "react";
import { BEYOND_CODE } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import {
  HairlineRule,
  LineReveal,
  Reveal,
  SectionLabel,
} from "./MotionPrimitives";

export function BeyondCode() {
  return (
    <section
      id="beyond"
      className="relative bg-white py-24 text-charcoal md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <HairlineRule className="mb-10" />

        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel
              index={BEYOND_CODE.sectionIndex}
              label={BEYOND_CODE.sectionLabel}
              className="mb-6"
            />
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] font-normal leading-[0.95] tracking-[-0.025em] text-charcoal">
              <LineReveal>
                {BEYOND_CODE.headlineLead}{" "}
                <em className="italic text-raspberry">
                  {BEYOND_CODE.headlineItalic}
                </em>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="text-[14px] leading-[1.75] text-charcoal/75 md:text-[15px]">
              {BEYOND_CODE.intro}
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Gallery (staggered vertical offset on desktop) */}
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-8 lg:gap-10">
          {BEYOND_CODE.items.map((item, idx) => {
            const colClass =
              idx === 0
                ? "md:col-span-4"
                : idx === 1
                ? "md:col-span-4 md:mt-16"
                : "md:col-span-4 md:mt-6";

            const aspectClass = idx === 1 ? "aspect-[4/5]" : "aspect-[4/3]";

            return (
              <Reveal key={item.id} delay={idx * 0.08} className={colClass}>
                <article className="group">
                  <ArtworkFrame
                    variant={item.artworkVariant}
                    surface={item.tone}
                    aspectClass={aspectClass}
                    label={item.aspectLabel}
                    imageSrc={item.imageSrc}
                    index={item.index}
                  />

                  <div className="mt-5 border-t border-charcoal/18 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-raspberry">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-[1.08] tracking-[-0.015em] text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.72] text-charcoal/75">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
