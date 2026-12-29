"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SELECTED_WORK, type ProjectItem } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import {
  HairlineRule,
  LineReveal,
  Reveal,
  SectionLabel,
} from "./MotionPrimitives";
import { ProjectDrawer } from "./ProjectDrawer";

function CaseStudyMeta({
  project,
  inverted = false,
}: {
  project: ProjectItem;
  inverted?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${
        inverted ? "text-charcoal/80" : "text-charcoal/65"
      }`}
    >
      <span className="tabular-nums text-raspberry">{project.index}</span>
      <span className="h-px w-5 bg-charcoal/30" aria-hidden="true" />
      <span>{project.category}</span>
      <span className="h-1 w-1 bg-raspberry" aria-hidden="true" />
      <span className="tabular-nums">{project.year}</span>
    </div>
  );
}

function CaseStudyAction({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group/btn inline-flex items-center gap-2.5 border-b border-charcoal pb-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal transition-colors duration-300 hover:border-raspberry hover:text-raspberry"
    >
      <span>View Case Study</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
    </button>
  );
}

function StackRow({ stack, onWhite = false }: { stack: string[]; onWhite?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology placeholders">
      {stack.map((item) => (
        <li
          key={item}
          className={`border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal/80 ${
            onWhite
              ? "border-charcoal/20 bg-ivory"
              : "border-charcoal/20 bg-white/75"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function SelectedWork() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const projects = SELECTED_WORK.projects;

  return (
    <section id="work" className="relative bg-ivory py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <HairlineRule className="mb-10" />

        {/* Section Header */}
        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel
              index={SELECTED_WORK.sectionIndex}
              label={SELECTED_WORK.sectionLabel}
              className="mb-6"
            />
            <h2 className="font-display text-[clamp(3rem,6.8vw,6rem)] font-normal leading-[0.94] tracking-[-0.025em] text-charcoal">
              <LineReveal>
                {SELECTED_WORK.headlineLead}{" "}
                <em className="italic text-raspberry">
                  {SELECTED_WORK.headlineItalic}
                </em>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="text-[14px] leading-[1.75] text-charcoal/75 md:text-[15px]">
              {SELECTED_WORK.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Distinct Editorial Case Study Spreads */}
        <div className="space-y-24 md:space-y-32 lg:space-y-36">
          {projects.map((project) => {
            /* Layout 01: Full-width hero spread */
            if (project.layoutVariant === "hero-wide") {
              return (
                <Reveal key={project.id} className="group">
                  <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Open case study preview for ${project.title}`}
                      className="relative block w-full text-left lg:col-span-8"
                    >
                      <div className="relative overflow-hidden">
                        <ArtworkFrame
                          variant={project.artworkVariant}
                          surface="aqua"
                          aspectClass="aspect-[16/10]"
                          label={project.aspectLabel}
                          imageSrc={project.imageSrc}
                          index={project.index}
                        />
                        {/* Hover stamp inside frame */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-5 top-5 inline-flex items-center gap-1.5 bg-raspberry px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 -translate-y-1"
                        >
                          Open Case <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </button>

                    <div className="space-y-6 lg:col-span-4 lg:pl-4">
                      <span
                        aria-hidden="true"
                        className="block font-display text-6xl italic leading-none text-aqua md:text-7xl"
                      >
                        {project.index}
                      </span>
                      <CaseStudyMeta project={project} />
                      <h3 className="font-display text-4xl leading-[1.02] tracking-[-0.02em] text-charcoal md:text-[2.95rem]">
                        {project.title}
                      </h3>
                      <p className="text-[15px] leading-[1.75] text-charcoal/80">
                        {project.summary}
                      </p>
                      <StackRow stack={project.stack} />
                      <div className="pt-2">
                        <CaseStudyAction onClick={() => setActiveProject(project)} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            }

            /* Layout 02: Inverted asymmetric pair with White gallery frame */
            if (project.layoutVariant === "asymmetric-pair") {
              return (
                <Reveal key={project.id} className="group">
                  <article className="grid grid-cols-1 items-center gap-10 border-t border-charcoal/18 pt-14 lg:grid-cols-12 lg:gap-16 lg:pt-20">
                    <div className="order-2 space-y-6 border-l-2 border-raspberry pl-6 md:pl-8 lg:order-1 lg:col-span-5">
                      <CaseStudyMeta project={project} />
                      <h3 className="font-display text-4xl leading-[1.02] tracking-[-0.02em] text-charcoal md:text-5xl">
                        {project.title}
                      </h3>
                      <p className="text-[15px] leading-[1.78] text-charcoal/80">
                        {project.summary}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">
                        Role: <span className="text-charcoal">{project.role}</span>
                      </p>
                      <StackRow stack={project.stack} onWhite />
                      <div className="pt-2">
                        <CaseStudyAction onClick={() => setActiveProject(project)} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Open case study preview for ${project.title}`}
                      className="order-1 block w-full text-left lg:order-2 lg:col-span-6 lg:col-start-7"
                    >
                      <div className="relative bg-white p-3 md:p-5">
                        <ArtworkFrame
                          variant={project.artworkVariant}
                          surface="ivory"
                          aspectClass="aspect-[4/5]"
                          label={project.aspectLabel}
                          imageSrc={project.imageSrc}
                          index={project.index}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-8 top-8 inline-flex items-center gap-1.5 bg-charcoal px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 -translate-y-1"
                        >
                          Inspect <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </button>
                  </article>
                </Reveal>
              );
            }

            /* Layout 03: Aqua Splash editorial showcase band */
            if (project.layoutVariant === "aqua-band") {
              return (
                <Reveal key={project.id} className="group">
                  <article className="bg-aqua px-6 py-10 md:px-12 md:py-14 lg:px-16 lg:py-16">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-charcoal/20 pb-6">
                      <div className="space-y-3">
                        <CaseStudyMeta project={project} inverted />
                        <h3 className="font-display text-4xl leading-[1] tracking-[-0.02em] text-charcoal md:text-6xl">
                          {project.title}
                        </h3>
                      </div>
                      <CaseStudyAction onClick={() => setActiveProject(project)} />
                    </div>

                    <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`Open case study preview for ${project.title}`}
                        className="relative block w-full text-left lg:col-span-8"
                      >
                        <ArtworkFrame
                          variant={project.artworkVariant}
                          surface="white"
                          aspectClass="aspect-[16/9]"
                          label={project.aspectLabel}
                          imageSrc={project.imageSrc}
                          index={project.index}
                        />
                      </button>

                      <div className="space-y-6 lg:col-span-4 lg:pb-2">
                        <p className="text-[15px] leading-[1.78] text-charcoal/85">
                          {project.summary}
                        </p>
                        <StackRow stack={project.stack} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            }

            /* Layout 04: Offset split with Deep Raspberry graphic stage */
            return (
              <Reveal key={project.id} className="group">
                <article className="grid grid-cols-1 items-center gap-10 border-t border-charcoal/18 pt-14 lg:grid-cols-12 lg:gap-14 lg:pt-20">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Open case study preview for ${project.title}`}
                    className="relative block w-full text-left lg:col-span-7"
                  >
                    <ArtworkFrame
                      variant={project.artworkVariant}
                      surface="raspberry"
                      aspectClass="aspect-[5/4]"
                      label={project.aspectLabel}
                      imageSrc={project.imageSrc}
                      index={project.index}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-5 inline-flex items-center gap-1.5 bg-aqua px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 -translate-y-1"
                    >
                      Open Case <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>

                  <div className="space-y-6 lg:col-span-5">
                    <CaseStudyMeta project={project} />
                    <h3 className="font-display text-4xl leading-[1.02] tracking-[-0.02em] text-charcoal md:text-5xl">
                      {project.title}
                    </h3>
                    <p className="text-[15px] leading-[1.78] text-charcoal/80">
                      {project.summary}
                    </p>
                    <StackRow stack={project.stack} />
                    <div className="pt-2">
                      <CaseStudyAction onClick={() => setActiveProject(project)} />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
