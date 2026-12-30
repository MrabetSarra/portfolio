"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SELECTED_WORK, type ProjectItem } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { LineReveal, Reveal, SectionLabel } from "./MotionPrimitives";
import { ProjectDrawer } from "./ProjectDrawer";

function CaseStudyMeta({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/70">
      <span className="font-display tabular-nums text-aqua">
        {project.index}
      </span>
      <span className="h-3 w-px bg-white/25" aria-hidden="true" />
      <span>{project.category}</span>
      <span className="h-1 w-1 bg-aqua/70" aria-hidden="true" />
      <span className="tabular-nums">{project.year}</span>
    </div>
  );
}

function CaseStudySpecs({ project }: { project: ProjectItem }) {
  return (
    <div className="grid grid-cols-2 gap-4 border-y border-white/12 py-4 text-[11px]">
      <div>
        <span className="block font-semibold uppercase tracking-[0.16em] text-ivory/55">
          Scope
        </span>
        <span className="mt-1 block font-medium text-white">
          {project.role}
        </span>
      </div>
      <div>
        <span className="block font-semibold uppercase tracking-[0.16em] text-ivory/55">
          Timeline / Status
        </span>
        <span className="mt-1 block font-medium tabular-nums text-white">
          {project.year}
        </span>
      </div>
    </div>
  );
}

function StackRow({
  stack,
  maxVisible = 6,
}: {
  stack: string[];
  maxVisible?: number;
}) {
  const visible = stack.slice(0, maxVisible);
  const remaining = stack.length - visible.length;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {visible.map((item) => (
        <li
          key={item}
          className="border border-white/16 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory/85"
        >
          {item}
        </li>
      ))}
      {remaining > 0 && (
        <li className="border border-aqua/35 bg-aqua/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-aqua">
          +{remaining} more
        </li>
      )}
    </ul>
  );
}

function CaseStudyButton({
  onClick,
  solid = false,
}: {
  onClick: () => void;
  solid?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        solid
          ? "group/btn inline-flex items-center gap-2 bg-raspberry px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-aqua hover:text-midnight"
          : "group/btn inline-flex items-center gap-2 border border-white/25 bg-white/[0.03] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors duration-200 hover:border-aqua hover:text-aqua"
      }
    >
      <span>View Case Study</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
    </button>
  );
}

function ProjectTitleBlock({ project }: { project: ProjectItem }) {
  const showInlineLogo = Boolean(project.logoSrc && project.imageSrc);
  return (
    <div className="flex items-center gap-3.5">
      {showInlineLogo && project.logoSrc && (
        <div
          className={
            project.logoShape === "circle"
              ? "relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/20"
              : "relative h-11 w-11 shrink-0 overflow-hidden border border-white/18 bg-white p-1"
          }
        >
          <Image
            src={project.logoSrc}
            alt={project.logoAlt ?? `${project.title} logo`}
            fill
            sizes="48px"
            className={
              project.logoShape === "circle"
                ? "object-cover scale-[1.03]"
                : "object-contain"
            }
          />
        </div>
      )}
      <div>
        <h3 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-white">
          {project.title}
        </h3>
        {project.taglineOrSubtitle && (
          <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-aqua">
            {project.taglineOrSubtitle}
          </p>
        )}
      </div>
    </div>
  );
}

