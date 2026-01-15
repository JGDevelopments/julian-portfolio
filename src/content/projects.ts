// src/content/projects.ts

export type EvidenceTier = "public" | "internal" | "request";

export type ProjectKind = "platform" | "internal-tool" | "app" | "poc";

export type Project = {
  slug: string;
  title: string;
  org: "Verizon" | "Personal";
  suite?: string; // e.g., "Verizon Sensor Platform Suite"
  kind: ProjectKind;
  caseStudy?: {
    context?: string;
    responsibilities?: string[];
    problems?: string[];
    approach?: string[];
    results?: string[];
    whatILearned?: string;
  };
  summary: string;

  tags: string[];
  tech: string[];

  evidence: {
    tier: EvidenceTier;
    liveUrl?: string;
    docs?: { label: string; url: string }[];
    notes?: string[];
  };

  role: string[];
  highlights: string[];
  constraints: string[];

  systemPatterns?: { label: string; items: string[] }[];

  story: {
    problem: string;
    approach: string[];
    outcome: string[];
    next: string[];
  };
};



export const TAGS = [
  "Verizon",
  "IoT",
  "Data Visualization",
  "Knowi",
  "Micro-frontends",
  "Web Components",
  "Performance",
  "Security",
  "Internal Tools",
  "React",
  "TypeScript",
  "NGINX",
  "MongoDB",
  "Release Management",
] as const;

