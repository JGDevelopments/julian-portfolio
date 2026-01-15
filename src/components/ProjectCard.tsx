// src/components/ProjectCard.tsx
import Link from "next/link";
import type { Project } from "@/content/projects";

function EvidenceBadge({ tier }: { tier: Project["evidence"]["tier"] }) {
  const label = tier === "public" ? "Public" : tier === "internal" ? "Internal" : "On request";
  return (
    <span className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs text-black/70
                     dark:border-white/15 dark:bg-black dark:text-white/70">
      {label}
    </span>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-black/10
    dark:bg-white/[0.03] dark:ring-white/10">
      <div className="flex items-start justify-between gap-3">
        <div className="text-xs text-black/60 dark:text-white/60">
          {p.org}{p.suite ? ` • ${p.suite}` : ""} • {p.kind.replace("-", " ")}
        </div>
        <EvidenceBadge tier={p.evidence.tier} />
      </div>

      <div className="mt-2 text-lg font-semibold text-black dark:text-white">{p.title}</div>
      <p className="mt-2 text-sm text-black/70 dark:text-white/70">{p.summary}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {p.tags.slice(0, 5).map((t) => (
          <span
            key={t}
            className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs text-black/70
                       dark:border-white/15 dark:bg-black dark:text-white/70"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={`/projects/${p.slug}`}
          className="rounded-full border border-black/10 px-3 py-2 text-sm text-black/80 transition hover:bg-black/[0.03]
                     dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
        >
          Case study →
        </Link>

        {p.evidence.tier === "public" && p.evidence.liveUrl ? (
          <a
            href={p.evidence.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[hsl(var(--accent))] px-3 py-2 text-sm font-medium
                       text-[hsl(var(--accent-foreground))] transition hover:opacity-90"
          >
            View live →
          </a>
        ) : null}
      </div>
    </div>
  );
}