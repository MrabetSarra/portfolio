"use client";

import React, { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { CONTACT, SITE } from "@/data/portfolio";
import { LineReveal, Reveal, SectionLabel } from "./MotionPrimitives";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const hasEmail = CONTACT.email.trim().length > 0;

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/18 bg-raspberry/78 text-ivory backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1380px] px-6 pb-12 pt-20 md:px-10 md:pt-28 lg:px-14">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/22 pb-6">
          <SectionLabel
            index={CONTACT.sectionIndex}
            label={CONTACT.sectionLabel}
            tone="light"
          />
          <span className="inline-flex items-center gap-2 border border-aqua/50 bg-midnight/25 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-aqua">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-aqua"
              aria-hidden="true"
            />
            {CONTACT.availabilityNote}
          </span>
        </div>

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              <LineReveal>{CONTACT.headlineLead}</LineReveal>
              <LineReveal delay={0.1}>
                <span className="text-aqua">{CONTACT.headlineItalic}</span>
              </LineReveal>
            </h2>

            <Reveal delay={0.16} className="mt-6 max-w-xl">
              <p className="text-[15px] leading-[1.75] text-ivory/88 md:text-[16px]">
                {CONTACT.intro}
              </p>
            </Reveal>

            <Reveal delay={0.22} className="mt-9 flex flex-wrap items-center gap-3.5">
              {hasEmail ? (
                <>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-midnight transition-colors duration-200 hover:bg-aqua"
                  >
                    <span>{CONTACT.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2.5 border border-white/35 bg-midnight/20 px-5 py-3.5 text-[12px] font-medium tracking-[0.06em] text-white transition-colors duration-200 hover:border-aqua hover:text-aqua"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-aqua" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{CONTACT.email}</span>
                      </>
                    )}
                  </button>
                </>
              ) : (
                <div className="inline-flex items-center gap-2.5 border border-white/35 bg-midnight/25 px-5 py-3.5 text-[12px] font-medium tracking-[0.06em] text-ivory/90">
                  <Mail className="h-4 w-4 text-aqua" />
                  <span>{CONTACT.emailPlaceholder}</span>
                </div>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.24} className="lg:col-span-5">
            <div className="border border-white/22 bg-midnight/35 backdrop-blur-sm">
              <p className="border-b border-white/18 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-aqua">
                Connect
              </p>
              <ul className="divide-y divide-white/16">
                {CONTACT.socials.map((social) => {
                  const hasHref = social.href.trim().length > 0;
                  return (
                    <li key={social.label}>
                      {hasHref ? (
                        <a
                          href={social.href}
                          target={social.href.startsWith("http") ? "_blank" : undefined}
                          rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="group flex items-center justify-between gap-4 px-5 py-4 text-ivory transition-colors hover:bg-white/10 hover:text-aqua"
                        >
                          <span className="shrink-0 font-display text-base font-medium tracking-[0.01em]">
                            {social.label}
                          </span>
                          <span
                            className={`flex min-w-0 items-center gap-2 text-[11px] font-medium tracking-[0.06em] text-ivory/80 group-hover:text-aqua ${
                              social.label === "Email" ? "" : "uppercase tracking-[0.1em]"
                            }`}
                          >
                            <span className="truncate">{social.handle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        </a>
                      ) : (
                        <div className="flex items-center justify-between px-5 py-4 text-ivory/85">
                          <span className="font-display text-base font-medium tracking-[0.01em]">
                            {social.label}
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-aqua/85">
                            {social.handle}
                          </span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/22 pt-7 text-[11px] tracking-[0.12em] text-ivory/80 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 uppercase">
            <span className="font-display font-semibold tracking-[0.18em] text-white">
              {SITE.wordmark}
            </span>
            <span className="hidden h-1 w-1 bg-aqua md:inline-block" aria-hidden="true" />
            <span>{SITE.positioning}</span>
          </div>

          <p className="tracking-normal text-ivory/75">{CONTACT.footerNote}</p>

          <a
            href="#home"
            className="group inline-flex items-center gap-1.5 font-semibold uppercase text-aqua transition-colors hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