export const projects: Project[] = [
  {
    slug: "sensor-insights-platform",
    title: "Sensor Insights Platform",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "platform",
    summary:
      "Insights dashboards for sensor telemetry and operational visibility — focused on UX clarity, performance, and reliable state in complex embedded analytics.",
    tags: [
      "Verizon",
      "IoT",
      "Data Visualization",
      "Knowi",
      "Micro-frontends",
      "Web Components",
      "Performance",
      "Security",
      "React",
      "TypeScript",
      "NGINX",
      "Release Management",
    ],
    tech: [
      "React",
      "TypeScript",
      "Knowi (embedded analytics)",
      "NGINX / ingress configuration",
      "Micro-frontend hosting / Web Components",
    ],
    evidence: {
      tier: "public",
      liveUrl:
        "https://www.verizon.com/business/products/internet-of-things/iot-applications/sensor-insights/",
      docs: [
        {
          label: "Product page",
          url: "https://www.verizon.com/business/products/internet-of-things/iot-applications/sensor-insights/",
        },
      ],
      notes: [
        "Public product page available.",
        "NDA-safe case study focuses on patterns, performance, and integration reliability (no internal identifiers).",
      ],
    },
    role: [
      "Product owner for Sensor Details page and embedded analytics experience areas.",
      "Feature development, bug fixes, and documentation.",
      "Release management support and environment configuration (NGINX/ingress).",
      "Built reusable UI patterns and new-hire resources (Confluence).",
    ],
    highlights: [
      "Helped demo and secure continued funding during early phase (small team; iterative demo cycles).",
      "Improved chart render performance by 70%+ across the dashboard experience.",
      "Supported successful demos for real customers/partners (including Atlanta Hawks and others).",
    ],
    constraints: [
      "Embedded analytics inside micro-frontend / Shadow DOM environments (web component inside web component).",
      "CORS + ingress/header constraints for embedded content.",
      "Security scanning considerations (e.g., ZAP) influencing hosting/integration details.",
      "Analytics query correctness and stability (SQL/query-layer issues).",
    ],
    systemPatterns: [
      {
        label: "Reliability",
        items: [
          "Standardized loading/error/empty states across data-heavy views.",
          "Compatibility layer mindset for embedded analytics as an external runtime.",
          "Defensive UI state to prevent stale/contradictory filters and views.",
        ],
      },
      {
        label: "Performance",
        items: [
          "Reduced unnecessary renders in chart-heavy screens.",
          "More predictable derived state and update flows under filtering.",
          "Optimized component boundaries and reuse to keep interactions snappy.",
        ],
      },
      {
        label: "Integration",
        items: [
          "CORS + ingress/header tuning for embedded analytics stability.",
          "Pragmatic debugging of Shadow DOM/MFE compatibility issues.",
          "Coordinated fixes spanning config + UI behavior + analytics queries.",
        ],
      },
    ],
    story: {
      problem:
        "Operators needed trustworthy, fast dashboards for sensor telemetry and operational visibility. The experience had to remain usable and performant under real filtering, embedded analytics constraints, and complex hosting environments.",
      approach: [
        "Owned key pages and led prioritization for user-facing insights surfaces.",
        "Stabilized embedded analytics behavior inside MFE/Web Component contexts.",
        "Hardened the UX around reliable state (filters, transitions, and data fetch lifecycles).",
        "Tuned rendering and component boundaries to drastically improve performance.",
      ],
      outcome: [
        "Demonstrations supported continued funding and stakeholder confidence.",
        "70%+ improvement in chart render times across critical dashboards.",
        "Successful partner/customer demos with reliable, readable insights.",
      ],
      next: [
        "Expand case study with a short ‘before/after’ performance narrative and measurable UX improvements (NDA-safe).",
        "Add a “System Patterns” diagram (high-level, no internal architecture).",
      ],
    },
  },

  {
    slug: "sensor-configuration-admin-console",
    title: "Sensor Configuration Admin Console",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "internal-tool",
    summary:
      "Internal metadata/configuration console for sensor models and configuration updates — designed to reduce reliance on direct API workflows for routine changes.",
    tags: ["Verizon", "IoT", "Internal Tools", "React", "TypeScript"],
    tech: ["React", "TypeScript"],
    evidence: {
      tier: "internal",
      notes: ["Internal tool — NDA-safe writeup only (no replica, no screenshots)."],
    },
    role: [
      "Added configuration fields and supported ongoing metadata additions.",
      "Minor involvement in early design/POC.",
      "Created scripts to reliably update sensor configurations at scale (bulk changes).",
    ],
    highlights: [
      "Enabled faster internal changes to sensor configuration/metadata without relying solely on API workflows.",
      "Improved operational convenience for configuration updates and corrections.",
    ],
    constraints: [
      "Internal-only tool; must remain NDA-safe in portfolio framing.",
      "Bulk updates require high reliability and careful edge-case handling.",
    ],
    systemPatterns: [
      {
        label: "Operational safety",
        items: [
          "Bulk-update scripts built for repeatability and reduced manual error.",
          "Incremental metadata expansion without destabilizing existing models.",
        ],
      },
    ],
    story: {
      problem:
        "Internal teams needed a practical, low-friction way to update sensor configuration and metadata without repeatedly hand-driving API workflows for routine changes.",
      approach: [
        "Implemented new configuration fields and supported ongoing metadata expansion.",
        "Built/maintained bulk update scripts for reliable mass changes when needed.",
      ],
      outcome: [
        "Faster internal configuration changes with less operational overhead.",
        "More maintainable metadata updates over time.",
      ],
      next: [
        "Add a short NDA-safe example of operational guardrails (validation patterns) without proprietary details.",
      ],
    },
  },

  {
    slug: "sensor-sales-configurator",
    title: "Sensor Sales Configurator (Questionnaire + Estimation)",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "internal-tool",
    summary:
      "Guided questionnaire that routes users to the right sensor/connectivity bundle and generates an estimate with equipment breakdown — data-driven branching and cost tables.",
    tags: ["Verizon", "IoT", "Internal Tools", "MongoDB", "React", "TypeScript"],
    tech: ["React", "TypeScript", "MongoDB (question/mapping configuration)"],
    evidence: {
      tier: "internal",
      notes: ["Internal tool — NDA-safe writeup only (no replica, no screenshots)."],
    },
    role: [
      "Feature development; owned the Sales Tables / cost breakdown module.",
      "Maintained and modified MongoDB-backed question + mapping configuration.",
    ],
    highlights: [
      "Delivered a maintainable, data-driven branching flow for guided selection and estimation.",
      "Improved internal workflow by consolidating questionnaire + estimate generation into a repeatable tool.",
    ],
    constraints: [
      "Complex branching/mapping rules; many combinations and edge cases.",
      "Cost table had many moving parts and needed stability under evolving requirements.",
      "Design constraints: component needed to work within internal CSS standards.",
    ],
    systemPatterns: [
      {
        label: "Data-driven UX",
        items: [
          "Question branching and mapping configured in data (DB) rather than hardcoded forks.",
          "Deterministic estimate calculation pipeline feeding stable presentation.",
        ],
      },
      {
        label: "UI robustness",
        items: [
          "Cost table built to handle many variable inputs without layout breakage.",
          "CSS isolation strategies to avoid conflicts with internal standards.",
        ],
      },
    ],
    story: {
      problem:
        "Teams needed a guided, consistent way to determine sensor/connectivity requirements and produce estimates without manual back-and-forth or brittle spreadsheets.",
      approach: [
        "Built/owned the estimate breakdown table with careful modeling and UI constraints.",
        "Managed the MongoDB-backed mapping to keep the system data-driven and maintainable.",
      ],
      outcome: [
        "More consistent internal guided-selection workflow.",
        "Estimates and equipment breakdowns generated in a repeatable way.",
      ],
      next: [
        "Add a short NDA-safe ‘logic model’ description for branching rules (no proprietary question text).",
      ],
    },
  },

  {
    slug: "5g-video-insights",
    title: "5G Video Insights (Vision)",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "platform",
    summary:
      "Video analytics insights surface — early POCs for demos/funding, plus ongoing embedded analytics (Knowi) support and bug fixes.",
    tags: ["Verizon", "Data Visualization", "Knowi", "React", "TypeScript"],
    tech: ["React", "TypeScript", "Knowi (embedded analytics)"],
    evidence: {
      tier: "public",
      liveUrl: "https://thingspace.verizon.com/solutions/platforms/5g-video-insights.html",
      docs: [
        {
          label: "Platform page",
          url: "https://thingspace.verizon.com/solutions/platforms/5g-video-insights.html",
        },
      ],
      notes: [
        "Public platform page available.",
        "NDA-safe case study focuses on POC contribution + ongoing analytics support.",
      ],
    },
    role: [
      "Contributed to early POCs for demos/funding; handoff occurred after initial phase.",
      "Ongoing point-of-contact for embedded analytics (Knowi) support and bug fixes.",
    ],
    highlights: [
      "Won a team bugathon (initiative + execution).",
      "Maintained analytics stability via support and integration troubleshooting.",
    ],
    constraints: [
      "Primary focus was support + integration reliability rather than core feature ownership.",
      "Portfolio framing should emphasize stability/support and early POC contributions.",
    ],
    story: {
      problem:
        "Early-stage platform needed convincing demos and ongoing analytics stability as the product evolved, especially around embedded visualization tooling.",
      approach: [
        "Built early POC surfaces for demos/funding momentum.",
        "Provided ongoing Knowi integration support and targeted bug fixes as needs arose.",
      ],
      outcome: [
        "Supported early demo momentum and ongoing dashboard reliability.",
        "Recognized via bugathon win.",
      ],
      next: [
        "Add one NDA-safe example of a tricky bug class fixed (embedding lifecycle or rendering issue).",
      ],
    },
  },

  {
    slug: "homesense",
    title: "HomeSense (Personal)",
    org: "Personal",
    kind: "app",
    summary:
      "IoT sensing + cloud + dashboarding — personal flagship project focused on reliable data capture, clean UI, and scalable AWS-centric architecture.",
    tags: ["IoT", "AWS", "React", "TypeScript", "Data Visualization", "Performance"],
    tech: ["React", "TypeScript", "AWS (serverless)", "IoT sensors", "Charts"],
    evidence: {
      tier: "request",
      notes: ["In progress — case study and repo/demo links will be added."],
    },
    role: ["End-to-end ownership (design, implementation, deployment)."],
    highlights: ["Architecture-first build focusing on maintainability and data integrity."],
    constraints: ["Work-in-progress; portfolio will show incremental milestones."],
    story: {
      problem:
        "Build a complete sensor-to-dashboard system with reliable data handling, useful visualizations, and scalable cloud patterns.",
      approach: [
        "Incremental delivery: ingestion → storage → API → UI dashboards.",
        "Reusable components and observable, testable data flows.",
      ],
      outcome: ["MVP and follow-on milestones will be documented as case studies."],
      next: ["Add public repo link + demo URL once stable."],
    },
  },
];

/** Generic getter (all projects) */
export function getProjects(): Project[] {
  return projects;
}

/** Find one project by slug */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Filter by org */
export function getProjectsByOrg(org: Project["org"]): Project[] {
  return projects.filter((p) => p.org === org);
}

/** Verizon suite */
export function getVerizonSuite(): Project[] {
  return projects.filter(
    (p) => p.org === "Verizon" && p.suite === "Verizon Sensor Platform Suite"
  );
}

/** Convenience: public projects */
export function getPublicProjects(): Project[] {
  return projects.filter((p) => p.evidence.tier === "public");
}

/** Convenience: projects that include a tag */
export function getProjectsByTag(tag: string): Project[] {
  return projects.filter((p) => p.tags.includes(tag));
}

export function getAllTags() {
  return Array.from(new Set(projects.flatMap((p) => p.tags ?? []))).sort();
}