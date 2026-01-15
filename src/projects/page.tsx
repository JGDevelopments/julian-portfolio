import { projects } from "@/content/projects";
import { ProjectsIndex } from "./ProjectsIndex";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <div className="max-w-2xl">
        <div className="text-sm text-black/70 dark:text-white/70">
          Case studies • filters • NDA-safe internals
        </div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-black dark:text-white">
          Projects
        </h1>
        <p className="mt-4 text-base text-black/70 dark:text-white/70">
          A curated set of work focused on data-heavy product UIs, reliability, and performance.
        </p>
      </div>

      <ProjectsIndex projects={projects} />
    </main>
  );
}