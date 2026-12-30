"use client";

import React from "react";
import Image from "next/image";

/**
 * Fixed full-viewport geometric constellation backdrop using the user-supplied
 * portrait image (`682x1024`).
 * - Mobile / Portrait: renders natively upright to cover the viewport.
 * - Desktop / Landscape: rotates `-90deg` in a swapped `100vh x 100vw` box so
 *   both the cool cyan-blue and magenta-raspberry corners frame the screen
 *   cleanly with zero stretching and minimal crop.
 */
export function BackgroundMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-midnight"
    >
      {/* Mobile / portrait native orientation */}
      <div className="relative h-full w-full lg:hidden">
        <Image
          src="/images/bg-network.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
      </div>

      {/* Desktop / landscape aspect-preserving rotated frame */}
      <div className="hidden lg:block">
        <div
          className="fixed left-1/2 top-1/2 h-[100vw] w-[100vh] -translate-x-1/2 -translate-y-1/2 -rotate-90"
        >
          <Image
            src="/images/bg-network.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-95"
          />
        </div>
      </div>

      {/* Calibrated readability vignette keeping luminous corners vivid */}
      <div className="absolute inset-0 bg-mesh-scrim" />
    </div>
  );
}
