import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/content/projects";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6
                        dark:border-white/10 dark:bg-white/[0.03]">
      <h2 className="text-sm font-semibold text-black dark:text-white">{title}</h2>
      <div className="mt-4 text-sm leading-relaxed text-black/70 dark:text-white/70">
        {children}
      </div>
    </section>
  );
}

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
  const p = getProjectBySlug(params.slug);
  if (!p) return notFound();

  return (
    <main className="mx-auto max-w-4xl px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-black/60 dark:text-white/60">
          {p.org}{p.suite ? ` • ${p.suite}` : ""} • {p.kind.replace("-", " ")}
        </div>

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
        ) : (
          <span className="rounded-full border border-black/10 bg-white px-3 py-2 text-sm text-black/70
                           dark:border-white/15 dark:bg-black dark:text-white/70">
            NDA-safe case study
          </span>
        )}
      </div>

      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-black dark:text-white">
        {p.title}
      </h1>
      <p className="mt-4 text-base text-black/70 dark:text-white/70">{p.summary}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="rounded-full border border-black/10 px-3 py-2 text-sm text-black/80 transition hover:bg-black/[0.03]
                     dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
        >
          ← Back to projects
        </Link>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Section title="Role">
          <ul className="list-disc pl-5">
            {p.role.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        <Section title="Highlights">
          <ul className="list-disc pl-5">
            {p.highlights.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Section title="Constraints (NDA-safe)">
          <ul className="list-disc pl-5">
            {p.constraints.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        <Section title="Tech">
          <ul className="list-disc pl-5">
            {p.tech.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="mt-4 grid gap-4">
        <Section title="Problem">{p.story.problem}</Section>

        <Section title="Approach">
          <ul className="list-disc pl-5">
            {p.story.approach.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>

        <div className="grid gap-4 md:grid-cols-2">
          <Section title="Outcome">
            <ul className="list-disc pl-5">
              {p.story.outcome.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Section>

          <Section title="Next">
            <ul className="list-disc pl-5">
              {p.story.next.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Section>
        </div>

        {p.systemPatterns?.length ? (
          <Section title="System patterns">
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
          </Section>
        ) : null}
      </div>
    </main>
  );
}