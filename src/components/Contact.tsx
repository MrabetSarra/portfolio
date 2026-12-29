"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { CONTACT, SITE } from "@/data/portfolio";
import {
  HairlineRule,
  LineReveal,
  Reveal,
  SectionLabel,
} from "./MotionPrimitives";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: leave mailto link functional without breaking UI
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-raspberry text-ivory swiss-grid-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-24 md:px-10 md:pt-32 lg:px-14 lg:pt-36">
        <HairlineRule light className="mb-10" />

        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <SectionLabel
            index={CONTACT.sectionIndex}
            label={CONTACT.sectionLabel}
            tone="light"
          />
          <span className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-aqua">
            <span
              className="inline-block h-2 w-2 rounded-full bg-aqua"
              aria-hidden="true"
            />
            {CONTACT.availabilityNote}
          </span>
        </div>

        {/* Monumental Closing Headline */}
        <h2 className="max-w-5xl font-display text-[clamp(3.2rem,8.4vw,7.8rem)] font-normal leading-[0.9] tracking-[-0.025em] text-ivory">
          <LineReveal>{CONTACT.headlineLead}</LineReveal>
          <LineReveal delay={0.12}>
            <em className="italic text-aqua">{CONTACT.headlineItalic}</em>
          </LineReveal>
        </h2>

        <Reveal
          delay={0.2}
          className="mt-12 grid grid-cols-1 items-end gap-12 border-t border-ivory/22 pt-12 lg:grid-cols-12"
        >
          {/* Left: Intro & Direct Email Controls */}
          <div className="space-y-8 lg:col-span-7">
            <p className="max-w-xl text-[15px] leading-[1.8] text-ivory/85 md:text-[16px]">
              {CONTACT.intro}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${CONTACT.email}`}
                className="group inline-flex items-center gap-3 bg-ivory px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-charcoal transition-colors duration-300 hover:bg-aqua"
              >
                <span>{CONTACT.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 border border-ivory/35 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-aqua hover:text-aqua"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-aqua" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{CONTACT.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Social Link Placeholders */}
          <div className="lg:col-span-5">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-aqua">
              Elsewhere (Placeholders)
            </p>
            <ul className="divide-y divide-ivory/18 border-y border-ivory/18">
              {CONTACT.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="group flex items-center justify-between py-4 text-ivory transition-colors hover:text-aqua"
                  >
                    <span className="font-display text-2xl tracking-[-0.01em] transition-transform duration-300 group-hover:translate-x-1">
                      {social.label}
                    </span>
                    <span className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/75 group-hover:text-aqua">
                      <span>{social.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Minimal Editorial Footer */}
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-ivory/22 pt-8 text-[11px] uppercase tracking-[0.2em] text-ivory/75 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-bold tracking-[0.24em] text-ivory">
              {SITE.wordmark}
            </span>
            <span className="hidden h-1 w-1 bg-aqua md:inline-block" aria-hidden="true" />
            <span>{SITE.positioning}</span>
          </div>

          <p className="normal-case tracking-normal text-ivory/70">
            {CONTACT.footerNote}
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-semibold text-aqua transition-colors hover:text-ivory"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
