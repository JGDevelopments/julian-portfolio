// src/app/verizon/page.tsx
import Link from "next/link";
import { projects } from "@/content/projects";

function Badge({ tier }: { tier: "public" | "internal" | "request" }) {
  const label = tier === "public" ? "Live" : tier === "internal" ? "Internal" : "On request";
  return (
    <span className="rounded-full border px-3 py-1 text-xs opacity-80">{label}</span>
  );
}

export default function VerizonSuitePage() {
  const suite = projects.filter((p) => p.suite === "Verizon Sensor Platform Suite");

  return (
    <div style={{ ["--accent" as any]: "0 85% 55%" }}>

    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Verizon Sensor Platform Suite</h1>
      <p className="mt-2 max-w-3xl opacity-80">
        A connected set of platforms and tools spanning sensor onboarding/configuration, guided selection,
        and analytics dashboards. Public links are provided where available; internal work is presented as NDA-safe case studies.
      </p>

<div className="mt-6 rounded-2xl border border-[hsl(var(--accent-background))] bg-white/[0.03] p-5">
  <div className="text-sm font-semibold">My contributions across the suite</div>
  <ul className="mt-3 grid gap-2 text-sm text-[hsl(var(--accent-background))] opacity-75 md:grid-cols-2">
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
            <div key={p.slug} className="rounded-2xl border p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm opacity-70">{p.kind.replace("-", " ")}</div>
                  <div className="mt-1 text-lg font-semibold">{p.title}</div>
                  <div className="mt-2 text-sm opacity-80">{p.summary}</div>
                </div>
                <Badge tier={p.evidence.tier} />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/projects/${p.slug}`}
                  className="rounded-full border px-4 py-2 text-sm transition hover:bg-black/5"
                >
                  Case study
                </Link>

                {isPublic ? (
                  <a
                    href={p.evidence.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-black px-4 py-2 text-sm text-white transition hover:opacity-90"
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
    ,</div>
  );
}