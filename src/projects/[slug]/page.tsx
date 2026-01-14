import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/content/projects";
import { SectionCard } from "@/components/SectionCard";
import { Pills } from "@/components/Pills";

function EvidenceBadge({ tier }: { tier: "public" | "internal" | "request" }) {
  const label = tier === "public" ? "Public" : tier === "internal" ? "Internal" : "On request";
  return (
    <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs text-black/70
                     dark:border-white/15 dark:bg-black dark:text-white/70">
      {label}
    </span>
  );
}

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return notFound();

  const isPublic = p.evidence.tier === "public" && p.evidence.liveUrl;

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-black/60 dark:text-white/60">
          {p.org}{p.suite ? ` • ${p.suite}` : ""} • {p.kind.replace("-", " ")}
        </div>
        <EvidenceBadge tier={p.evidence.tier} />
      </div>

      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{p.title}</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-black/70 dark:text-white/70">
        {p.summary}
      </p>

      <div className="mt-6">
        <Pills items={p.tags} />
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="rounded-full border border-black/10 px-5 py-2 text-sm text-black/80 transition hover:bg-black/[0.03]
                     dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
        >
          ← Back to projects
        </Link>

        {isPublic ? (
          <a
            href={p.evidence.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[hsl(var(--accent))] px-5 py-2 text-sm font-medium text-white transition hover:opacity-90
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent))] focus-visible:ring-offset-2
                       focus-visible:ring-offset-white dark:focus-visible:ring-offset-black"
          >
            View live
          </a>
        ) : (
          <span className="rounded-full border border-black/10 px-5 py-2 text-sm text-black/50
                           dark:border-white/15 dark:text-white/50">
            Internal system (NDA-safe writeup)
          </span>
        )}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <SectionCard title="Evidence">
          <ul className="list-disc pl-5">
            {(p.evidence.notes ?? []).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>

          {p.evidence.docs?.length ? (
            <>
              <div className="mt-4 text-xs font-semibold text-black/60 dark:text-white/60">
                Links
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.evidence.docs.map((d) => (
                  <a
                    key={d.url}
                    href={d.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70 hover:bg-black/[0.03]
                               dark:border-white/15 dark:text-white/70 dark:hover:bg-white/[0.06]"
                  >
                    {d.label} →
                  </a>
                ))}
              </div>
            </>
          ) : null}
        </SectionCard>

        <SectionCard title="Role">
          <ul className="list-disc pl-5">
            {p.role.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <div className="mt-4 text-xs font-semibold text-black/60 dark:text-white/60">Tech</div>
          <div className="mt-2">
            <Pills items={p.tech} />
          </div>
        </SectionCard>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <SectionCard title="Impact">
          <ul className="list-disc pl-5">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Constraints (NDA-safe)">
          <ul className="list-disc pl-5">
            {p.constraints.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="mt-4 grid gap-4">
        <SectionCard title="Problem">
          <p>{p.story.problem}</p>
        </SectionCard>

        <SectionCard title="Approach">
          <ul className="list-disc pl-5">
            {p.story.approach.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </SectionCard>

        <div className="grid gap-4 md:grid-cols-2">
          <SectionCard title="Outcomes">
            <ul className="list-disc pl-5">
              {p.story.outcome.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Next">
            <ul className="list-disc pl-5">
              {p.story.next.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </SectionCard>
        </div>

        {p.systemPatterns?.length ? (
          <SectionCard title="System patterns">
            <div className="grid gap-5 md:grid-cols-2">
              {p.systemPatterns.map((g) => (
                <div key={g.label}>
                  <div className="text-xs font-semibold text-black/60 dark:text-white/60">
                    {g.label}
                  </div>
                  <ul className="mt-2 list-disc pl-5">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SectionCard>
        ) : null}
      </div>
    </main>
  );
}