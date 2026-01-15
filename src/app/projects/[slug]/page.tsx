// src/app/projects/[slug]/page.tsx
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects, type Project } from "@/content/projects";

function EvidenceBadge({ tier }: { tier: Project["evidence"]["tier"] }) {
  const label = tier === "public" ? "Live" : tier === "internal" ? "Internal" : "On request";
  return (
    <span className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70 dark:border-white/15 dark:text-white/70">
      {label}
    </span>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold text-black dark:text-white">{title}</h2>
      <div className="mt-3 text-sm leading-6 text-black/75 dark:text-white/75">{children}</div>
    </section>
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  const isPublic = project.evidence.tier === "public" && !!project.evidence.liveUrl;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/projects"
          className="text-sm underline underline-offset-4 opacity-80 hover:opacity-100"
        >
          ← All projects
        </Link>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70 dark:border-white/15 dark:text-white/70">
            {project.kind.replace("-", " ")}
          </span>
          <EvidenceBadge tier={project.evidence.tier} />
        </div>
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-black dark:text-white">
        {project.title}
      </h1>

      <p className="mt-2 max-w-3xl text-sm text-black/70 dark:text-white/70">
        {project.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70 dark:border-white/15 dark:text-white/70"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {isPublic ? (
          <a
            href={project.evidence.liveUrl!}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[hsl(var(--accent))] px-4 py-2 text-sm font-medium text-[hsl(var(--accent-foreground))] transition hover:opacity-90"
          >
            View live
          </a>
        ) : null}

        {project.evidence.tier !== "public" ? (
          <a
            href="mailto:jgdevelops23@gmail.com?subject=Case%20study%20request"
            className="rounded-full border border-black/10 px-4 py-2 text-sm text-black/80 transition hover:bg-black/[0.03]
                       dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
          >
            Request details
          </a>
        ) : null}
      </div>

      {project.caseStudy?.context ? (
        <Section title="Context">{project.caseStudy.context}</Section>
      ) : null}

      {project.caseStudy?.responsibilities?.length ? (
        <Section title="Responsibilities">
          <ul className="list-disc pl-5">
            {project.caseStudy.responsibilities.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {project.caseStudy?.problems?.length ? (
        <Section title="Notable challenges">
          <ul className="list-disc pl-5">
            {project.caseStudy.problems.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {project.caseStudy?.approach?.length ? (
        <Section title="Approach">
          <ul className="list-disc pl-5">
            {project.caseStudy.approach.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {project.caseStudy?.results?.length ? (
        <Section title="Impact">
          <ul className="list-disc pl-5">
            {project.caseStudy.results.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {project.highlights?.length ? (
        <Section title="Highlights">
          <div className="grid gap-3 md:grid-cols-2">
            {project.highlights.map((h) => (
              <div
                key={h}
                className="rounded-2xl border border-black/10 bg-black/[0.02] p-4 text-sm text-black/75
                           dark:border-white/10 dark:bg-white/[0.03] dark:text-white/75"
              >
                {h}
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {project.caseStudy?.whatILearned ? (
        <Section title="What I learned">{project.caseStudy.whatILearned}</Section>
      ) : null}
    </main>
  );
}

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}
