// src/app/verizon/page.tsx
import Link from "next/link";
import { projects } from "@/content/projects";

function Badge({ tier }: { tier: "public" | "internal" | "request" }) {
  const label = tier === "public" ? "Live" : tier === "internal" ? "Internal" : "On request";
  return (
    <span className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70 dark:border-white/15 dark:text-white/70">
      {label}
    </span>
  );
}

export default function VerizonSuitePage() {
  const suite = projects.filter((p) => p.suite === "Verizon Sensor Platform Suite");

  return (
    <div style={{ ["--vz-accent" as any]: "0 85% 55%" }}>
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-semibold text-black dark:text-white">
          Verizon Sensor Platform Suite
        </h1>

        <p className="mt-2 max-w-3xl text-black/70 dark:text-white/70">
          A connected set of platforms and tools spanning sensor onboarding/configuration, guided selection,
          and analytics dashboards. Public links are provided where available; internal work is presented as
          NDA-safe case studies.
        </p>

        <div className="mt-6 rounded-2xl border border-black/10 bg-black/[0.03] p-5 dark:border-white/10 dark:bg-white/[0.03]">          <div className="text-sm font-semibold text-black dark:text-white">My contributions across the suite</div>
          <ul className="mt-3 grid gap-2 text-sm text-black/70 dark:text-white/70 md:grid-cols-2">
            <li>Dashboard UX + information architecture for data-heavy screens</li>
            <li>Reliable UI state patterns (filters, loading/error/empty, navigation)</li>
            <li>Performance tuning for complex rendering paths</li>
            <li>Reusable components to standardize behavior and reduce regressions</li>
            <li>Guardrails + validation patterns for internal tooling workflows</li>
            <li>Delivery discipline: consistency, maintainability, and clarity</li>
          </ul>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {suite.map((p) => {
            const isPublic = p.evidence.tier === "public" && p.evidence.liveUrl;

            return (
              <div
                key={p.slug}
                className="mt-6 rounded-2xl border border-black/10 bg-black/[0.03] p-5 dark:border-white/10 dark:bg-white/[0.03]"              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm text-black/60 dark:text-white/60">
                      {p.kind.replace("-", " ")}
                    </div>
                    <div className="mt-1 text-lg font-semibold text-black dark:text-white">{p.title}</div>
                    <div className="mt-2 text-sm text-black/70 dark:text-white/70">{p.summary}</div>
                  </div>
                  <Badge tier={p.evidence.tier} />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="rounded-full border border-black/10 px-4 py-2 text-sm text-black/80 transition hover:bg-black/[0.03]
                               dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
                  >
                    Case study
                  </Link>

                  {isPublic ? (
                    <a
                      href={p.evidence.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[hsl(var(--vz-accent))] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
                    >
                      View live
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}