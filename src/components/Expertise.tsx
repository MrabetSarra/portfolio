"use client";

import React from "react";
import { EXPERTISE } from "@/data/portfolio";
import { LineReveal, Reveal, SectionLabel } from "./MotionPrimitives";

export function Expertise() {
  return (
    <section
      id="skills"
      className="relative border-b border-white/12 py-20 text-ivory md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 grid grid-cols-1 items-end gap-6 border-b border-white/14 pb-8 md:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel
              index={EXPERTISE.sectionIndex}
              label={EXPERTISE.sectionLabel}
              className="mb-5"
            />
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              <LineReveal>
                {EXPERTISE.headlineLead}{" "}
                <span className="text-aqua">
                  {EXPERTISE.headlineItalic}
                </span>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md text-[14px] leading-[1.72] text-ivory/80 md:text-[15px] lg:ml-auto">
              {EXPERTISE.intro}
            </p>
          </Reveal>
        </div>

        {/* Clean 4x2 Frosted Architectural Skills Matrix (Zero percentages or skill levels) */}
        <div className="grid grid-cols-1 gap-px border border-white/14 bg-white/14 md:grid-cols-2">
          {EXPERTISE.categories.map((category, idx) => (
            <Reveal
              key={category.index}
              delay={(idx % 4) * 0.04}
              className="surface-panel group flex flex-col justify-between p-6 transition-colors duration-250 hover:bg-aqua/[0.1] md:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-white md:text-[1.4rem]">
                    {category.title}
                  </h3>
                  <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center bg-raspberry px-1.5 font-display text-xs font-semibold tabular-nums text-white transition-colors duration-200 group-hover:bg-aqua group-hover:text-midnight">
                    {category.index}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 border border-white/16 bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-ivory/90 transition-colors duration-200 group-hover:border-aqua/35"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-1 w-1 shrink-0 bg-aqua"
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
