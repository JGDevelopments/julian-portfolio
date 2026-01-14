export type EvidenceTier = "public" | "internal" | "request";

export type Project = {
  slug: string;
  title: string;
  org?: "Verizon" | "Personal";
  suite?: "Verizon Sensor Platform Suite" | "HomeSense";
  kind: "customer-facing" | "internal-tool" | "platform";
  summary: string;

  tags: string[]; // used by the filter UI
  tech: string[];

  evidence: {
    tier: EvidenceTier;
    liveUrl?: string;
    notes?: string[];
    docs?: { label: string; url: string }[]; // NEW (optional)
  };

  role: string[];
  highlights: string[];
  constraints: string[];

  systemPatterns?: { // NEW (optional)
    label: string;
    items: string[];
  }[];
  story: {
    problem: string;
    approach: string[];
    outcome: string[];
    next: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "sensor-insights",
    title: "Sensor Insights Platform",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "platform",
    summary:
      "Insights dashboard for sensor telemetry and operational visibility, focused on clarity, performance, and decision-friendly UI.",
    tags: ["Verizon", "AWS", "React", "TypeScript", "Data Viz", "Customer-Facing"],
    tech: ["React", "TypeScript", "AWS", "Highcharts", "CI/CD"],
    evidence: {
      tier: "public",
      liveUrl: "https://www.verizon.com/business/products/internet-of-things/iot-applications/sensor-insights/",
      notes: [
        "Public product page (live link).",
        "NDA-safe case study: responsibilities, patterns, and outcomes (no internal identifiers).",
      ],
      docs: [
        { label: "Product page", url: "https://www.verizon.com/business/products/internet-of-things/iot-applications/sensor-insights/" },
        // You can add the guided tour later if you want
      ],
    },
    systemPatterns: [
      {
        label: "UI state reliability",
        items: [
          "Consistent filter state + URL-friendly navigation patterns",
          "Clear loading/error/empty states for data-dependent views",
          "Reusable components to standardize behavior across pages",
        ],
      },
      {
        label: "Performance patterns",
        items: [
          "Render containment for data-heavy panels (reduce unnecessary re-renders)",
          "Predictable derived state (avoid stale computations)",
          "Responsive interactions under heavy filtering",
        ],
      },
    ],
    role: [
      "Frontend / middleware development on a sensor analytics product",
      "Built/maintained dashboard experiences and data-driven UI components",
    ],
    highlights: [
      "Improved usability of complex sensor insights with clearer information architecture.",
      "Optimized UI responsiveness for data-heavy views (filtering, rendering, state flows).",
    ],
    constraints: [
      "No proprietary data shared; screenshots are avoided or sanitized.",
      "Architecture described at a pattern level (UI → API → data) without internal identifiers.",
    ],
    story: {
      problem:
        "Users needed fast, trustworthy sensor insights without drowning in charts, filters, and edge cases.",
      approach: [
        "Streamlined dashboard layout and interaction patterns (filters, drilldowns, states).",
        "Improved data rendering flows to keep interactions smooth under load.",
        "Standardized reusable UI pieces to reduce regressions and speed delivery.",
      ],
      outcome: [
        "A more legible dashboard surface that supports operational decision-making.",
        "More predictable UI performance for large/variable datasets.",
      ],
      next: [
        "Add richer self-serve troubleshooting cues (tooltips, guided diagnostics).",
        "Continue tuning chart + table rendering under worst-case data volumes.",
      ],
    },
  },

  {
    slug: "sensor-admin-console",
    title: "Sensor Configuration Admin Console",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "internal-tool",
    summary:
      "Internal metadata/configuration console for sensor setup and configuration guardrails — built to reduce errors and speed safe changes.",
    tags: ["Verizon", "AWS", "React", "TypeScript", "Internal Tooling"],
    tech: ["React", "TypeScript", "AWS", "Forms/Validation", "RBAC"],
    evidence: {
      tier: "internal",
      notes: [
        "Internal tool; no public URL.",
        "Portfolio includes an interactive replica demonstrating UI/logic patterns with mock data.",
      ],
    },
    role: [
      "Built internal workflows for configuration management and safer operational changes",
      "Focused on guardrails: validation, role-based patterns, and consistency",
    ],
    highlights: [
      "Reduced configuration friction by consolidating metadata edits into a single guided console.",
      "Designed workflows that favor correctness (validation + safe defaults) over “fast but risky” edits.",
    ],
    constraints: [
      "No internal system names, endpoints, or proprietary schema shared.",
      "Replica uses fictional fields and mock data; demonstrates patterns only.",
    ],
    story: {
      problem:
        "Configuration changes are easy to get wrong — internal tools must be boringly correct and hard to misuse.",
      approach: [
        "Structured forms with validation + clear error states.",
        "UI patterns that surface consequences before publishing changes.",
        "Reusable components to enforce consistent behavior across config screens.",
      ],
      outcome: [
        "More reliable configuration workflows with fewer ambiguous states.",
        "Faster change execution with reduced risk of human error.",
      ],
      next: [
        "Add audit timeline UI (who changed what, when) as a first-class surface.",
        "Improve discoverability with search + schema-aware field tooling.",
      ],
    },
  },

  {
    slug: "sensor-sales-questionnaire",
    title: "Sensor Sales Questionnaire Platform",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "customer-facing",
    summary:
      "Guided questionnaire that routes users to the right sensors/connectivity based on use case constraints — a decision engine disguised as UX.",
    tags: ["Verizon", "React", "TypeScript", "Customer-Facing", "Product Thinking"],
    tech: ["React", "TypeScript", "Wizard Flows", "Decision Logic"],
    evidence: {
      tier: "internal",
      notes: [
        "No public URL; presented as a functional replica with branching logic.",
        "Case study focuses on decision design, validation, and UX clarity.",
      ],
    },
    role: [
      "Built guided flow UX for sensor selection and connectivity matching",
      "Implemented branching logic patterns + robust UI states",
    ],
    highlights: [
      "Transformed complex selection constraints into a user-friendly guided flow.",
      "Reduced ambiguity with strong validation and clear “why this recommendation” explanations.",
    ],
    constraints: [
      "No internal product rules shared verbatim; logic shown as generalized patterns.",
    ],
    story: {
      problem:
        "Users don’t want a spec sheet — they want the right recommendation with confidence.",
      approach: [
        "Designed wizard steps that progressively narrow requirements.",
        "Implemented branching logic patterns with clear state + backtracking behavior.",
        "Explained results: “recommended because…” to earn trust.",
      ],
      outcome: [
        "A smoother path from vague use-case → confident sensor + connectivity suggestions.",
      ],
      next: [
        "Add analytics instrumentation to identify drop-off steps and confusing questions.",
      ],
    },
  },

  {
    slug: "video-insights",
    title: "Verizon Video Insights",
    org: "Verizon",
    suite: "Verizon Sensor Platform Suite",
    kind: "platform",
    summary:
      "Video analytics insights surface focused on performant filtering, legible dashboards, and real-world usability.",
    tags: ["Verizon", "AWS", "React", "TypeScript", "Data Viz", "Customer-Facing"],
    tech: ["React", "TypeScript", "AWS", "Dashboards", "Performance"],
    evidence: {
      tier: "public",
      liveUrl: "https://thingspace.verizon.com/solutions/platforms/5g-video-insights.html",
      notes: [
        "Public ThingSpace platform page (live link).",
        "NDA-safe case study: dashboard ergonomics, state patterns, and performance focus.",
      ],
      docs: [
        { label: "Platform page", url: "https://thingspace.verizon.com/solutions/platforms/5g-video-insights.html" },
      ],
    },
    systemPatterns: [
      {
        label: "Dashboard ergonomics",
        items: [
          "Information hierarchy that makes key signals findable fast",
          "Filter UX that stays stable under complex combinations",
          "Consistent table/chart interaction patterns",
        ],
      },
      {
        label: "Performance patterns",
        items: [
          "Efficient list/table rendering and predictable state updates",
          "Avoid expensive recomputations in interactive views",
        ],
      },
    ],
    role: ["Frontend development on analytics dashboards", "Performance + UX improvements"],
    highlights: [
      "Improved dashboard ergonomics for analytics-heavy views.",
      "Strengthened UI state handling for complex filtering/navigation.",
    ],
    constraints: ["NDA-safe presentation; no proprietary datasets included."],
    story: {
      problem: "Analytics dashboards fail when they’re slow or unclear — both are fatal.",
      approach: [
        "Built consistent filtering and state patterns.",
        "Optimized render paths for data-heavy views.",
      ],
      outcome: ["A faster, clearer analytics experience aligned with real user workflows."],
      next: ["Add guided insights and self-serve explanations for key metrics."],
    },
  },
];