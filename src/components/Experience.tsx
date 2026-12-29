"use client";

import React from "react";
import { EXPERIENCE, type TimelineEntry } from "@/data/portfolio";
import {
  HairlineRule,
  LineReveal,
  Reveal,
  SectionLabel,
} from "./MotionPrimitives";

function TimelineBlock({
  heading,
  count,
  entries,
  highlightFirst = false,
}: {
  heading: string;
  count: string;
  entries: TimelineEntry[];
  highlightFirst?: boolean;
}) {
  return (
    <div>
      <div className="mb-8 flex items-baseline justify-between border-b border-charcoal/25 pb-4">
        <h3 className="text-[12px] font-bold uppercase tracking-[0.24em] text-charcoal">
          {heading}
        </h3>
        <span className="text-[11px] font-semibold tabular-nums tracking-[0.2em] text-raspberry">
          ({count})
        </span>
      </div>

      <div className="divide-y divide-charcoal/16">
        {entries.map((entry, idx) => (
          <Reveal
            key={entry.id}
            delay={idx * 0.06}
            className="group grid grid-cols-1 gap-4 py-8 transition-colors duration-300 md:grid-cols-12 md:gap-8 md:py-10"
          >
            {/* Period Column */}
            <div className="md:col-span-3">
              <div className="flex items-center gap-2.5">
                {highlightFirst && idx === 0 && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 bg-raspberry"
                  />
                )}
                <span className="text-[12px] font-semibold tabular-nums uppercase tracking-[0.18em] text-raspberry">
                  {entry.period}
                </span>
              </div>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-charcoal/55">
                {entry.location}
              </p>
            </div>

            {/* Role & Description Column */}
            <div className="md:col-span-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-3xl leading-[1.08] tracking-[-0.015em] text-charcoal transition-transform duration-300 group-hover:translate-x-1 md:text-[2.15rem]">
                  {entry.roleOrDegree}
                </h4>
                <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">
                  {entry.organization}
                </span>
              </div>

              <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-charcoal/78">
                {entry.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-charcoal/18 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-ivory py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <HairlineRule className="mb-10" />

        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel
              index={EXPERIENCE.sectionIndex}
              label={EXPERIENCE.sectionLabel}
              className="mb-6"
            />
            <h2 className="font-display text-[clamp(3rem,6.4vw,5.75rem)] font-normal leading-[0.94] tracking-[-0.025em] text-charcoal">
              <LineReveal>
                {EXPERIENCE.headlineLead}{" "}
                <em className="italic text-raspberry">
                  {EXPERIENCE.headlineItalic}
                </em>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="text-[14px] leading-[1.75] text-charcoal/75 md:text-[15px]">
              {EXPERIENCE.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="space-y-20 md:space-y-24">
          <TimelineBlock
            heading="Experience"
            count={`0${EXPERIENCE.experienceList.length}`}
            entries={EXPERIENCE.experienceList}
            highlightFirst
          />

          <TimelineBlock
            heading="Education"
            count={`0${EXPERIENCE.educationList.length}`}
            entries={EXPERIENCE.educationList}
          />
        </div>
      </div>
    </section>
  );
}
