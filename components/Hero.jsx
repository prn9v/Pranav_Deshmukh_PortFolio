"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";

const LaptopScene = dynamic(() => import("./LaptopScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

const ROLES = [
  "Full-Stack Developer",
  "GenAI / RAG Engineer",
  "Microservices Architect",
  "DSA Practitioner (650+)",
];

function useTyped(words, speed = 55, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 1.6);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTyped(ROLES);

  return (
    <section
      id="hero"
      className="grid-backdrop relative flex min-h-screen w-full items-center overflow-hidden pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-2 md:order-1"
        >
          <p className="mb-3 font-mono text-sm text-accent">console.log(&quot;hello, I&apos;m&quot;)</p>
          <h1 className="glow-text font-display text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <div className="mt-4 h-8 font-mono text-lg text-cool sm:text-xl">
            <span>{typed}</span>
            <span className="animate-blink">▍</span>
          </div>
          <p className="mt-6 max-w-lg text-ink-muted">
            CS undergraduate building production-grade
            microservices, payment infrastructure, and Retrieval-Augmented
            Generation systems that ship — not just prototypes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-bg transition-colors hover:bg-accent-glow"
            >
              View Projects <ArrowDown size={16} />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right: three.js scene (animated terminal-screen laptop) + floating coding illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="relative order-1 h-[340px] w-full sm:h-[420px] md:order-2 md:h-[480px]"
        >
          <LaptopScene />

          <motion.img
            src="https://user-images.githubusercontent.com/74038190/271839856-3b4607a1-1cc6-41f1-926f-892ae880e7a5.gif"
            alt="Animated illustration of a developer coding"
            className="pointer-events-none absolute -bottom-6 -right-2 w-32 rounded-xl border border-border shadow-2xl sm:w-40 md:-right-6 md:w-48"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="focus-ring absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
