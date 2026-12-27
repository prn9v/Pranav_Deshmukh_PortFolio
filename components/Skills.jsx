"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { experience, projects, skills } from "@/lib/data";
import { useSite } from "./SiteProvider";

const usedIn = (skill) =>
  [
    ...projects.map((p) => ({ name: p.name, tech: [...p.stack, ...(p.uses ?? [])] })),
    ...experience.map((e) => ({ name: e.org, tech: e.uses ?? [] })),
  ]
    .filter((item) => item.tech.includes(skill))
    .map((item) => item.name);

const tones = ["keycap-pop", "", "keycap-hot"];

export function Skills() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { keySound } = useSite();
  const [selected, setSelected] = useState("Redis");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [42, 0]);
  const places = usedIn(selected);

  return (
    <section id="skills" className="overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-wide px-5 sm:px-8">
        <h2 className="text-section font-extrabold">
          Press a skill. <span className="block font-extralight">See where I used it.</span>
        </h2>

        <div ref={ref} className="mt-12" style={{ perspective: 1400 }}>
          <motion.div style={{ rotateX, transformOrigin: "50% 100%" }} className="rounded-[28px] bg-white p-3 text-ink sm:p-5">
            <p aria-live="polite" className="rounded-2xl bg-ink px-5 py-5 font-mono text-base text-pop sm:px-7 sm:text-xl">
              <span className="font-extrabold">{selected}</span>
              <span className="font-light">
                {places.length ? ` → ${places.join(", ")}` : " → in my toolkit, not in a project listed here"}
              </span>
            </p>

            <div className="grid gap-x-10 gap-y-7 p-3 pt-7 sm:p-5 sm:pt-8 lg:grid-cols-2">
              {Object.entries(skills).map(([category, items], row) => (
                <div key={category}>
                  <h3 className="mb-3 text-lg font-bold">{category}</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {items.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={selected === item}
                        onClick={() => {
                          setSelected(item);
                          keySound();
                        }}
                        className={`keycap focus-ring font-mono text-sm font-semibold ${tones[row % 3]}`}
                      >
                        <span className="keycap-face px-3.5 py-2.5">{item}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
