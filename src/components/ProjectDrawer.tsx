"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ArtworkFrame } from "./ArtworkFrame";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Minimal slide-over editorial case study placeholder sheet.
 * Demonstrates where deep-dive engineering narratives will live later.
 */
export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Case study preview: ${project.title}`}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/55 backdrop-blur-[2px]"
          />

          {/* Sheet */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-ivory text-charcoal"
          >
            {/* Sticky Sheet Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-charcoal/18 bg-ivory/95 px-6 py-5 backdrop-blur-sm md:px-10">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em]">
                <span className="tabular-nums text-raspberry">
                  CASE {project.index}
                </span>
                <span className="h-px w-6 bg-charcoal/30" aria-hidden="true" />
                <span className="text-charcoal/70">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study preview"
                className="inline-flex h-10 w-10 items-center justify-center border border-charcoal/25 text-charcoal transition-colors hover:border-raspberry hover:bg-raspberry hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8 md:px-10 md:py-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-raspberry">
                {project.category}
              </p>
              <h3 className="mt-3 font-display text-4xl leading-[1.02] tracking-[-0.02em] text-charcoal md:text-5xl">
                {project.title}
              </h3>

              <div className="mt-7">
                <ArtworkFrame
                  variant={project.artworkVariant}
                  surface={
                    project.layoutVariant === "raspberry-split"
                      ? "raspberry"
                      : "aqua"
                  }
                  aspectClass="aspect-[16/10]"
                  label={project.aspectLabel}
                  imageSrc={project.imageSrc}
                  index={project.index}
                />
              </div>

              {/* Metadata strip */}
              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-charcoal/18 py-5 text-[11px] uppercase tracking-[0.2em]">
                <div>
                  <span className="block text-charcoal/55">Role</span>
                  <span className="mt-1.5 block font-semibold text-charcoal">
                    {project.role}
                  </span>
                </div>
                <div>
                  <span className="block text-charcoal/55">Year</span>
                  <span className="mt-1.5 block font-semibold tabular-nums text-charcoal">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Case Study Narrative Placeholders */}
              <div className="mt-8 space-y-7">
                {[
                  { label: "01 — Context", text: project.placeholderDetails.context },
                  { label: "02 — Challenge", text: project.placeholderDetails.challenge },
                  {
                    label: "03 — Architecture",
                    text: project.placeholderDetails.architecture,
                  },
                  { label: "04 — Outcome", text: project.placeholderDetails.outcome },
                ].map((block) => (
                  <div key={block.label} className="border-b border-charcoal/12 pb-6">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.24em] text-raspberry">
                      {block.label}
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-[1.75] text-charcoal/82">
                      {block.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technology placeholders */}
              <div className="mt-8">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.24em] text-charcoal/55">
                  Technologies (Placeholder)
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-charcoal/20 bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Placeholder external action links */}
              <div className="mt-10 flex flex-wrap gap-4 border-t border-charcoal/18 pt-6">
                <span className="inline-flex cursor-not-allowed items-center gap-2 bg-charcoal/10 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                  <span>[Live Demo Link]</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <span className="inline-flex cursor-not-allowed items-center gap-2 border border-charcoal/20 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
                  <span>[Repository Link]</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
