"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";

export function ProjectCard({ project, index }) {
  const {
    name,
    tag,
    difficulty,
    description,
    highlights,
    stack,
    links,
  } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
      className="editor-frame flex flex-col rounded-xl p-6"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">{tag}</p>
          <h3 className="font-display text-2xl font-bold text-ink">{name}</h3>
        </div>
        <div className="flex shrink-0 gap-0.5 pt-1" aria-label={`Difficulty ${difficulty} of 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < difficulty ? "fill-accent text-accent" : "text-border"}
            />
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-ink-muted">{description}</p>

      <ul className="mb-4 space-y-2">
        {highlights.map((h) => (
          <li key={h} className="flex gap-2 text-sm leading-relaxed text-ink">
            <span className="mt-1 text-accent">▸</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mb-5 mt-auto flex flex-wrap gap-2">
        {stack.map((s) => (
          <span
            key={s}
            className="rounded border border-border bg-bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink-muted"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 border-t border-border pt-4 font-mono text-xs">
        {links.frontendDeploy && (
          <a
            href={links.frontendDeploy}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-accent"
          >
            <ExternalLink size={13} /> Live
          </a>
        )}
        {links.backendDeploy && (
          <a
            href={links.backendDeploy}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-accent"
          >
            <ExternalLink size={13} /> API Docs
          </a>
        )}
        {links.frontendRepo && (
          <a
            href={links.frontendRepo}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-accent"
          >
            <Github size={13} /> Frontend
          </a>
        )}
        {links.backendRepo && (
          <a
            href={links.backendRepo}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-accent"
          >
            <Github size={13} /> {links.frontendRepo ? "Backend" : "Repo"}
          </a>
        )}
        {links.extensionRepo && (
          <a
            href={links.extensionRepo}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-accent"
          >
            <Github size={13} /> Extension
          </a>
        )}
      </div>
    </motion.div>
  );
}
