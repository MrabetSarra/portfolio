"use client";

import React from "react";
import { EXPERTISE } from "@/data/portfolio";
import {
  HairlineRule,
  LineReveal,
  Reveal,
  SectionLabel,
} from "./MotionPrimitives";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-aqua py-24 text-charcoal md:py-32 lg:py-36"
    >
      {/* Subtle architectural watermark numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-8 select-none font-display text-[18rem] italic leading-none text-white/25 md:text-[26rem]"
      >
        03
      </span>

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <HairlineRule className="mb-10" />

        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel
              index={EXPERTISE.sectionIndex}
              label={EXPERTISE.sectionLabel}
              className="mb-6"
            />
            <h2 className="font-display text-[clamp(3rem,6.5vw,5.75rem)] font-normal leading-[0.94] tracking-[-0.025em] text-charcoal">
              <LineReveal>
                {EXPERTISE.headlineLead}{" "}
                <em className="italic text-raspberry">
                  {EXPERTISE.headlineItalic}
                </em>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-[15px] leading-[1.75] text-charcoal/85 lg:ml-auto">
              {EXPERTISE.intro}
            </p>
          </Reveal>
        </div>

        {/* Pure Typographic Swiss Matrix (Zero Progress Bars / Zero Icon Soup) */}
        <div className="border-t border-charcoal/25">
          {EXPERTISE.categories.map((category, idx) => (
            <Reveal
              key={category.index}
              delay={idx * 0.06}
              className="group border-b border-charcoal/25 transition-colors duration-300 hover:bg-ivory/40"
            >
              <div className="grid grid-cols-1 gap-6 py-9 md:py-11 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                {/* Roman Numeral Index */}
                <div className="lg:col-span-1">
                  <span className="font-display text-2xl italic text-raspberry">
                    {category.index}.
                  </span>
                </div>

                {/* Category Title & Micro-subtitle */}
                <div className="lg:col-span-4">
                  <h3 className="font-display text-3xl leading-[1.08] tracking-[-0.015em] text-charcoal transition-transform duration-300 group-hover:translate-x-1 md:text-4xl">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/65">
                    {category.subtitle}
                  </p>
                </div>

                {/* Typographic Capability List */}
                <ul className="flex flex-wrap gap-x-8 gap-y-3 lg:col-span-7">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[15px] font-medium text-charcoal/90"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 bg-raspberry transition-transform duration-300 group-hover:scale-125"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
