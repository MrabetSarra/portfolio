"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, GitBranch, Info, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  slideIndex: number;
  onSlideChange: (index: number) => void;
  onClose: () => void;
}

export function ProjectDrawer({
  project,
  slideIndex,
  onSlideChange,
  onClose,
}: ProjectDrawerProps) {
  const gallery = project?.gallery ?? [];
  const hasGallery = gallery.length > 0;
  const activeSlide = hasGallery ? gallery[slideIndex] ?? gallery[0] : null;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (gallery.length > 1) {
        if (e.key === "ArrowRight") {
          onSlideChange((slideIndex + 1) % gallery.length);
        } else if (e.key === "ArrowLeft") {
          onSlideChange((slideIndex - 1 + gallery.length) % gallery.length);
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, gallery.length, slideIndex, onSlideChange, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${project.title}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-midnight/78 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/16 bg-[#071320]/96 text-ivory backdrop-blur-xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/14 bg-[#071320]/95 px-6 py-4 backdrop-blur-md md:px-10">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]">
                <span className="bg-raspberry px-2 py-0.5 font-display text-white tabular-nums">
                  {project.index}
                </span>
                <span className="text-aqua">Project Case Study</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/24 text-ivory transition-colors hover:border-aqua hover:bg-aqua hover:text-midnight"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 md:px-10 md:py-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-aqua">
                {project.category}
              </p>
              <div className="mt-2 flex items-center gap-4">
                {project.logoSrc && (project.imageSrc || hasGallery) && (
                  <div
                    className={
                      project.logoShape === "circle"
                        ? "relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20"
                        : "relative h-14 w-14 shrink-0 overflow-hidden border border-white/18 bg-white p-1.5"
                    }
                  >
                    <Image
                      src={project.logoSrc}
                      alt={project.logoAlt ?? `${project.title} logo`}
                      fill
                      sizes="56px"
                      className={
                        project.logoShape === "circle"
                          ? "object-cover scale-[1.03]"
                          : "object-contain"
                      }
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-white md:text-4xl">
                    {project.title}
                  </h3>
                  {project.taglineOrSubtitle && (
                    <p className="mt-1.5 text-sm font-medium tracking-[0.04em] text-ivory/75">
                      {project.taglineOrSubtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 border border-white/14 bg-white/[0.03] p-2">
                {activeSlide ? (
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden border border-white/12 bg-midnight">
                      <Image
                        key={activeSlide.src}
                        src={activeSlide.src}
                        alt={activeSlide.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="object-contain object-center"
                      />

                      {gallery.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              onSlideChange(
                                (slideIndex - 1 + gallery.length) % gallery.length
                              )
                            }
                            aria-label="Previous screenshot"
                            className="absolute left-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-white/25 bg-midnight/85 text-ivory transition-colors hover:border-aqua hover:bg-aqua hover:text-midnight"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onSlideChange((slideIndex + 1) % gallery.length)
                            }
                            aria-label="Next screenshot"
                            className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center border border-white/25 bg-midnight/85 text-ivory transition-colors hover:border-aqua hover:bg-aqua hover:text-midnight"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-3 px-1 text-[11px]">
                      <p className="text-ivory/82">{activeSlide.caption}</p>
                      <span className="shrink-0 font-display font-semibold tabular-nums text-aqua">
                        0{slideIndex + 1} / 0{gallery.length}
                      </span>
                    </div>

                    {gallery.length > 1 && (
                      <div
                        className={`mt-3 grid gap-2 ${
                          gallery.length >= 5
                            ? "grid-cols-2 sm:grid-cols-5"
                            : gallery.length === 4
                            ? "grid-cols-2 sm:grid-cols-4"
                            : "grid-cols-3"
                        }`}
                      >
                        {gallery.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => onSlideChange(idx)}
                            aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                            className={`relative aspect-[16/10] overflow-hidden border transition-colors ${
                              idx === slideIndex
                                ? "border-aqua ring-1 ring-aqua/60"
                                : "border-white/14 opacity-65 hover:border-white/40 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              fill
                              sizes="200px"
                              className="object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <ArtworkFrame
                    variant={project.artworkVariant}
                    surface={
                      project.layoutVariant === "raspberry-split"
                        ? "raspberry"
                        : "aqua"
                    }
                    aspectClass="aspect-[16/10]"
                    label={project.aspectLabel}
                    imageSrc={project.imageSrc ?? project.logoSrc}
                    imageAlt={
                      project.imageSrc
                        ? project.title
                        : project.logoAlt ?? `${project.title} logo`
                    }
                    imageFit={project.imageSrc ? "cover" : "contain"}
                    index={`CASE ${project.index}`}
                  />
                )}
              </div>

              {/* Spec bar */}
              <div className="mt-6 grid grid-cols-1 border border-white/14 bg-white/[0.03] text-[11px] sm:grid-cols-2">
                <div className="border-b border-white/12 p-4 sm:border-b-0 sm:border-r">
                  <span className="block font-semibold uppercase tracking-[0.18em] text-aqua">
                    Scope
                  </span>
                  <span className="mt-1 block font-display text-sm font-medium text-white">
                    {project.role}
                  </span>
                </div>
                <div className="p-4">
                  <span className="block font-semibold uppercase tracking-[0.18em] text-aqua">
                    Timeline / Status
                  </span>
                  <span className="mt-1 block font-display text-sm font-medium tabular-nums text-white">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Overview */}
              <div className="mt-8 border-l-2 border-aqua py-1 pl-5">
                <h4 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-aqua">
                  Overview
                </h4>
                <p className="mt-2 text-[14px] leading-[1.75] text-ivory/85 md:text-[15px]">
                  {project.caseStudy.overview}
                </p>
              </div>

              {/* Status Notice */}
              {project.caseStudy.status && (
                <div className="mt-6 flex items-start gap-3 border border-white/16 bg-white/[0.04] p-4">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
                      Project Status
                    </span>
                    <p className="mt-1 text-[13px] leading-[1.65] text-ivory/82">
                      {project.caseStudy.status}
                    </p>
                  </div>
                </div>
              )}

              {/* Highlighted Individual Contribution (HackFlow / Skill Match) */}
              {project.caseStudy.contributionHighlight && (
                <div className="mt-8 border border-raspberry/55 bg-raspberry/[0.14] p-5 md:p-6">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-aqua">
                    {project.id === "hackflow" && (
                      <GitBranch className="h-3.5 w-3.5 text-aqua" />
                    )}
                    <span>{project.caseStudy.contributionHighlight.label}</span>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.72] text-white/90">
                    {project.caseStudy.contributionHighlight.summary}
                  </p>

                  <div className="mt-5 space-y-5">
                    {project.caseStudy.contributionHighlight.groups.map((grp) => (
                      <div key={grp.heading}>
                        <h5 className="font-display text-sm font-semibold text-white">
                          {grp.heading}
                        </h5>
                        <ul className="mt-2.5 space-y-2">
                          {grp.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[13.5px] leading-[1.65] text-ivory/85"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 inline-block h-1 w-1 shrink-0 bg-aqua"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Team / Attribution Note */}
              {project.caseStudy.teamNote && (
                <div className="mt-6 border border-white/14 bg-white/[0.025] p-4">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/60">
                    Attribution Note
                  </span>
                  <p className="mt-1.5 text-[13px] leading-[1.68] text-ivory/78">
                    {project.caseStudy.teamNote}
                  </p>
                </div>
              )}

              {/* Key Features */}
              {project.caseStudy.featureGroups.length > 0 && (
                <div className="mt-8 space-y-6 border-t border-white/12 pt-7">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-aqua">
                    Key Features
                  </h4>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {project.caseStudy.featureGroups.map((group) => (
                      <div
                        key={group.heading ?? "features"}
                        className={`border border-white/12 bg-white/[0.03] p-4 ${
                          project.caseStudy.featureGroups.length === 1
                            ? "sm:col-span-2"
                            : ""
                        }`}
                      >
                        {group.heading && (
                          <h5 className="mb-2.5 font-display text-sm font-semibold text-white">
                            {group.heading}
                          </h5>
                        )}
                        <ul className="space-y-2">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-ivory/82"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 inline-block h-1 w-1 shrink-0 bg-aqua"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Complete Technical Stack */}
              <div className="mt-8 border-t border-white/12 pt-6">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/55">
                  Technical Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/18 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ivory"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Optional external links (only clickable when URLs are supplied) */}
              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/12 pt-6">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-raspberry px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-aqua hover:text-midnight"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex cursor-not-allowed items-center gap-2 bg-white/10 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/55">
                    <span>[Live Link Pending]</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-aqua hover:text-aqua"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex cursor-not-allowed items-center gap-2 border border-white/18 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/55">
                    <span>[Repository Link Pending]</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
