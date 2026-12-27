"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, FileText, Github } from "lucide-react";
import { projects } from "@/lib/data";
import { Tilt } from "./Tilt";

const skins = [
  { card: "bg-pop text-ink", line: "border-ink/25", primary: "bg-ink text-white" },
  { card: "bg-ink text-white", line: "border-white/30", primary: "bg-pop text-ink" },
  { card: "bg-main text-white", line: "border-white/40", primary: "bg-white text-ink" },
  { card: "bg-hot text-ink", line: "border-ink/30", primary: "bg-ink text-white" },
];

function ProjectLinks({ links, skin }) {
  const rest = [
    [links.backendDeploy, "API docs", FileText],
    [links.frontendRepo, "Frontend code", Github],
    [links.backendRepo, links.frontendRepo ? "Backend code" : "GitHub", Github],
    [links.extensionRepo, "Extension code", Github],
  ].filter(([href]) => href);

  return (
    <div className="mt-7 flex flex-wrap gap-2.5">
      <a href={links.frontendDeploy} target="_blank" rel="noreferrer" className={`btn ${skin.primary}`}>
        Live demo <ArrowUpRight size={18} />
      </a>
      {rest.map(([href, label, Icon]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className={`btn border ${skin.line}`}>
          <Icon size={17} /> {label}
        </a>
      ))}
    </div>
  );
}

function ProjectPanel({ project, index, total, progress }) {
  const reduced = useReducedMotion();
  const skin = skins[index % skins.length];
  const last = index === total - 1;
  // Each panel tips back as the next one slides over it.
  const range = [index / total, (index + 1) / total];
  const rotateX = useTransform(progress, range, reduced || last ? [0, 0] : [0, -14]);
  const scale = useTransform(progress, range, reduced || last ? [1, 1] : [1, 0.88]);
  const { name, tag, description, highlights, stack, links, image, difficulty } = project;

  return (
    <li className="project-panel" style={{ perspective: 1600 }}>
      <motion.article
        style={{ rotateX, scale, transformOrigin: "50% 0%" }}
        className={`grid grid-cols-1 items-center gap-10 rounded-[32px] p-6 transition-colors duration-700 sm:p-10 lg:min-h-[640px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:p-12 ${skin.card}`}
      >
        <div>
          <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <span className="font-semibold">{tag}</span>
            <span className="flex items-center gap-1" role="img" aria-label={`Complexity ${difficulty} out of 5`} title="Architectural complexity">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={`h-3 w-3 rounded-[4px] border-2 border-current ${i < difficulty ? "bg-current" : ""}`} />
              ))}
            </span>
          </p>
          <h3 className="mt-2 text-project font-extrabold">{name}</h3>
          <p className="mt-4 leading-relaxed">{description}</p>
          <ul className={`mt-5 list-disc space-y-2.5 border-t pl-5 pt-5 text-[15px] leading-normal ${skin.line}`}>
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-[13px] font-semibold leading-relaxed">{stack.join(" / ")}</p>
          <ProjectLinks links={links} skin={skin} />
        </div>

        <Tilt rest={[6, -16]} amount={10} className="order-first lg:order-none">
          <a href={links.frontendDeploy} target="_blank" rel="noreferrer" aria-label={`Open the ${name} live demo`} className="focus-ring block rounded-2xl">
            <span className="browser-slab block overflow-hidden rounded-2xl bg-white">
              <span className="flex h-8 items-center px-4 font-mono text-[13px] text-ink">
                <span className="truncate">{links.frontendDeploy.replace(/^https:\/\/|\/$/g, "")}</span>
              </span>
              <Image src={image} alt={`${name} home page`} width={1440} height={900} sizes="(min-width: 1024px) 560px, 90vw" className="w-full" />
            </span>
          </a>
        </Tilt>
      </motion.article>
    </li>
  );
}

export function Projects() {
  const list = useRef(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 88px", "end 88px"] });

  return (
    <section id="projects" className="bg-white py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-wide px-3 sm:px-8">
        <h2 className="px-2 text-section font-extrabold sm:px-0">
          {projects.length} builds. <span className="block font-extralight">All live, all real.</span>
        </h2>
        <ul ref={list} className="mt-12 space-y-6 sm:space-y-10">
          {projects.map((project, i) => (
            <ProjectPanel key={project.id} project={project} index={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </ul>
      </div>
    </section>
  );
}
