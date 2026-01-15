import Link from "next/link";

function Tile({
  title,
  desc,
  href,
  kicker,
}: {
  title: string;
  desc: string;
  href: string;
  kicker: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border border-black/10 bg-white p-6 transition hover:bg-black/[0.03]
                 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
    >
      <div className="text-xs uppercase tracking-wide opacity-60">{kicker}</div>
      <div className="mt-2 text-xl font-semibold">{title}</div>
      <p className="mt-2 text-sm opacity-80">{desc}</p>
      <div className="mt-4 text-sm underline opacity-80">Open →</div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <div className="max-w-2xl">
        <div className="text-sm opacity-70">Full-Stack Developer • React • AWS • TypeScript</div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          I build clean, data-driven UIs that behave like products.
        </h1>
        <p className="mt-4 text-base opacity-80">
          Case studies focused on system thinking: performance, UX clarity, and reliable state in complex dashboards.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/verizon"
            className="rounded-full border border-[hsl(var(--accent))] bg-[hsl(var(--accent))] px-5 py-2 text-sm font-medium text-[hsl(var(--accent-foreground))] transition hover:opacity-90"
          >
            Verizon Platform Suite
          </Link>
          <Link
            href="/projects"
            className="rounded-full border border-[hsl(var(--accent)/0.25)] bg-[hsl(var(--accent)/0.10)] px-5 py-2 text-sm font-medium text-[hsl(var(--accent))] transition hover:bg-[hsl(var(--accent)/0.14)]"
          >
            All Projects
          </Link>
        </div>

        <p className="mt-5 text-sm text-black/60 dark:text-white/60">
          Recent work includes Verizon ThingSpace platforms (public links + NDA-safe case studies).
        </p>
        </div>


      <section className="mt-12 grid gap-4 md:grid-cols-3">
        <Tile
          kicker="Featured"
          title="Verizon Sensor Platform Suite"
          desc="Four connected platforms/tools. Two public proof points + two NDA-safe internal case studies."
          href="/verizon"
        />
        <Tile
          kicker="Flagship"
          title="HomeSense (Personal)"
          desc="IoT sensing + cloud + dashboarding — built end-to-end with an engineer’s obsession for clean systems."
          href="/projects"
        />
        <Tile
          kicker="Story"
          title="Projects Index"
          desc="Filter by Verizon/AWS/React/Data Viz/Internal Tooling and dive into case studies."
          href="/projects"
        />
      </section>

      <section
        id="contact"
        className="mt-16 rounded-2xl border border-black/10 bg-black/[0.02] p-8
                   dark:border-white/10 dark:bg-white/[0.03]"
      >
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="mt-2 text-black/70 dark:text-white/70">Reach me here:</p>

        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <a
            className="rounded-full border border-black/10 px-4 py-2 text-black/80 transition hover:bg-black/[0.03]
                       dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
            href="mailto:jgdevelops23@gmail.com"
          >
            Email
          </a>
          <a
            className="rounded-full border border-black/10 px-4 py-2 text-black/80 transition hover:bg-black/[0.03]
                       dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
            href="https://www.linkedin.com/in/jgdevelopments/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="rounded-full border border-black/10 px-4 py-2 text-black/80 transition hover:bg-black/[0.03]
                       dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
            href="https://github.com/JGDevelopments"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="rounded-full border border-black/10 px-4 py-2 text-black/80 transition hover:bg-black/[0.03]
                       dark:border-white/15 dark:text-white/80 dark:hover:bg-white/[0.06]"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume (PDF)
          </a>
        </div>

        <p className="mt-4 text-sm text-black/60 dark:text-white/60">
          Open to: Frontend / Full-stack roles (React + TypeScript + AWS), especially data-heavy product UIs.
        </p>
      </section>
    </main>
  );
}
