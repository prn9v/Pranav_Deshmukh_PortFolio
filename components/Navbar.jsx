"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "about.md" },
  { href: "#skills", label: "skills.json" },
  { href: "#projects", label: "projects/" },
  { href: "#experience", label: "experience.log" },
  { href: "#contact", label: "contact.sh" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="win-dots flex items-center focus-ring">
          <span className="red" />
          <span className="yellow" />
          <span className="green" />
          <span className="ml-3 font-mono text-sm text-ink-muted">pranav@portfolio ~</span>
        </a>
        <ul className="hidden gap-6 font-mono text-sm text-ink-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="focus-ring transition-colors hover:text-accent">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="focus-ring hidden rounded-md border border-accent/60 px-4 py-1.5 font-mono text-sm text-accent transition-colors hover:bg-accent hover:text-bg md:inline-block"
        >
          ./hire_me
        </a>
      </nav>
    </motion.header>
  );
}
