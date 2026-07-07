"use client";
import { motion } from "framer-motion";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
      <p className="mb-3 font-mono text-sm text-accent">04 — experience.log</p>
      <h2 className="mb-10 font-display text-3xl font-bold text-ink sm:text-4xl">
        Experience &amp; Leadership
      </h2>

      <div className="relative space-y-8 border-l border-border pl-8">
        {experience.map((item, i) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <span className="absolute -left-[41px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
            <p className="font-mono text-xs text-ink-faint">{item.period}</p>
            <h3 className="font-display text-xl font-semibold text-ink">{item.role}</h3>
            <p className="mb-3 text-sm text-accent">
              {item.org} · {item.location}
            </p>
            <ul className="space-y-1.5">
              {item.points.map((p) => (
                <li key={p} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-1 text-accent">▸</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
