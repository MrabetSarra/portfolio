/**
 * CENTRALIZED PORTFOLIO CONTENT
 * --------------------------------------------------------------------------
 * Real professional content integrated for Sarra Mrabet.
 * Items marked with bracketed placeholders (contact URLs, email, personal
 * photos, project screenshots, and unconfirmed project details) still need
 * your final input before publishing.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface MetadataItem {
  label: string;
  value: string;
}

export interface FeatureGroup {
  heading?: string;
  items: string[];
}

export interface ContributionGroup {
  heading: string;
  intro?: string;
  items: string[];
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  taglineOrSubtitle?: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  cardStackCount?: number;
  layoutVariant: "hero-wide" | "asymmetric-pair" | "aqua-band" | "raspberry-split";
  artworkVariant: "grid-orbit" | "stacked-planes" | "editorial-bars" | "radial-cut";
  aspectLabel: string;
  imageSrc?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoShape?: "square" | "circle";
  gallery?: ProjectGalleryItem[];
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: {
    overview: string;
    status?: string;
    teamNote?: string;
    contributionHighlight?: {
      label: string;
      summary: string;
      groups: ContributionGroup[];
    };
    featureGroups: FeatureGroup[];
  };
}

export interface ExpertiseCategory {
  index: string;
  title: string;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  roleOrDegree: string;
  organization: string;
  location: string;
  description: string;
  responsibilities?: string[];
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
  imagePosition?: string;
}

export const SITE = {
  wordmark: "SARRA MRABET",
  fullName: "Sarra Mrabet",
  positioning: "Software Engineer · Full-Stack Developer",
  editionLabel: "ESPRIT · Software Engineering",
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
  displayLineOne: "Beyond code.",
  displayLineTwoPrefix: "Into",
  displayLineTwoItalic: "possibilities.",
  intro:
    "I'm a software engineering student and full-stack developer who likes turning complex ideas into applications people can actually use. I work across the whole stack, from designing clean interfaces to building the logic and data behind them. I'm always exploring new technologies, and I care about writing solutions that are thoughtful, reliable and easy to use.",
  availability: "Open to opportunities",
  location: "Tunisia",
  focus: "Full-Stack Web Development",
  primaryCta: "Explore My Work",
  secondaryCta: "Get in Touch",
  portraitLabel: "Portrait of Sarra Mrabet",
  portraitSrc: "/images/sarra-portrait.jpg" as string | undefined,
};

export const ABOUT = {
  sectionIndex: "01",
  sectionLabel: "About",
  headingLead: "A little",
  headingAccent: "about me",
  paragraphs: [
    "I'm a Software Engineering student at ESPRIT, specializing in software engineering and full-stack web development.",
    "I enjoy understanding how things work, solving problems, and transforming ideas into digital solutions. Through academic and internship projects, I've gained experience across different stages of development — from building user interfaces and backend services to designing databases and integrating APIs.",
    "I'm naturally curious and always eager to learn, experiment with new technologies, and improve the way I build software. I value clean code, thoughtful design, teamwork, and solutions that serve a real purpose.",
    "For me, software engineering is about more than making things work. It's about creating solutions that are useful, reliable, and meaningful.",
  ],
  portraitLabel: "Sarra Mrabet at ESPRIT",
  portraitSrc: "/images/portrait-about.jpg" as string | undefined,
  captionLeft: "SARRA MRABET — ESPRIT",
  captionRight: "TUNISIA",
  metadata: [
    { label: "Education", value: "ESPRIT — Software Engineering" },
    { label: "Specialization", value: "Full-Stack Web Development" },
    { label: "Location", value: "Tunisia" },
    { label: "Availability", value: "Open to opportunities" },
  ] satisfies MetadataItem[],
};

export const SELECTED_WORK = {
  sectionIndex: "02",
  sectionLabel: "Selected Projects",
  headlineLead: "Selected",
  headlineItalic: "Projects",
  subtitle:
    "Academic and team engineering projects spanning full-stack web platforms, integrated Git workflows, semantic web modeling, and AI-enabled systems.",
  projects: [
    {
      id: "hackflow",
      index: "01",
      title: "HackFlow",
      taglineOrSubtitle: "Build. Collaborate. Create.",
      category: "Team Academic Project · ESPRIT",
      year: "Prototype",
      role: "Student Role & Git Collaboration System",
      summary:
        "A student hackathon management platform uniting participants, mentors, and organizers — featuring my Student Role work and an integrated Git-based collaboration system inside the platform.",
      stack: [
        "Python",
        "Django",
        "SQLite",
        "JavaScript",
        "Bootstrap",
        "Git",
        "Ollama",
        "scikit-learn",
        "Celery",
        "Redis",
        "Docker",
        "Jenkins",
        "SonarQube",
        "GitHub Actions",
        "Render",
      ],
      cardStackCount: 6,
      layoutVariant: "hero-wide",
      artworkVariant: "grid-orbit",
      aspectLabel: "HackFlow — Build · Collaborate · Create",
      imageSrc: "/images/projects/hackflow-landing.jpg",
      logoSrc: "/images/projects/hackflow-logo.png",
      logoAlt: "HackFlow logo — Build, Collaborate, Create",
      gallery: [
        {
          src: "/images/projects/hackflow-landing.jpg",
          caption: "Landing Page — Hackathon portal, event dates & team discovery",
          alt: "HackFlow landing page showing the hackathon overview, team card, and event dates",
        },
        {
          src: "/images/projects/hackflow-dashboard.jpg",
          caption: "Student Dashboard — Workspace progress, milestones & deadlines",
          alt: "HackFlow student dashboard displaying project progress, resolved mentor requests, and milestones",
        },
        {
          src: "/images/projects/hackflow-kanban.jpg",
          caption: "Sprint Kanban — Task management with direct Create Branch actions",
          alt: "HackFlow Sprint Kanban board with task columns and integrated Git branch creation buttons",
        },
        {
          src: "/images/projects/hackflow-repositories.png",
          caption: "Integrated Git — Repositories, branches, compare & merge requests",
          alt: "HackFlow integrated Git repository interface showing branch list, code preview, and merge request tabs",
        },
      ],
      caseStudy: {
        overview:
          "A student hackathon management platform designed to bring participants, mentors, and organizers together in one collaborative environment.",
        status:
          "Prototype in progress. Some workflows are database-backed, while others remain demonstrative.",
        teamNote:
          "This is a team project. My individual work focused specifically on the Student Role and the integrated Git collaboration system; other platform modules were developed by teammates.",
        contributionHighlight: {
          label: "My Contribution — Student Role",
          summary:
            "Developed the student-facing part of the platform, including a collaborative project development environment with integrated Git version control.",
          groups: [
            {
              heading: "Integrated Git Collaboration System",
              items: [
                "Built a Git-based collaboration system directly into HackFlow.",
                "Enabled students to create repositories and manage branches from within the platform.",
                "Implemented push, pull, and merge operations.",
                "Enabled team members to synchronize their project work through the HackFlow interface.",
                "Connected platform interactions to actual Git version-control operations, allowing students to collaborate without directly accessing Git or using an external Git interface.",
              ],
            },
            {
              heading: "Student Experience",
              items: [
                "Developed student-facing interfaces and workflows.",
                "Worked on student profiles, skills, and personal information.",
                "Contributed to team discovery and skill-based matching.",
                "Integrated student-side interactions with backend services and application data.",
              ],
            },
          ],
        },
        featureGroups: [
          {
            heading: "Platform Overview (Team Scope)",
            items: [
              "Team formation and skill-based matching.",
              "Collaborative project and task management.",
              "Integrated Git-based project collaboration.",
              "AI-powered organizer assistance.",
              "Workshop management and career opportunities.",
              "Dedicated dashboards for different user roles.",
            ],
          },
        ],
      },
    },
    {
      id: "solarx",
      index: "02",
      title: "SolarX",
      category: "Academic Team Project · ESPRIT",
      year: "2026–2027",
      role: "Six-Member Team Project",
      summary:
        "A semantic web application modeling a smart energy grid with an OWL ontology, SPARQL exploration via Apache Jena Fuseki, and a French natural-language assistant.",
      stack: [
        "OWL",
        "Protégé",
        "SPARQL",
        "Apache Jena Fuseki",
        "Python",
        "FastAPI",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Vite",
      ],
      cardStackCount: 6,
      layoutVariant: "asymmetric-pair",
      artworkVariant: "stacked-planes",
      aspectLabel: "SolarX — Smart Energy Grid Interface",
      imageSrc: "/images/projects/solarx-stockage.jpg",
      gallery: [
        {
          src: "/images/projects/solarx-stockage.jpg",
          caption: "Energy Storage — Capacity, fill rate & unit charge levels",
          alt: "SolarX energy storage dashboard showing total capacity, stored energy, fill rate gauge, and charge levels per unit",
        },
        {
          src: "/images/projects/solarx-assistant.jpg",
          caption: "AI Assistant — French natural language to SPARQL (Fuseki)",
          alt: "SolarX AI Assistant translating a French question into a SPARQL query executed on the Fuseki ontology",
        },
        {
          src: "/images/projects/solarx-lignes.jpg",
          caption: "Transmission Lines — Voltage tiers, faults & SPARQL metrics",
          alt: "SolarX transmission lines dashboard showing total length, voltage distribution chart, and line status cards",
        },
      ],
      caseStudy: {
        overview:
          "A semantic web application for modeling and exploring a smart energy grid. SolarX represents energy infrastructure through an OWL ontology and enables users to query interconnected energy data using SPARQL and a natural-language assistant.",
        teamNote:
          "Developed by a six-member team, with each member working on assigned modules and tickets. Individual module ownership is not yet specified here and this case study presents the project as a team achievement.",
        featureGroups: [
          {
            heading: "Key Features",
            items: [
              "Semantic modeling of smart energy grids.",
              "OWL ontology representing energy sources, production facilities, storage, networks, equipment, consumers, and incidents.",
              "SPARQL queries for exploring semantic data.",
              "Integration with Apache Jena Fuseki.",
              "Natural-language assistant that translates French questions into SPARQL queries.",
              "Energy balance, infrastructure, storage, and monitoring modules.",
            ],
          },
        ],
      },
    },
    {
      id: "aquasecure",
      index: "03",
      title: "AquaSecure",
      taglineOrSubtitle: "Smart Water Network Management",
      category: "Academic Project",
      year: "Prototype",
      role: "Project Overview (Demo Prototype)",
      summary:
        "A web-based platform designed to centralize water network management across residents, field technicians, network managers, and administrators.",
      stack: ["PHP", "Laravel", "SQLite", "Composer", "Node.js", "npm"],
      cardStackCount: 6,
      layoutVariant: "aqua-band",
      artworkVariant: "editorial-bars",
      aspectLabel: "AquaSecure — Smart Water Network Management",
      imageSrc: "/images/projects/aquasecure-landing.jpg",
      gallery: [
        {
          src: "/images/projects/aquasecure-landing.jpg",
          caption: "Landing Page — Water network monitoring platform overview",
          alt: "AquaSecure landing page introducing centralized water network tracking and incident reporting",
        },
        {
          src: "/images/projects/aquasecure-dashboard.jpg",
          caption: "Admin Dashboard — Risk supervision, KPIs & zone monitoring",
          alt: "AquaSecure administration dashboard displaying system counts, failure risk panel, and zone overview",
        },
        {
          src: "/images/projects/aquasecure-map.jpg",
          caption: "Network Map — Interactive GIS layers and equipment filters",
          alt: "AquaSecure interactive dark map of Tunisia with GIS layers and water infrastructure filters",
        },
        {
          src: "/images/projects/aquasecure-incidents.jpg",
          caption: "Incidents — Recent reports, priorities & activity feed",
          alt: "AquaSecure incident tracking table showing critical, active, and resolved reports with recent activity log",
        },
      ],
      caseStudy: {
        overview:
          "A web-based platform designed to centralize water network management by connecting residents, field technicians, network managers, and administrators.",
        status:
          "Demonstration prototype using fictional data and simulated workflows. It is not an operational public water service.",
        teamNote:
          "Presented as a project overview. Individual task attribution is intentionally left unspecified.",
        featureGroups: [
          {
            heading: "Resident Space",
            items: [
              "Network information.",
              "Incident reporting.",
              "Service-related notifications.",
            ],
          },
          {
            heading: "Technician Space",
            items: [
              "Intervention management.",
              "Equipment information.",
              "Field reporting.",
            ],
          },
          {
            heading: "Manager Dashboard",
            items: [
              "Incident monitoring.",
              "Infrastructure visualization.",
              "Water quality indicators.",
              "Project tracking.",
            ],
          },
          {
            heading: "Administration & Network Monitoring",
            items: [
              "User account management and platform configuration.",
              "Interactive maps and infrastructure dashboards.",
              "Operational data visualization.",
            ],
          },
        ],
      },
    },
    {
      id: "skill-match",
      index: "04",
      title: "Skill Match",
      taglineOrSubtitle: "Intelligent Employee Recommendation System",
      category: "Academic Project · ESPRIT × Maghrebia Insurance",
      year: "2025–2026",
      role: "Contributor (Selected Full-Stack & AI Features)",
      summary:
        "A full-stack application supporting employee recommendations by matching professional skills and profiles with organizational needs.",
      stack: ["React", "NestJS", "MongoDB", "REST APIs", "AI Integration"],
      cardStackCount: 5,
      layoutVariant: "raspberry-split",
      artworkVariant: "radial-cut",
      aspectLabel: "Skill Match — Maghrebia Insurance HR Platform",
      imageSrc: "/images/projects/skillmatch-dashboard.png",
      logoSrc: "/images/projects/skillmatch-logo.png",
      logoAlt: "Skill Match logo — collaboration with Maghrebia Assurance",
      logoShape: "circle",
      gallery: [
        {
          src: "/images/projects/skillmatch-dashboard.png",
          caption: "Dashboard — People & Skills Hub overview and quick links",
          alt: "Skill Match dashboard showing total users, skill validations, development completion, and quick links",
        },
        {
          src: "/images/projects/skillmatch-departments.png",
          caption: "Departments — Organizational divisions and team counts",
          alt: "Skill Match departments view displaying Business & Commercial, Finance & Management, and Human Resources cards",
        },
        {
          src: "/images/projects/skillmatch-users.png",
          caption: "Users — Employee directory, search, filters & scores",
          alt: "Skill Match users directory showing employee list, managers, statuses, and scores",
        },
        {
          src: "/images/projects/skillmatch-skills.jpg",
          caption: "Skills — Catalog management and skill detail drawer",
          alt: "Skill Match skills catalog displaying React, Angular, Linux, and skill overview panel",
        },
        {
          src: "/images/projects/skillmatch-recommendations.jpg",
          caption: "AI Recommendations — People Matchmaker candidate ranking",
          alt: "Skill Match AI recommendations interface ranking suggested team members for a training session",
        },
      ],
      caseStudy: {
        overview:
          "A full-stack application designed to support employee recommendations by matching professional skills and profiles with organizational needs.",
        teamNote:
          "My contribution covered selected CRUD functionalities, specific interfaces, backend integration, MongoDB data work, and AI capability integration — rather than every feature across the application.",
        contributionHighlight: {
          label: "My Contribution",
          summary:
            "Contributed selected frontend, backend, database, and AI integration tasks within the broader application.",
          groups: [
            {
              heading: "Scope of Work",
              items: [
                "Developed selected CRUD functionalities across the frontend and backend.",
                "Implemented specific user interfaces and connected them to backend services.",
                "Contributed to integrating AI capabilities into the application.",
                "Worked with MongoDB for data management.",
              ],
            },
          ],
        },
        featureGroups: [],
      },
    },
  ] as ProjectItem[],
};

export const EXPERTISE = {
  sectionIndex: "03",
  sectionLabel: "Skills & Technologies",
  headlineLead: "Skills &",
  headlineItalic: "Technologies",
  intro:
    "Technologies, frameworks, and engineering practices organized by domain across full-stack development, DevOps, monitoring, and AI integration.",
  categories: [
    {
      index: "01",
      title: "Programming Languages",
      items: ["JavaScript", "TypeScript", "Java", "PHP", "Python", "SQL"],
    },
    {
      index: "02",
      title: "Frontend Development",
      items: [
        "React",
        "Angular",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Twig",
        "JavaFX",
      ],
    },
    {
      index: "03",
      title: "Backend Development & Architecture",
      items: [
        "Node.js",
        "NestJS",
        "Express.js",
        "Symfony",
        "Laravel",
        "Django",
        "REST APIs",
        "Microservices Architecture",
        "MVC",
        "API Integration",
      ],
    },
    {
      index: "04",
      title: "Databases",
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "SQLite",
        "Database Design",
        "Doctrine ORM",
      ],
    },
    {
      index: "05",
      title: "DevOps & Monitoring",
      items: [
        "Docker",
        "Jenkins",
        "Grafana",
        "Prometheus",
        "Git",
        "GitHub",
        "CI/CD",
      ],
    },
    {
      index: "06",
      title: "Deployment & Infrastructure",
      items: ["Render", "Application Deployment", "Apache", "WAMP"],
    },
    {
      index: "07",
      title: "AI & Intelligent Integrations",
      items: [
        "Ollama",
        "Gemini API",
        "AI Model Integration",
        "AI-powered Features",
        "External API Integration",
        "API Key Configuration",
      ],
    },
    {
      index: "08",
      title: "Software Engineering",
      items: [
        "Object-Oriented Programming",
        "CRUD Operations",
        "Authentication & Authorization",
        "Responsive Design",
        "Agile Development",
        "Software Architecture",
      ],
    },
  ] satisfies ExpertiseCategory[],
};

export const EXPERIENCE = {
  sectionIndex: "04",
  sectionLabel: "Experience & Education",
  headlineLead: "Experience &",
  headlineItalic: "Education",
  subtitle:
    "Full-stack internship experience and ongoing software engineering studies at ESPRIT.",
  experienceList: [
    {
      id: "exp-dis4u",
      period: "Summer 2026",
      roleOrDegree: "Full-Stack Developer Intern",
      organization: "DIS4U",
      location: "Tunis, Tunisia",
      description:
        "Contributed to the development of a shipping management platform, working across frontend and backend components.",
      responsibilities: [
        "Developed frontend features using Angular.",
        "Built backend services and REST APIs with NestJS.",
        "Worked with PostgreSQL for data management and persistence.",
        "Used Docker within the development environment.",
        "Contributed to frontend and backend integration.",
      ],
      tags: ["Angular", "NestJS", "PostgreSQL", "Docker", "REST APIs"],
    },
    {
      id: "exp-al-assil",
      period: "Summer 2025",
      roleOrDegree: "Full-Stack Developer Intern",
      organization: "Association Al Assil – Equestrian Club",
      location: "Tunis, Tunisia",
      description:
        "Developed a web-based management application to centralize the club's administrative and operational activities.",
      responsibilities: [
        "Built backend features using PHP and Symfony, following MVC architecture.",
        "Designed relational database entities and relationships using Doctrine ORM and MySQL.",
        "Developed responsive interfaces with Twig and Bootstrap 5.",
        "Implemented authentication, role-based authorization, email verification, and form validation.",
        "Integrated file uploads for profile pictures and medical certificates.",
      ],
      tags: ["PHP", "Symfony", "MySQL", "Doctrine ORM", "Twig", "Bootstrap"],
    },
  ] satisfies TimelineEntry[],
  educationList: [
    {
      id: "edu-esprit",
      period: "In Progress",
      roleOrDegree: "Software Engineering Student",
      organization: "ESPRIT",
      location: "Tunisia",
      description:
        "Specializing in software engineering and full-stack web development through academic engineering and team projects.",
      tags: ["Software Engineering", "Full-Stack Web Development"],
    },
  ] satisfies TimelineEntry[],
};

export const BEYOND_CODE = {
  sectionIndex: "05",
  sectionLabel: "Personal Interests",
  headlineLead: "Beyond",
  headlineItalic: "Technology",
  intro:
    "Outside software engineering, I stay active in the equestrian world, create riding and educational content, and participate in organizing club and community events.",
  items: [
    {
      id: "equestrian-world",
      index: "01",
      title: "Equestrian World",
      category: "Show Jumping",
      description:
        "I am involved in the equestrian world, particularly show jumping and obstacle jumping.",
      tone: "aqua",
      artworkVariant: "radial-cut",
      aspectLabel: "Sarra Mrabet riding — Equestrian World",
      imageSrc: "/images/beyond-equestrian.jpg",
      imagePosition: "object-[50%_75%]",
    },
    {
      id: "content-creation",
      index: "02",
      title: "Content Creation",
      category: "Digital Media",
      description:
        "I create equestrian-related content, including riding videos, educational content, demonstrations, and social media publications.",
      tone: "ivory",
      artworkVariant: "grid-orbit",
      aspectLabel: "[Personal Photo Placeholder — Content]",
    },
    {
      id: "event-organization",
      index: "03",
      title: "Event Organization & Community Involvement",
      category: "Community",
      description:
        "I have participated in organizing equestrian activities, club events, competitions, and community experiences.",
      tone: "raspberry",
      artworkVariant: "editorial-bars",
      aspectLabel: "Preparing club event obstacles — Community Involvement",
      imageSrc: "/images/beyond-events.jpg",
      imagePosition: "object-[26%_50%]",
    },
  ] as BeyondCodeItem[],
};

export const CONTACT = {
  sectionIndex: "06",
  sectionLabel: "Contact",
  headlineLead: "Let’s build something",
  headlineItalic: "meaningful.",
  intro:
    "Based in Tunisia and open to opportunities. Feel free to reach out by email or connect through LinkedIn and GitHub for full-stack roles, internships, or collaborations.",
  email: "Contact.MrabetSarra@gmail.com",
  emailPlaceholder: "[Add your email address]",
  ctaLabel: "Send an Email",
  availabilityNote: "Tunisia · Open to opportunities",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sarra-mrabet-4945a831b",
      handle: "sarra-mrabet-4945a831b",
    },
    { label: "GitHub", href: "", handle: "[Add GitHub URL]" },
    {
      label: "Email",
      href: "mailto:Contact.MrabetSarra@gmail.com",
      handle: "Contact.MrabetSarra@gmail.com",
    },
  ],
  footerNote: "Software Engineer · Full-Stack Developer · Tunisia",
};