function GalleryThumbStrip({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: (project: ProjectItem, slideIndex: number) => void;
}) {
  if (!project.gallery || project.gallery.length <= 1) return null;
  const cols =
    project.gallery.length >= 5
      ? "grid-cols-2 sm:grid-cols-5"
      : project.gallery.length === 4
      ? "grid-cols-2 sm:grid-cols-4"
      : "grid-cols-3";

  return (
    <div className={`grid ${cols} gap-2.5`}>
      {project.gallery.map((shot, idx) => (
        <button
          key={shot.src}
          type="button"
          onClick={() => onOpen(project, idx)}
          aria-label={`Inspect ${project.title} screenshot: ${shot.caption}`}
          className="group/thumb relative aspect-[16/9] overflow-hidden border border-white/16 bg-midnight transition-colors hover:border-aqua"
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(max-width: 768px) 45vw, 18vw"
            className="object-cover object-top transition-transform duration-300 group-hover/thumb:scale-[1.04]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-midnight/80 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-ivory transition-colors group-hover/thumb:bg-raspberry group-hover/thumb:text-white"
          >
            <span className="tabular-nums">0{idx + 1}</span>
            <span className="truncate pl-1.5">
              {shot.caption.split(" — ")[0]}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

export function SelectedWork() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const projects = SELECTED_WORK.projects;

  const openCaseStudy = (project: ProjectItem, initial = 0) => {
    setSlideIndex(initial);
    setActiveProject(project);
  };

  return (
    <section
      id="work"
      className="relative border-b border-white/12 py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-14 grid grid-cols-1 items-end gap-6 border-b border-white/14 pb-8 md:mb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel
              index={SELECTED_WORK.sectionIndex}
              label={SELECTED_WORK.sectionLabel}
              className="mb-5"
            />
            <h2 className="font-display text-[clamp(2.25rem,4.6vw,3.85rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              <LineReveal>
                {SELECTED_WORK.headlineLead}{" "}
                <span className="text-aqua">
                  {SELECTED_WORK.headlineItalic}
                </span>
              </LineReveal>
            </h2>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md text-[14px] leading-[1.72] text-ivory/78 md:text-[15px] lg:ml-auto">
              {SELECTED_WORK.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Distinct Architectural Case Study Layouts */}
        <div className="space-y-14 md:space-y-20">
          {projects.map((project) => {
            /* Project 01 — Featured Wide Showcase (HackFlow) */
            if (project.layoutVariant === "hero-wide") {
              return (
                <Reveal key={project.id} className="group">
                  <article className="surface-panel grid grid-cols-1 border border-white/14 transition-colors duration-300 hover:border-aqua/35 lg:grid-cols-12">
                    <div className="flex flex-col justify-center gap-3 p-3 lg:col-span-8 lg:p-4">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(project, 0)}
                        aria-label={`Open case study for ${project.title}`}
                        className="relative block w-full text-left"
                      >
                        <ArtworkFrame
                          variant={project.artworkVariant}
                          surface="aqua"
                          aspectClass={project.imageSrc ? "aspect-[2/1]" : "aspect-[16/10]"}
                          label={project.aspectLabel}
                          imageSrc={project.imageSrc ?? project.logoSrc}
                          imageAlt={
                            project.imageSrc
                              ? project.gallery?.[0]?.alt ?? project.title
                              : project.logoAlt ?? `${project.title} logo`
                          }
                          imageFit={project.imageSrc ? "cover" : "contain"}
                          index={`CASE ${project.index}`}
                        />
                      </button>

                      <GalleryThumbStrip
                        project={project}
                        onOpen={openCaseStudy}
                      />
                    </div>

                    <div className="flex flex-col justify-between gap-6 border-t border-white/12 p-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-8">
                      <div className="space-y-5">
                        <CaseStudyMeta project={project} />
                        <ProjectTitleBlock project={project} />
                        <p className="text-[14px] leading-[1.72] text-ivory/80 md:text-[15px]">
                          {project.summary}
                        </p>
                        <CaseStudySpecs project={project} />
                        <StackRow
                          stack={project.stack}
                          maxVisible={project.cardStackCount}
                        />
                      </div>

                      <div className="pt-2">
                        <CaseStudyButton
                          solid
                          onClick={() => openCaseStudy(project, 0)}
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            }

            /* Project 02 — Asymmetric Split (SolarX) */
            if (project.layoutVariant === "asymmetric-pair") {
              return (
                <Reveal key={project.id} className="group">
                  <article className="surface-panel grid grid-cols-1 items-stretch border border-white/14 transition-colors duration-300 hover:border-aqua/35 lg:grid-cols-12">
                    <div className="order-2 flex flex-col justify-between gap-6 border-t border-white/12 p-6 lg:order-1 lg:col-span-5 lg:border-r lg:border-t-0 lg:p-9">
                      <div className="space-y-5">
                        <CaseStudyMeta project={project} />
                        <ProjectTitleBlock project={project} />
                        <p className="text-[14px] leading-[1.72] text-ivory/80 md:text-[15px]">
                          {project.summary}
                        </p>
                        <CaseStudySpecs project={project} />
                        <StackRow
                          stack={project.stack}
                          maxVisible={project.cardStackCount}
                        />
                      </div>

                      <div className="pt-2">
                        <CaseStudyButton
                          onClick={() => openCaseStudy(project, 0)}
                        />
                      </div>
                    </div>

                    <div className="order-1 flex flex-col justify-center gap-3 p-3 lg:order-2 lg:col-span-7 lg:p-4">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(project, 0)}
                        aria-label={`Open case study for ${project.title}`}
                        className="block w-full text-left"
                      >
                        <ArtworkFrame
                          variant={project.artworkVariant}
                          surface="ivory"
                          aspectClass="aspect-[16/10]"
                          label={project.aspectLabel}
                          imageSrc={project.imageSrc}
                          imageAlt={project.gallery?.[0]?.alt ?? project.title}
                          index={`CASE ${project.index}`}
                        />
                      </button>

                      <GalleryThumbStrip
                        project={project}
                        onOpen={openCaseStudy}
                      />
                    </div>
                  </article>
                </Reveal>
              );
            }

            /* Project 03 — Luminous Aqua-Tinted Frosted Band (AquaSecure) */
            if (project.layoutVariant === "aqua-band") {
              return (
                <Reveal key={project.id} className="group">
                  <article className="border border-aqua/38 bg-aqua/[0.11] p-6 backdrop-blur-md md:p-10">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-aqua/25 pb-6">
                      <div className="space-y-2.5">
                        <CaseStudyMeta project={project} />
                        <ProjectTitleBlock project={project} />
                      </div>
                      <CaseStudyButton
                        solid
                        onClick={() => setActiveProject(project)}
                      />
                    </div>

                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                      <div className="flex flex-col gap-3 lg:col-span-8">
                        <button
                          type="button"
                          onClick={() => openCaseStudy(project, 0)}
                          aria-label={`Open case study for ${project.title}`}
                          className="block w-full text-left"
                        >
                          <ArtworkFrame
                            variant={project.artworkVariant}
                            surface="white"
                            aspectClass={project.imageSrc ? "aspect-[2/1]" : "aspect-[16/9]"}
                            label={project.aspectLabel}
                            imageSrc={project.imageSrc}
                            imageAlt={project.gallery?.[0]?.alt ?? project.title}
                            index={`CASE ${project.index}`}
                          />
                        </button>

                        <GalleryThumbStrip
                          project={project}
                          onOpen={openCaseStudy}
                        />
                      </div>

                      <div className="surface-panel-strong space-y-5 border border-white/14 p-6 lg:col-span-4">
                        <p className="text-[14px] leading-[1.72] text-ivory/82 md:text-[15px]">
                          {project.summary}
                        </p>
                        <CaseStudySpecs project={project} />
                        <StackRow
                          stack={project.stack}
                          maxVisible={project.cardStackCount}
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            }

            /* Project 04 — Deep Raspberry-Accented Split (Skill Match) */
            return (
              <Reveal key={project.id} className="group">
                <article className="surface-panel grid grid-cols-1 items-stretch border border-raspberry/45 transition-colors duration-300 hover:border-raspberry/75 lg:grid-cols-12">
                  <div className="flex flex-col justify-center gap-3 p-3 lg:col-span-7 lg:p-4">
                    <button
                      type="button"
                      onClick={() => openCaseStudy(project, 0)}
                      aria-label={`Open case study for ${project.title}`}
                      className="block w-full text-left"
                    >
                      <ArtworkFrame
                        variant={project.artworkVariant}
                        surface="raspberry"
                        aspectClass={project.imageSrc ? "aspect-[5/2]" : "aspect-[16/10]"}
                        label={project.aspectLabel}
                        imageSrc={project.imageSrc}
                        imageAlt={project.gallery?.[0]?.alt ?? project.title}
                        index={`CASE ${project.index}`}
                      />
                    </button>

                    <GalleryThumbStrip
                      project={project}
                      onOpen={openCaseStudy}
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-6 border-t border-white/12 p-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-9">
                    <div className="space-y-5">
                      <CaseStudyMeta project={project} />
                      <ProjectTitleBlock project={project} />
                      <p className="text-[14px] leading-[1.72] text-ivory/80 md:text-[15px]">
                        {project.summary}
                      </p>
                      <CaseStudySpecs project={project} />
                      <StackRow
                        stack={project.stack}
                        maxVisible={project.cardStackCount}
                      />
                    </div>

                    <div className="pt-2">
                      <CaseStudyButton
                        onClick={() => openCaseStudy(project, 0)}
                      />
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
        slideIndex={slideIndex}
        onSlideChange={setSlideIndex}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
