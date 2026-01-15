"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TagFilter } from "@/components/TagFilter";
import type { Project } from "@/content/projects";

export default function ProjectsClient({
  projects,
  allTags,
}: {
  projects: Project[];
  allTags: string[];
}) {
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    if (selected.length === 0) return projects;
    const set = new Set(selected);
    return projects.filter((p) => p.tags?.some((t) => set.has(t)));
  }, [projects, selected]);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Projects</h1>
      </div>

      <div className="mt-6">
        <TagFilter allTags={allTags} selected={selected} onChange={setSelected} />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {filtered.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className="rounded-2xl border border-black/10 p-5 hover:bg-black/[0.03]
                       dark:border-white/10 dark:hover:bg-white/[0.06]"
          >
            <div className="text-sm opacity-60">{p.kind}</div>
            <div className="mt-1 text-lg font-semibold">{p.title}</div>
            <div className="mt-2 text-sm opacity-80">{p.summary}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}