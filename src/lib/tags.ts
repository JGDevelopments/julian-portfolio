import { projects } from "@/content/projects";

export const TAG_GROUPS = {
  Org: ["Verizon", "Personal"] as const,
  Stack: ["React", "TypeScript", "AWS", "Highcharts", "CI/CD"] as const,
  Focus: ["Data Viz", "Internal Tooling", "Customer-Facing", "Product Thinking"] as const,
} as const;

export type Tag =
  | (typeof TAG_GROUPS)[keyof typeof TAG_GROUPS][number]
  | string; // allow ad-hoc tags without breaking builds

export const ALL_TAGS: string[] = Array.from(
  new Set(projects.flatMap((p) => p.tags))
).sort();

// Optional: tags grouped for UI
export const GROUPED_TAGS = Object.entries(TAG_GROUPS).map(([group, tags]) => ({
  group,
  tags: tags as readonly string[],
}));