"use client";
import { motion } from "framer-motion";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="overflow-hidden bg-pop py-20 text-ink transition-colors duration-700 sm:py-28">
      <div className="mx-auto max-w-wide px-5 sm:px-8">
        <h2 className="text-section font-extrabold">
          Experience <span className="block font-extralight">&amp; leadership</span>
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2" style={{ perspective: 1400 }}>
          {experience.map((item, i) => (
            <motion.article
              key={item.role}
              initial={{ rotateY: i % 2 ? -24 : 24, y: 50 }}
              whileInView={{ rotateY: 0, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 60, damping: 13 }}
              className="rounded-[28px] bg-white p-7 sm:p-10"
            >
              <p className="font-mono text-sm font-semibold">{item.period}</p>
              <h3 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{item.role}</h3>
              <p className="mt-2 text-lg font-light">
                {item.org}, {item.location}
              </p>
              <ul className="mt-6 list-disc space-y-3 border-t border-ink/20 pl-5 pt-6 leading-relaxed">
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
