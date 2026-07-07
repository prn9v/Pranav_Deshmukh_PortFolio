"use client";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-3 font-mono text-sm text-accent">02 — skills.json</p>
      <h2 className="mb-10 font-display text-4xl font-bold text-ink sm:text-4xl">
        Tech Stack
      </h2>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(([category, items], i) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="editor-frame rounded-xl p-5"
          >
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-faint">
              {category}
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-bg-elevated px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
