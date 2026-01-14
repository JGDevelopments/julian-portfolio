import Link from "next/link";
import { Project } from "@/content/projects";

export function ProjectCard({ p }: { p: Project }) {
  const badge =
    p.evidence.tier === "public" ? "Live" : p.evidence.tier === "internal" ? "Internal" : "On request";

  return (
    <Link
      href={`/projects/${p.slug}`}
    className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:bg-white/[0.06] hover:border-white/20"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm opacity-70">{p.org}{p.suite ? ` • ${p.suite}` : ""}</div>
          <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm opacity-80">{p.summary}</p>
        </div>
        <div className="rounded-full border px-3 py-1 text-xs opacity-80">{badge}</div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {p.tags.slice(0, 5).map((t) => (
          <span key={t} className="rounded-full border px-2 py-0.5 text-xs opacity-80">
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}