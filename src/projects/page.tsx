"use client";

import { useMemo, useState } from "react";
import { projects } from "@/content/projects";
import { ALL_TAGS } from "@/lib/tags";
import { TagFilter } from "@/components/TagFilter";
import { ProjectCard } from "@/components/ProjectCard";

export default function ProjectsPage() {
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    if (selected.length === 0) return projects;
    return projects.filter((p) => selected.every((t) => p.tags.includes(t)));
  }, [selected]);

  const verizon = filtered.filter((p) => p.org === "Verizon");
  const personal = filtered.filter((p) => p.org !== "Verizon");

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Projects</h1>
      <p className="mt-2 opacity-80">
        Case studies that emphasize shipped systems, not just screenshots.
      </p>

      <div className="mt-8">
        <TagFilter allTags={ALL_TAGS} onChange={setSelected} />
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Verizon: Platform Work</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {verizon.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Independent / Personal</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {personal.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </main>
  );
}