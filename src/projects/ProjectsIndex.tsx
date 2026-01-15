"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";

function uniq<T>(arr: T[]) {
  return Array.from(new Set(arr));
}

export function ProjectsIndex({ projects }: { projects: Project[] }) {
  const allTags = useMemo(() => {
    const tags = projects.flatMap((p) => p.tags);
    return uniq(tags).sort((a, b) => a.localeCompare(b));
  }, [projects]);

  const [q, setQ] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return projects
      .filter((p) => {
        const matchesQuery =
          !query ||
          p.title.toLowerCase().includes(query) ||
          p.summary.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query));

        const matchesTags =
          selectedTags.length === 0 ||
          selectedTags.every((t) => p.tags.includes(t));

        return matchesQuery && matchesTags;
      })
      .sort((a, b) => {
        // Small “portfolio bias”: Verizon first, then public proof points, then alpha.
        const aScore = (a.org === "Verizon" ? 10 : 0) + (a.evidence.tier === "public" ? 2 : 0);
        const bScore = (b.org === "Verizon" ? 10 : 0) + (b.evidence.tier === "public" ? 2 : 0);
        if (aScore !== bScore) return bScore - aScore;
        return a.title.localeCompare(b.title);
      });
  }, [projects, q, selectedTags]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  function clearFilters() {
    setQ("");
    setSelectedTags([]);
  }

  return (
    <div className="mt-8">
      <div className="rounded-2xl border border-black/10 bg-white p-5
                      dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold text-black dark:text-white">Projects</div>
            <div className="mt-1 text-sm text-black/60 dark:text-white/60">
              Search and filter — everything here links to an NDA-safe case study (and public pages where available).
            </div>
          </div>

          <button
            onClick={clearFilters}
            className="self-start rounded-full border border-black/10 px-3 py-2 text-sm text-black/80 transition hover:bg-black/[0.03]
                       dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
          >
            Clear
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects…"
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-black outline-none
                       focus:border-black/20 dark:border-white/15 dark:bg-black dark:text-white dark:focus:border-white/25"
          />

          <div className="text-sm text-black/60 dark:text-white/60">
            Showing <span className="font-semibold text-black dark:text-white">{filtered.length}</span>
            {" "}of{" "}
            <span className="font-semibold text-black dark:text-white">{projects.length}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {allTags.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={[
                  "rounded-full border px-3 py-1 text-xs transition",
                  active
                    ? "border-transparent bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))]"
                    : "border-black/10 bg-white text-black/70 hover:bg-black/[0.03] dark:border-white/15 dark:bg-black dark:text-white/70 dark:hover:bg-white/[0.06]",
                ].join(" ")}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {selectedTags.length ? (
          <div className="mt-3 text-xs text-black/60 dark:text-white/60">
            Active filters:{" "}
            <span className="text-black dark:text-white">{selectedTags.join(", ")}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}