"use client";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { BrowserPreview } from "./BrowserPreview";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-3 font-mono text-sm text-accent">03 — projects/</p>
      <h2 className="mb-2 font-display text-3xl font-bold text-ink sm:text-4xl">
        Things I&apos;ve Shipped
      </h2>
      <p className="mb-14 max-w-xl text-ink-muted">
        Six real, deployed builds — not tutorials. Difficulty stars reflect
        architectural complexity, not polish.
      </p>

      <div className="flex flex-col gap-20">
        {projects.map((project, i) => {
          const isEven = i % 2 === 0;
          return (
            <div
              key={project.id}
              className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8"
            >
              {/* Card */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55 }}
                className={isEven ? "md:order-1" : "md:order-2"}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>

              {/* Live preview screen */}
              <motion.div
                initial={{ opacity: 0, x: isEven ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className={isEven ? "md:order-2" : "md:order-1"}
              >
                <BrowserPreview
                  url={project.links.frontendDeploy}
                  name={project.name}
                />
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}