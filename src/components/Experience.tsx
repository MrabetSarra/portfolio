"use client";

import React from "react";
import { EXPERIENCE, type TimelineEntry } from "@/data/portfolio";
import { LineReveal, Reveal, SectionLabel } from "./MotionPrimitives";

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
      <div className="mb-8 flex items-center justify-between border-b border-white/16 pb-3.5">
        <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
          {heading}
        </h3>
        <span className="border border-aqua/40 bg-aqua/[0.1] px-2.5 py-0.5 font-display text-[11px] font-semibold tabular-nums text-aqua backdrop-blur-sm">
          {count}
        </span>
      </div>

      <div className="relative space-y-6 border-l border-white/18 pl-6 md:pl-8">
        {entries.map((entry, idx) => (
          <Reveal key={entry.id} delay={idx * 0.05} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[29px] top-6 h-2.5 w-2.5 md:-left-[37px] ${
                highlightFirst && idx === 0
                  ? "bg-raspberry ring-2 ring-aqua/60"
                  : "border border-aqua/70 bg-midnight"
              }`}
            />

            <article className="surface-panel grid grid-cols-1 gap-4 border border-white/14 p-6 transition-colors duration-200 hover:border-aqua/45 md:grid-cols-12 md:gap-8 md:p-7">
              <div className="md:col-span-3">
                <p className="font-display text-xs font-semibold uppercase tabular-nums tracking-[0.14em] text-aqua">
                  {entry.period}
                </p>
                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/58">
                  {entry.location}
                </p>
              </div>

              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-xl font-semibold tracking-[-0.02em] text-white md:text-2xl">
                    {entry.roleOrDegree}
                  </h4>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ivory/75">
                    {entry.organization}
                  </span>
                </div>

                <p className="mt-3 max-w-2xl text-[14px] leading-[1.72] text-ivory/82 md:text-[15px]">
                  {entry.description}
                </p>

                {entry.responsibilities && entry.responsibilities.length > 0 && (
                  <ul className="mt-4 max-w-2xl space-y-2">
                    {entry.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-ivory/80"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 inline-block h-1 w-1 shrink-0 bg-aqua"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/18 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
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
      className="relative border-b border-white/12 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 grid grid-cols-1 items-end gap-6 border-b border-white/14 pb-8 md:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel
              index={EXPERIENCE.sectionIndex}
              label={EXPERIENCE.sectionLabel}
              className="mb-5"
            />
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              <LineReveal>
                {EXPERIENCE.headlineLead}{" "}
                <span className="text-aqua">
                  {EXPERIENCE.headlineItalic}
                </span>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md text-[14px] leading-[1.72] text-ivory/78 md:text-[15px] lg:ml-auto">
              {EXPERIENCE.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="space-y-16 md:space-y-20">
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
