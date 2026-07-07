"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Code2 } from "lucide-react";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-28 text-center">
      <p className="mb-3 font-mono text-sm text-accent">05 — contact.sh</p>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glow-text mb-4 font-display text-3xl font-bold text-ink sm:text-5xl"
      >
        Let&apos;s build something.
      </motion.h2>
      <p className="mx-auto mb-10 max-w-md text-ink-muted">
        Open to SDE roles and internship opportunities. Reach out — I reply fast.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-bg transition-colors hover:bg-accent-glow"
        >
          <Mail size={16} /> {profile.email}
        </a>
      </div>

      <div className="mt-8 flex justify-center gap-6">
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="focus-ring text-ink-muted transition-colors hover:text-accent" aria-label="GitHub">
          <Github size={22} />
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="focus-ring text-ink-muted transition-colors hover:text-accent" aria-label="LinkedIn">
          <Linkedin size={22} />
        </a>
        <a href={profile.links.codolio} target="_blank" rel="noreferrer" className="focus-ring text-ink-muted transition-colors hover:text-accent" aria-label="Codolio">
          <Code2 size={22} />
        </a>
      </div>

      <p className="mt-16 font-mono text-xs text-ink-faint">
        Built with Next.js, Three.js, and too much coffee. © {new Date().getFullYear()} {profile.name}.
      </p>
    </section>
  );
}
