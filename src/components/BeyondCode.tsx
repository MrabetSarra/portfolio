"use client";

import React from "react";
import { BEYOND_CODE } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { LineReveal, Reveal, SectionLabel } from "./MotionPrimitives";

export function BeyondCode() {
  return (
    <section
      id="beyond"
      className="relative py-20 text-ivory md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 grid grid-cols-1 items-end gap-6 border-b border-white/14 pb-8 md:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel
              index={BEYOND_CODE.sectionIndex}
              label={BEYOND_CODE.sectionLabel}
              className="mb-5"
            />
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-white">
              <LineReveal>
                {BEYOND_CODE.headlineLead}{" "}
                <span className="text-aqua">
                  {BEYOND_CODE.headlineItalic}
                </span>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md text-[14px] leading-[1.72] text-ivory/78 md:text-[15px] lg:ml-auto">
              {BEYOND_CODE.intro}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {BEYOND_CODE.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="surface-panel group flex h-full flex-col border border-white/14 p-3 transition-colors duration-200 hover:border-aqua/45">
                <ArtworkFrame
                  variant={item.artworkVariant}
                  surface={item.tone}
                  aspectClass="aspect-square"
                  label={item.aspectLabel}
                  imageSrc={item.imageSrc}
                  imageAlt={item.aspectLabel}
                  imagePosition={item.imagePosition ?? "object-center"}
                  index={item.index}
                />

                <div className="flex flex-1 flex-col p-4 pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-white md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-ivory/78">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
