"use client";

import React from "react";
import Image from "next/image";

export type ArtworkVariant =
  | "portrait-hero"
  | "portrait-about"
  | "grid-orbit"
  | "stacked-planes"
  | "editorial-bars"
  | "radial-cut";

interface ArtworkFrameProps {
  variant: ArtworkVariant;
  label: string;
  index?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  priority?: boolean;
  aspectClass?: string;
  surface?: "ivory" | "aqua" | "raspberry" | "white";
  className?: string;
}

/**
 * Software-engineering placeholder plates harmonized with the deep midnight
 * network background, Aqua Splash (#9BCDC8), and Deep Raspberry (#910048).
 * Supply `imageSrc` in `src/data/portfolio.ts` to swap in real photography.
 */
export function ArtworkFrame({
  variant,
  label,
  index,
  imageSrc,
  imageAlt = "",
  imageFit = "cover",
  imagePosition = "object-center",
  priority = false,
  aspectClass = "aspect-[16/10]",
  surface = "aqua",
  className = "",
}: ArtworkFrameProps) {
  if (imageSrc) {
    const isContain = imageFit === "contain";
    return (
      <div
        className={`relative overflow-hidden border border-white/14 ${
          isContain ? "bg-white p-8 md:p-12" : "bg-midnight"
        } ${aspectClass} ${className}`}
      >
        <div className="relative h-full w-full">
          <Image
            src={imageSrc}
            alt={imageAlt || label}
            fill
            priority={priority}
            className={
              isContain
                ? `object-contain ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`
                : `object-cover ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.025]`
            }
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </div>
      </div>
    );
  }

  const surfaceCls = {
    aqua: "bg-[#091A2B]/80 border-aqua/28 text-ivory",
    ivory: "bg-[#0C1B2D]/82 border-white/18 text-ivory",
    raspberry: "bg-[#1A0C20]/82 border-raspberry/55 text-ivory",
    white: "bg-[#0A1A2B]/82 border-aqua/35 text-ivory",
  }[surface];

  const primaryGlow =
    surface === "raspberry" ? "#C22A72" : "#9BCDC8";
  const accent = "#910048";
  const lineMuted = "rgba(245, 241, 233, 0.14)";
  const panelFill = "rgba(6, 16, 27, 0.72)";

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative select-none overflow-hidden border ${surfaceCls} ${aspectClass} ${className}`}
    >
      <svg
        viewBox="0 0 640 440"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        aria-hidden="true"
      >
        {/* Subtle technical grid */}
        <g opacity="0.08" stroke="#9BCDC8" strokeWidth="1">
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="440" />
          ))}
          {[74, 148, 222, 296, 370].map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} />
          ))}
        </g>

        {/* Portrait plates */}
        {variant === "portrait-hero" && (
          <g>
            <rect
              x="44"
              y="36"
              width="552"
              height="368"
              fill="none"
              stroke="#9BCDC8"
              strokeWidth="1"
              opacity="0.22"
            />
            <circle
              cx="320"
              cy="176"
              r="52"
              fill={panelFill}
              stroke="#9BCDC8"
              strokeWidth="1.25"
              opacity="0.9"
            />
            <path
              d="M210 388 C210 296 258 258 320 258 C382 258 430 296 430 388 Z"
              fill={panelFill}
              stroke="#9BCDC8"
              strokeWidth="1.25"
              opacity="0.9"
            />
            <line x1="320" y1="68" x2="320" y2="96" stroke="#910048" strokeWidth="2" />
            <line x1="320" y1="316" x2="320" y2="344" stroke="#910048" strokeWidth="2" />
            <line x1="168" y1="220" x2="196" y2="220" stroke="#9BCDC8" strokeWidth="1.5" />
            <line x1="444" y1="220" x2="472" y2="220" stroke="#9BCDC8" strokeWidth="1.5" />
            <path d="M222 110 H246 M222 110 V134" stroke="#910048" strokeWidth="2" fill="none" />
            <path d="M418 110 H394 M418 110 V134" stroke="#9BCDC8" strokeWidth="1.5" fill="none" />
          </g>
        )}

        {variant === "portrait-about" && (
          <g>
            <rect x="64" y="42" width="512" height="356" fill={panelFill} stroke={lineMuted} />
            <line x1="64" y1="84" x2="576" y2="84" stroke={lineMuted} />
            <rect x="86" y="59" width="60" height="8" fill={accent} />
            <rect x="494" y="59" width="60" height="8" fill="#9BCDC8" opacity="0.8" />
            <circle cx="320" cy="186" r="46" fill="rgba(155,205,200,0.08)" stroke="#9BCDC8" strokeWidth="1.2" />
            <path
              d="M228 366 C228 292 268 256 320 256 C372 256 412 292 412 366 Z"
              fill="rgba(145,0,72,0.22)"
              stroke="#9BCDC8"
              strokeWidth="1.2"
            />
          </g>
        )}

        {/* Project 01: Full-stack dashboard wireframe */}
        {variant === "grid-orbit" && (
          <g>
            <rect x="52" y="44" width="536" height="332" fill={panelFill} stroke="#9BCDC8" strokeOpacity="0.28" strokeWidth="1.2" />
            <rect x="52" y="44" width="536" height="34" fill="rgba(155,205,200,0.08)" />
            <line x1="52" y1="78" x2="588" y2="78" stroke={lineMuted} />
            <circle cx="72" cy="61" r="4" fill="#910048" />
            <circle cx="88" cy="61" r="4" fill="#9BCDC8" />
            <circle cx="104" cy="61" r="4" fill="#F5F1E9" opacity="0.45" />
            <rect x="132" y="55" width="180" height="12" fill="#F5F1E9" opacity="0.1" />
            {/* Sidebar */}
            <rect x="52" y="78" width="128" height="298" fill="rgba(11,25,41,0.55)" />
            <line x1="180" y1="78" x2="180" y2="376" stroke={lineMuted} />
            <rect x="70" y="102" width="76" height="8" fill={accent} />
            <rect x="70" y="128" width="90" height="6" fill="#F5F1E9" opacity="0.26" />
            <rect x="70" y="148" width="68" height="6" fill="#F5F1E9" opacity="0.18" />
            <rect x="70" y="168" width="84" height="6" fill="#F5F1E9" opacity="0.18" />
            <rect x="70" y="188" width="62" height="6" fill="#F5F1E9" opacity="0.18" />
            <rect x="70" y="330" width="90" height="24" fill="rgba(155,205,200,0.18)" stroke="#9BCDC8" strokeOpacity="0.4" />
            {/* Content header */}
            <rect x="206" y="102" width="140" height="10" fill="#F5F1E9" opacity="0.88" />
            <rect x="206" y="120" width="210" height="6" fill="#9BCDC8" opacity="0.35" />
            {/* Metric panels */}
            <rect x="206" y="148" width="110" height="66" fill="rgba(155,205,200,0.06)" stroke={lineMuted} />
            <rect x="220" y="164" width="44" height="6" fill="#F5F1E9" opacity="0.35" />
            <rect x="220" y="182" width="68" height="16" fill={accent} />
            <rect x="330" y="148" width="110" height="66" fill="rgba(155,205,200,0.06)" stroke={lineMuted} />
            <rect x="344" y="164" width="44" height="6" fill="#F5F1E9" opacity="0.35" />
            <rect x="344" y="182" width="76" height="16" fill="#9BCDC8" opacity="0.85" />
            <rect x="454" y="148" width="108" height="66" fill="rgba(155,205,200,0.06)" stroke={lineMuted} />
            <rect x="468" y="164" width="44" height="6" fill="#F5F1E9" opacity="0.35" />
            <rect x="468" y="182" width="58" height="16" fill="#F5F1E9" opacity="0.65" />
            {/* Table */}
            <rect x="206" y="234" width="356" height="118" fill="rgba(6,16,27,0.6)" stroke={lineMuted} />
            <rect x="206" y="234" width="356" height="24" fill="rgba(155,205,200,0.08)" />
            {[282, 306, 330].map((y, i) => (
              <g key={y}>
                <line x1="206" y1={y - 12} x2="562" y2={y - 12} stroke={lineMuted} />
                <rect x="222" y={y} width={i === 0 ? 110 : 88} height="6" fill="#F5F1E9" opacity="0.55" />
                <rect x="366" y={y} width="96" height="6" fill="#9BCDC8" opacity="0.28" />
                <rect x="502" y={y - 2} width="42" height="10" fill={i === 1 ? "#9BCDC8" : accent} opacity="0.88" />
              </g>
            ))}
          </g>
        )}

        {/* Project 02: API / System Architecture node schematic */}
        {variant === "stacked-planes" && (
          <g>
            <rect x="64" y="52" width="512" height="318" fill={panelFill} stroke="#9BCDC8" strokeOpacity="0.25" strokeWidth="1.2" />
            <rect x="64" y="52" width="512" height="32" fill="rgba(155,205,200,0.08)" />
            <line x1="64" y1="84" x2="576" y2="84" stroke={lineMuted} />
            <rect x="84" y="64" width="96" height="8" fill="#F5F1E9" opacity="0.72" />
            <rect x="514" y="63" width="42" height="10" fill={accent} />

            {/* Connectors */}
            <path d="M214 166 H268 V210 H304" fill="none" stroke="#9BCDC8" strokeWidth="1.4" opacity="0.7" />
            <path d="M214 264 H268 V210" fill="none" stroke="#9BCDC8" strokeWidth="1.4" opacity="0.7" />
            <path d="M406 210 H448" fill="none" stroke="#910048" strokeWidth="1.8" />
            <path d="M448 210 V158 H468" fill="none" stroke="#910048" strokeWidth="1.5" />
            <path d="M448 210 V268 H468" fill="none" stroke="#9BCDC8" strokeWidth="1.4" opacity="0.7" />

            {/* Client nodes */}
            <rect x="96" y="136" width="118" height="60" fill="rgba(155,205,200,0.08)" stroke="#9BCDC8" strokeOpacity="0.35" />
            <rect x="110" y="152" width="56" height="6" fill="#F5F1E9" opacity="0.85" />
            <rect x="110" y="168" width="84" height="5" fill="#9BCDC8" opacity="0.45" />
            <rect x="96" y="234" width="118" height="60" fill="rgba(155,205,200,0.08)" stroke="#9BCDC8" strokeOpacity="0.35" />
            <rect x="110" y="250" width="66" height="6" fill="#F5F1E9" opacity="0.85" />
            <rect x="110" y="266" width="76" height="5" fill="#9BCDC8" opacity="0.45" />

            {/* Core API block */}
            <rect x="304" y="158" width="102" height="104" fill="rgba(145,0,72,0.28)" stroke="#910048" strokeWidth="1.4" />
            <rect x="318" y="176" width="32" height="6" fill="#9BCDC8" />
            <rect x="318" y="194" width="74" height="5" fill="#F5F1E9" opacity="0.75" />
            <rect x="318" y="208" width="60" height="5" fill="#F5F1E9" opacity="0.45" />
            <rect x="318" y="232" width="74" height="14" fill="#910048" />

            {/* Database & Cache nodes */}
            <rect x="468" y="128" width="82" height="60" fill="rgba(155,205,200,0.22)" stroke="#9BCDC8" strokeOpacity="0.55" />
            <rect x="480" y="144" width="44" height="6" fill="#F5F1E9" opacity="0.9" />
            <rect x="480" y="160" width="56" height="5" fill="#F5F1E9" opacity="0.45" />

            <rect x="468" y="238" width="82" height="60" fill="rgba(155,205,200,0.08)" stroke="#9BCDC8" strokeOpacity="0.35" />
            <rect x="480" y="254" width="50" height="6" fill={primaryGlow} />
            <rect x="480" y="270" width="56" height="5" fill="#F5F1E9" opacity="0.4" />

            {/* Status row */}
            <rect x="96" y="324" width="454" height="22" fill="rgba(155,205,200,0.07)" />
            <rect x="108" y="331" width="34" height="8" fill={accent} />
            <rect x="154" y="332" width="160" height="6" fill="#F5F1E9" opacity="0.32" />
            <rect x="488" y="331" width="48" height="8" fill="#9BCDC8" opacity="0.85" />
          </g>
        )}

        {/* Project 03: Modular UI Design System wireframe */}
        {variant === "editorial-bars" && (
          <g>
            <rect x="48" y="48" width="544" height="328" fill={panelFill} stroke="#9BCDC8" strokeOpacity="0.32" strokeWidth="1.2" />
            <rect x="48" y="48" width="544" height="36" fill="rgba(155,205,200,0.09)" />
            <line x1="48" y1="84" x2="592" y2="84" stroke={lineMuted} />
            <rect x="70" y="61" width="70" height="10" fill="#F5F1E9" opacity="0.85" />
            <rect x="448" y="61" width="46" height="10" fill="#9BCDC8" opacity="0.35" />
            <rect x="506" y="57" width="64" height="18" fill={accent} />

            <rect x="70" y="114" width="212" height="16" fill="#F5F1E9" opacity="0.88" />
            <rect x="70" y="138" width="160" height="16" fill="#9BCDC8" />
            <rect x="70" y="172" width="224" height="6" fill="#F5F1E9" opacity="0.28" />
            <rect x="70" y="186" width="196" height="6" fill="#F5F1E9" opacity="0.2" />
            <rect x="70" y="218" width="92" height="24" fill={accent} />
            <rect x="174" y="218" width="84" height="24" fill="none" stroke="#9BCDC8" strokeOpacity="0.55" />

            <rect x="336" y="110" width="234" height="114" fill="rgba(155,205,200,0.12)" stroke="#9BCDC8" strokeOpacity="0.3" />
            <rect x="356" y="132" width="96" height="8" fill="#F5F1E9" opacity="0.85" />
            <rect x="356" y="150" width="174" height="6" fill="#9BCDC8" opacity="0.4" />
            <rect x="356" y="186" width="60" height="20" fill="rgba(245,241,233,0.14)" />
            <rect x="428" y="186" width="60" height="20" fill={accent} />

            <rect x="70" y="274" width="156" height="78" fill="rgba(155,205,200,0.06)" stroke={lineMuted} />
            <rect x="86" y="294" width="24" height="24" fill="#F5F1E9" opacity="0.75" />
            <rect x="122" y="296" width="84" height="6" fill="#F5F1E9" opacity="0.75" />
            <rect x="122" y="310" width="64" height="5" fill="#9BCDC8" opacity="0.35" />

            <rect x="242" y="274" width="156" height="78" fill="rgba(155,205,200,0.06)" stroke={lineMuted} />
            <rect x="258" y="294" width="24" height="24" fill="#9BCDC8" />
            <rect x="294" y="296" width="84" height="6" fill="#F5F1E9" opacity="0.75" />
            <rect x="294" y="310" width="64" height="5" fill="#9BCDC8" opacity="0.35" />

            <rect x="414" y="274" width="156" height="78" fill="rgba(155,205,200,0.06)" stroke={lineMuted} />
            <rect x="430" y="294" width="24" height="24" fill={accent} />
            <rect x="466" y="296" width="84" height="6" fill="#F5F1E9" opacity="0.75" />
            <rect x="466" y="310" width="64" height="5" fill="#9BCDC8" opacity="0.35" />
          </g>
        )}

        {/* Project 04: Developer CLI / Terminal & Pipeline schematic */}
        {variant === "radial-cut" && (
          <g>
            <rect x="52" y="46" width="536" height="328" fill="rgba(6,16,27,0.84)" stroke={primaryGlow} strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="52" y1="80" x2="588" y2="80" stroke={lineMuted} />
            <circle cx="74" cy="63" r="4" fill="#910048" />
            <circle cx="90" cy="63" r="4" fill="#9BCDC8" />
            <circle cx="106" cy="63" r="4" fill="#F5F1E9" opacity="0.4" />
            <rect x="136" y="59" width="110" height="8" fill="#F5F1E9" opacity="0.2" />

            {[
              { y: 108, w1: 32, w2: 180, c1: "#9BCDC8", c2: "#F5F1E9" },
              { y: 132, w1: 58, w2: 240, c1: "#910048", c2: "#F5F1E9" },
              { y: 156, w1: 42, w2: 140, c1: "#9BCDC8", c2: "#F5F1E9" },
              { y: 192, w1: 72, w2: 210, c1: "#9BCDC8", c2: "#F5F1E9" },
              { y: 216, w1: 46, w2: 280, c1: "#F5F1E9", c2: "#9BCDC8" },
              { y: 240, w1: 62, w2: 164, c1: "#910048", c2: "#F5F1E9" },
            ].map((row) => (
              <g key={row.y}>
                <rect x="82" y={row.y} width={row.w1} height="8" fill={row.c1} opacity="0.92" />
                <rect x={82 + row.w1 + 12} y={row.y} width={row.w2} height="8" fill={row.c2} opacity="0.34" />
              </g>
            ))}

            <rect x="82" y="294" width="476" height="46" fill="rgba(145,0,72,0.14)" stroke="rgba(245,241,233,0.18)" />
            <rect x="102" y="311" width="12" height="12" fill="#9BCDC8" />
            <rect x="124" y="314" width="84" height="6" fill="#F5F1E9" opacity="0.72" />
            <rect x="242" y="311" width="12" height="12" fill="#9BCDC8" />
            <rect x="264" y="314" width="84" height="6" fill="#F5F1E9" opacity="0.72" />
            <rect x="382" y="311" width="12" height="12" fill="#910048" />
            <rect x="404" y="314" width="84" height="6" fill="#F5F1E9" opacity="0.72" />
          </g>
        )}
      </svg>

      {index && (
        <span className="pointer-events-none absolute left-4 top-3.5 font-display text-xs font-semibold tabular-nums tracking-[0.14em] text-aqua">
          {index}
        </span>
      )}

      <span className="pointer-events-none absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/65">
        {label}
      </span>
    </div>
  );
}
