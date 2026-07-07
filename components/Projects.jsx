"use client";
import { projects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-3 font-mono text-sm text-accent">03 — projects/</p>
      <h2 className="mb-2 font-display text-4xl font-bold text-ink sm:text-4xl">
        Things I&apos;ve Shipped
      </h2>
      <p className="mb-10 max-w-xl text-ink-muted">
        Six real, deployed builds — not tutorials. Difficulty stars reflect
        architectural complexity, not polish.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
