/**
 * CENTRALIZED PORTFOLIO CONTENT (PLACEHOLDERS ONLY)
 * --------------------------------------------------------------------------
 * Replace each bracketed placeholder with finalized copy, links, and media.
 * Optional `imageSrc` fields let you drop real images into `/public` later
 * without changing layout components.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface MetadataItem {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  layoutVariant: "hero-wide" | "asymmetric-pair" | "aqua-band" | "raspberry-split";
  artworkVariant: "grid-orbit" | "stacked-planes" | "editorial-bars" | "radial-cut";
  aspectLabel: string;
  imageSrc?: string;
  liveUrl?: string;
  repoUrl?: string;
  placeholderDetails: {
    context: string;
    challenge: string;
    architecture: string;
    outcome: string;
  };
}

export interface ExpertiseCategory {
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  roleOrDegree: string;
  organization: string;
  location: string;
  description: string;
  tags: string[];
}

export interface BeyondCodeItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  tone: "ivory" | "aqua" | "raspberry";
  artworkVariant: "grid-orbit" | "stacked-planes" | "editorial-bars" | "radial-cut";
  aspectLabel: string;
  imageSrc?: string;
}

export const SITE = {
  wordmark: "SARRA MRABET",
  fullName: "Sarra Mrabet",
  positioning: "Software Engineer / Full-Stack Developer",
  editionLabel: "[Portfolio Foundation — Placeholder Edition]",
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
};

export const HERO = {
  eyebrowLeft: "SOFTWARE ENGINEER",
  eyebrowRight: "FULL-STACK DEVELOPER",
  displayLineOne: "Engineering",
  displayLineTwoPrefix: "with",
  displayLineTwoItalic: "editorial",
  displayLineThree: "precision.",
  introPlaceholder:
    "[Placeholder introduction — concise 2–3 line statement describing Sarra Mrabet's engineering mindset, full-stack craft, and creative curiosity.]",
  availability: "[Availability Status Placeholder]",
  location: "[City, Country]",
  focus: "[Primary Focus Placeholder]",
  primaryCta: "Explore Selected Work",
  secondaryCta: "Get in Touch",
  portraitLabel: "[Portrait Placeholder — 4:5]",
  portraitSrc: undefined as string | undefined,
};

export const ABOUT = {
  sectionIndex: "01",
  sectionLabel: "About",
  pullQuoteLead: "[Editorial opening statement placeholder balancing",
  pullQuoteItalic: "technical rigor",
  pullQuoteEnd: "and thoughtful design.]",
  paragraphs: [
    "[Placeholder biography paragraph one — outline background in software engineering, core architectural philosophy, and what drives the desire to build reliable, expressive digital products.]",
    "[Placeholder biography paragraph two — briefly note multidisciplinary curiosity, collaborative style, and the bridge between backend clarity and refined frontend execution.]",
  ],
  portraitLabel: "[Personal Photograph Placeholder — 3:4]",
  portraitSrc: undefined as string | undefined,
  captionLeft: "FIG. 01 — PORTRAIT",
  captionRight: "[YEAR PLACEHOLDER]",
  metadata: [
    { label: "Discipline", value: "Full-Stack Engineering" },
    { label: "Location", value: "[City, Country]" },
    { label: "Status", value: "[Open to / Available Placeholder]" },
    { label: "Languages", value: "[Language 01 / Language 02]" },
  ] satisfies MetadataItem[],
};

export const SELECTED_WORK = {
  sectionIndex: "02",
  sectionLabel: "Selected Work",
  headlineLead: "Selected",
  headlineItalic: "case studies",
  subtitle:
    "[Placeholder section note — replace with curated software engineering projects and real case study narratives.]",
  projects: [
    {
      id: "project-01",
      index: "01",
      title: "[Project Title One]",
      category: "[Category / Full-Stack Web App]",
      year: "[YYYY]",
      role: "[Role Placeholder]",
      summary:
        "[Short placeholder description outlining the product domain, engineering challenge, and visual craft behind this featured system.]",
      stack: ["[Stack 01]", "[Stack 02]", "[Stack 03]", "[Stack 04]"],
      layoutVariant: "hero-wide",
      artworkVariant: "grid-orbit",
      aspectLabel: "[Project Preview 01 — 16:10]",
      placeholderDetails: {
        context:
          "[Replace with brief background context explaining who the project served and why it was built.]",
        challenge:
          "[Replace with core technical or user-experience problem addressed by this project.]",
        architecture:
          "[Replace with key architectural decisions, frontend/backend stack, data flow, and system patterns.]",
        outcome:
          "[Replace with verified qualitative outcome or real shipped milestones — no placeholder metrics.]",
      },
    },
    {
      id: "project-02",
      index: "02",
      title: "[Project Title Two]",
      category: "[Category / Platform & API]",
      year: "[YYYY]",
      role: "[Role Placeholder]",
      summary:
        "[Short placeholder description reserved for a second asymmetric case study highlighting system architecture and clean interface execution.]",
      stack: ["[Stack 01]", "[Stack 02]", "[Stack 03]"],
      layoutVariant: "asymmetric-pair",
      artworkVariant: "stacked-planes",
      aspectLabel: "[Project Preview 02 — 4:5]",
      placeholderDetails: {
        context: "[Replace with project origin, scope, and collaborators.]",
        challenge: "[Replace with engineering constraints and technical goals.]",
        architecture: "[Replace with API design, state management, and infrastructure details.]",
        outcome: "[Replace with real deliverables or learnings.]",
      },
    },
    {
      id: "project-03",
      index: "03",
      title: "[Project Title Three]",
      category: "[Category / Interactive Experience]",
      year: "[YYYY]",
      role: "[Role Placeholder]",
      summary:
        "[Short placeholder description positioned on an Aqua Splash editorial band to demonstrate typographic rhythm and contrasting project framing.]",
      stack: ["[Stack 01]", "[Stack 02]", "[Stack 03]", "[Stack 04]"],
      layoutVariant: "aqua-band",
      artworkVariant: "editorial-bars",
      aspectLabel: "[Project Preview 03 — 16:9]",
      placeholderDetails: {
        context: "[Replace with project background and creative direction.]",
        challenge: "[Replace with interaction, performance, or accessibility challenge.]",
        architecture: "[Replace with UI engineering and component design approach.]",
        outcome: "[Replace with verified outcome or live link notes.]",
      },
    },
    {
      id: "project-04",
      index: "04",
      title: "[Project Title Four]",
      category: "[Category / Systems & Tooling]",
      year: "[YYYY]",
      role: "[Role Placeholder]",
      summary:
        "[Short placeholder description paired with a bold Deep Raspberry graphic stage to close the Selected Work sequence with visual tension.]",
      stack: ["[Stack 01]", "[Stack 02]", "[Stack 03]"],
      layoutVariant: "raspberry-split",
      artworkVariant: "radial-cut",
      aspectLabel: "[Project Preview 04 — 5:4]",
      placeholderDetails: {
        context: "[Replace with context for this developer tool, experiment, or engineering build.]",
        challenge: "[Replace with problem statement and design priorities.]",
        architecture: "[Replace with technical implementation summary.]",
        outcome: "[Replace with real shipped status or reflections.]",
      },
    },
  ] satisfies ProjectItem[],
};

export const EXPERTISE = {
  sectionIndex: "03",
  sectionLabel: "Expertise",
  headlineLead: "Technical",
  headlineItalic: "disciplines",
  intro:
    "[Placeholder note — organized typographic index of technical capabilities, intentionally free of arbitrary progress bars or icon clutter.]",
  categories: [
    {
      index: "I",
      title: "Frontend Engineering",
      subtitle: "[Interfaces, architecture & motion]",
      items: [
        "[Framework Placeholder 01]",
        "[Language Placeholder 02]",
        "[Styling System Placeholder]",
        "[Animation Library Placeholder]",
        "[Accessibility & Semantics]",
      ],
    },
    {
      index: "II",
      title: "Backend & Systems",
      subtitle: "[APIs, services & reliability]",
      items: [
        "[Runtime / Language 01]",
        "[API Paradigm Placeholder]",
        "[Database Placeholder 01]",
        "[Database Placeholder 02]",
        "[Authentication & Security]",
      ],
    },
    {
      index: "III",
      title: "Architecture & Delivery",
      subtitle: "[Tooling, testing & deployment]",
      items: [
        "[Version Control Placeholder]",
        "[CI/CD Pipeline Placeholder]",
        "[Cloud / Hosting Placeholder]",
        "[Testing Strategy Placeholder]",
        "[Performance Optimization]",
      ],
    },
    {
      index: "IV",
      title: "Design & Craft",
      subtitle: "[Creative direction & collaboration]",
      items: [
        "[Design Tool Placeholder]",
        "[Design Systems & Tokens]",
        "[Editorial Typography]",
        "[Prototyping & UX Flow]",
        "[Cross-Functional Collaboration]",
      ],
    },
  ] satisfies ExpertiseCategory[],
};

export const EXPERIENCE = {
  sectionIndex: "04",
  sectionLabel: "Experience & Education",
  headlineLead: "Journey &",
  headlineItalic: "foundations",
  subtitle:
    "[Placeholder timeline — replace with verified roles, organizations, academic programs, and dates.]",
  experienceList: [
    {
      id: "exp-01",
      period: "[YYYY — PRESENT]",
      roleOrDegree: "[Role Title Placeholder 01]",
      organization: "[Company / Organization Name]",
      location: "[City, Country]",
      description:
        "[Placeholder summary of responsibilities, technical ownership, and engineering scope. Keep to 2 concise sentences when finalized.]",
      tags: ["[Focus Tag 01]", "[Focus Tag 02]"],
    },
    {
      id: "exp-02",
      period: "[YYYY — YYYY]",
      roleOrDegree: "[Role Title Placeholder 02]",
      organization: "[Company / Organization Name]",
      location: "[City, Country]",
      description:
        "[Placeholder summary reserved for prior full-stack, internship, or freelance engineering experience.]",
      tags: ["[Focus Tag 01]", "[Focus Tag 02]"],
    },
    {
      id: "exp-03",
      period: "[YYYY — YYYY]",
      roleOrDegree: "[Role Title Placeholder 03]",
      organization: "[Company / Organization Name]",
      location: "[City, Country]",
      description:
        "[Placeholder summary reserved for an earlier technical role, project leadership, or collaborative engagement.]",
      tags: ["[Focus Tag 01]"],
    },
  ] satisfies TimelineEntry[],
  educationList: [
    {
      id: "edu-01",
      period: "[YYYY — YYYY]",
      roleOrDegree: "[Degree / Program Title Placeholder]",
      organization: "[University / Institution Name]",
      location: "[City, Country]",
      description:
        "[Placeholder note for academic specialization, coursework focus, or thesis topic.]",
      tags: ["[Specialization Placeholder]"],
    },
    {
      id: "edu-02",
      period: "[YYYY — YYYY]",
      roleOrDegree: "[Previous Degree / Certification Placeholder]",
      organization: "[Institution Name]",
      location: "[City, Country]",
      description:
        "[Placeholder note for foundational studies or relevant technical certification.]",
      tags: ["[Track Placeholder]"],
    },
  ] satisfies TimelineEntry[],
};

export const BEYOND_CODE = {
  sectionIndex: "05",
  sectionLabel: "Beyond Code",
  headlineLead: "Curiosity",
  headlineItalic: "outside the editor",
  intro:
    "[Placeholder note — a complementary editorial glimpse into personal interests, creative practices, and extracurricular activities that inform perspective without diluting the engineering focus.]",
  items: [
    {
      id: "beyond-01",
      index: "01",
      title: "[Interest / Discipline 01]",
      category: "[Creative Practice]",
      description:
        "[Short placeholder note describing a personal creative hobby, visual study, or side pursuit.]",
      tone: "aqua",
      artworkVariant: "radial-cut",
      aspectLabel: "[Photo Placeholder 01 — 4:3]",
    },
    {
      id: "beyond-02",
      index: "02",
      title: "[Interest / Activity 02]",
      category: "[Community / Extracurricular]",
      description:
        "[Short placeholder note reserved for mentoring, volunteering, clubs, or speaking.]",
      tone: "ivory",
      artworkVariant: "grid-orbit",
      aspectLabel: "[Photo Placeholder 02 — 4:5]",
    },
    {
      id: "beyond-03",
      index: "03",
      title: "[Interest / Pursuit 03]",
      category: "[Culture / Exploration]",
      description:
        "[Short placeholder note for reading, photography, travel, design, or another personal dimension.]",
      tone: "raspberry",
      artworkVariant: "editorial-bars",
      aspectLabel: "[Photo Placeholder 03 — 4:3]",
    },
  ] satisfies BeyondCodeItem[],
};

export const CONTACT = {
  sectionIndex: "06",
  sectionLabel: "Contact",
  headlineLead: "Let’s build something",
  headlineItalic: "thoughtful.",
  intro:
    "[Placeholder invitation — open for full-stack roles, selected collaborations, or a conversation about engineering and digital craft.]",
  email: "hello@placeholder-domain.com",
  ctaLabel: "Start a Conversation",
  availabilityNote: "[Availability Window Placeholder]",
  socials: [
    { label: "GitHub", href: "#contact", handle: "[@username]" },
    { label: "LinkedIn", href: "#contact", handle: "[/in/username]" },
    { label: "Resume / CV", href: "#contact", handle: "[PDF Placeholder]" },
  ],
  footerNote: "Visual foundation prototype — placeholder content ready for replacement.",
};
