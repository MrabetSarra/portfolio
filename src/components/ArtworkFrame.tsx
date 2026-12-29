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
  aspectClass?: string;
  surface?: "ivory" | "aqua" | "raspberry" | "white";
  className?: string;
}

/**
 * Art-directed Swiss geometric placeholder composition strictly limited to:
 * Aqua Splash (#9BCDC8), Deep Raspberry (#910048), Warm Ivory (#F5F1E9),
 * Charcoal (#252525), and White (#FFFFFF).
 *
 * Supply `imageSrc` in `src/data/portfolio.ts` to replace any plate with real media.
 */
export function ArtworkFrame({
  variant,
  label,
  index,
  imageSrc,
  imageAlt = "",
  aspectClass = "aspect-[16/10]",
  surface = "aqua",
  className = "",
}: ArtworkFrameProps) {
  if (imageSrc) {
    return (
      <div
        className={`relative overflow-hidden bg-ivory ${aspectClass} ${className}`}
      >
        <Image
          src={imageSrc}
          alt={imageAlt || label}
          fill
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </div>
    );
  }

  const surfaceBg = {
    ivory: "bg-ivory text-charcoal",
    aqua: "bg-aqua text-charcoal",
    raspberry: "bg-raspberry text-ivory",
    white: "bg-white text-charcoal",
  }[surface];

  const inkStroke = surface === "raspberry" ? "#F5F1E9" : "#252525";
  const accentFill =
    surface === "raspberry"
      ? "#9BCDC8"
      : surface === "aqua"
      ? "#910048"
      : "#910048";
  const secondaryFill =
    surface === "raspberry"
      ? "#F5F1E9"
      : surface === "aqua"
      ? "#F5F1E9"
      : "#9BCDC8";

  const labelTone =
    surface === "raspberry" ? "text-ivory/80" : "text-charcoal/70";
  const cornerTone =
    surface === "raspberry" ? "border-ivory/45" : "border-charcoal/35";

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative select-none overflow-hidden ${surfaceBg} ${aspectClass} ${className}`}
    >
      {/* Crisp architectural corner registration marks */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t ${cornerTone}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t ${cornerTone}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l ${cornerTone}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r ${cornerTone}`}
      />

      {/* Bespoke geometric Swiss SVG artwork */}
      <svg
        viewBox="0 0 600 480"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        {variant === "portrait-hero" && (
          <>
            {/* Fine architectural grid */}
            <g opacity="0.14" stroke={inkStroke} strokeWidth="1">
              <line x1="150" y1="0" x2="150" y2="480" />
              <line x1="300" y1="0" x2="300" y2="480" />
              <line x1="450" y1="0" x2="450" y2="480" />
              <line x1="0" y1="120" x2="600" y2="120" />
              <line x1="0" y1="240" x2="600" y2="240" />
              <line x1="0" y1="360" x2="600" y2="360" />
            </g>
            {/* Large arched silhouette frame evoking an editorial portrait aperture */}
            <path
              d="M165 480 V220 C165 134 225 78 300 78 C375 78 435 134 435 220 V480 Z"
              fill="#F5F1E9"
              opacity="0.92"
            />
            <circle cx="300" cy="196" r="56" fill="#252525" opacity="0.09" />
            <circle cx="300" cy="196" r="56" fill="none" stroke="#252525" strokeWidth="1" opacity="0.35" />
            <path
              d="M210 420 C215 330 255 292 300 292 C345 292 385 330 390 420"
              fill="none"
              stroke="#252525"
              strokeWidth="1"
              opacity="0.35"
            />
            {/* Signature Deep Raspberry geometric stamp */}
            <rect x="382" y="96" width="54" height="54" fill="#910048" />
            <line x1="165" y1="240" x2="435" y2="240" stroke="#910048" strokeWidth="1.25" strokeDasharray="4 6" />
          </>
        )}

        {variant === "portrait-about" && (
          <>
            <g opacity="0.16" stroke={inkStroke} strokeWidth="1">
              <line x1="200" y1="0" x2="200" y2="480" />
              <line x1="400" y1="0" x2="400" y2="480" />
              <line x1="0" y1="160" x2="600" y2="160" />
              <line x1="0" y1="320" x2="600" y2="320" />
            </g>
            {/* Minimalist Bauhaus portrait geometry */}
            <rect x="96" y="72" width="408" height="336" fill={secondaryFill} />
            <circle cx="300" cy="240" r="112" fill={inkStroke} opacity="0.08" />
            <path d="M188 408 A112 112 0 0 1 412 408" fill="#910048" opacity="0.9" />
            <circle cx="300" cy="184" r="46" fill="#252525" />
            <line x1="96" y1="240" x2="504" y2="240" stroke="#F5F1E9" strokeWidth="1.25" />
            <rect x="444" y="72" width="60" height="60" fill="#9BCDC8" />
          </>
        )}

        {variant === "grid-orbit" && (
          <>
            <g opacity="0.15" stroke={inkStroke} strokeWidth="1">
              {[100, 200, 300, 400, 500].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="480" />
              ))}
              {[96, 192, 288, 384].map((y) => (
                <line key={y} x1="0" y1={y} x2="600" y2={y} />
              ))}
            </g>
            <rect x="76" y="68" width="290" height="220" fill={secondaryFill} />
            <rect x="240" y="176" width="284" height="236" fill="#252525" opacity="0.92" />
            <circle cx="240" cy="176" r="68" fill={accentFill} />
            <circle
              cx="382"
              cy="294"
              r="92"
              fill="none"
              stroke="#F5F1E9"
              strokeWidth="1.5"
              opacity="0.7"
            />
            <line x1="76" y1="356" x2="524" y2="92" stroke={accentFill} strokeWidth="1.5" />
          </>
        )}

        {variant === "stacked-planes" && (
          <>
            <g opacity="0.14" stroke={inkStroke} strokeWidth="1">
              <line x1="120" y1="0" x2="120" y2="480" />
              <line x1="300" y1="0" x2="300" y2="480" />
              <line x1="480" y1="0" x2="480" y2="480" />
            </g>
            <rect x="86" y="64" width="320" height="352" fill={secondaryFill} />
            <rect x="148" y="114" width="320" height="252" fill="#252525" />
            <rect x="210" y="164" width="304" height="196" fill={accentFill} />
            <line x1="86" y1="240" x2="514" y2="240" stroke="#F5F1E9" strokeWidth="1" opacity="0.8" />
            <circle cx="430" cy="126" r="32" fill="none" stroke="#910048" strokeWidth="2" />
          </>
        )}

        {variant === "editorial-bars" && (
          <>
            <rect x="64" y="88" width="96" height="304" fill="#252525" />
            <rect x="184" y="152" width="112" height="240" fill={secondaryFill} />
            <rect x="320" y="64" width="84" height="328" fill={accentFill} />
            <rect x="428" y="216" width="108" height="176" fill="#FFFFFF" opacity="0.9" />
            <line x1="40" y1="240" x2="560" y2="240" stroke={inkStroke} strokeWidth="1" strokeDasharray="5 5" opacity="0.5" />
            <circle cx="482" cy="130" r="46" fill="none" stroke={inkStroke} strokeWidth="1.5" />
            <circle cx="482" cy="130" r="10" fill={accentFill} />
          </>
        )}

        {variant === "radial-cut" && (
          <>
            <g opacity="0.18" stroke={inkStroke} strokeWidth="1">
              <circle cx="300" cy="240" r="185" fill="none" />
              <circle cx="300" cy="240" r="130" fill="none" />
              <line x1="0" y1="240" x2="600" y2="240" />
              <line x1="300" y1="0" x2="300" y2="480" />
            </g>
            <path
              d="M300 72 A168 168 0 0 1 468 240 L300 240 Z"
              fill={secondaryFill}
            />
            <path
              d="M300 408 A168 168 0 0 1 132 240 L300 240 Z"
              fill={accentFill}
            />
            <circle cx="300" cy="240" r="54" fill={surface === "raspberry" ? "#F5F1E9" : "#252525"} />
            <circle cx="300" cy="240" r="18" fill={surface === "raspberry" ? "#910048" : "#9BCDC8"} />
          </>
        )}
      </svg>

      {/* Top index stamp */}
      {index && (
        <span
          className={`pointer-events-none absolute left-7 top-6 font-display text-xl italic leading-none ${
            surface === "raspberry" ? "text-aqua" : "text-raspberry"
          }`}
        >
          {index}
        </span>
      )}

      {/* Subtle architectural metadata label */}
      <span
        className={`pointer-events-none absolute bottom-6 left-7 text-[10px] font-semibold uppercase tracking-[0.2em] ${labelTone}`}
      >
        {label}
      </span>
    </div>
  );
}
