"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { BackgroundMesh } from "./BackgroundMesh";
import { ScrollHairline } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { SelectedWork } from "./SelectedWork";
import { Expertise } from "./Expertise";
import { Experience } from "./Experience";
import { BeyondCode } from "./BeyondCode";
import { Contact } from "./Contact";

export function PortfolioShell() {
  return (
    <MotionConfig reducedMotion="user">
      <BackgroundMesh />
      <div className="relative z-10">
        <ScrollHairline />
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <SelectedWork />
          <Expertise />
          <Experience />
          <BeyondCode />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
