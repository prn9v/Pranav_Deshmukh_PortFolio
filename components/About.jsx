"use client";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-3 font-mono text-sm text-accent"
      >
        01 — about
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="editor-frame overflow-hidden rounded-xl"
      >
        <div className="win-dots border-b border-border px-5 py-3">
          <span className="red" />
          <span className="yellow" />
          <span className="green" />
          <span className="ml-2 font-mono text-xs text-ink-muted">whoami.sh</span>
        </div>
        <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="font-mono text-sm leading-relaxed text-ink-muted">
              <span className="text-accent">$</span> A Computer Science undergrad at{" "}
              <span className="text-ink">{profile.college}</span>, currently
              holding a <span className="text-accent">{profile.cgpa}/10 CGPA</span>.
            </p>
            <p className="mt-4 leading-relaxed text-ink">
              I like taking a hard architecture problem apart — a payment
              ledger that can&apos;t double-spend, a chatbot that can&apos;t
              hallucinate — and building the boring, disciplined
              infrastructure underneath that makes the interesting part
              possible: service discovery, circuit breakers, event queues,
              vector retrieval.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Outside of shipping code, I lead the GFG RBU technical chapter —
              mentoring juniors, running GenAI & GitHub sessions, and
              organizing a hackathon that pulled in 1,500+ participants.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-4 border-t border-border pt-6 md:col-span-2 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <Stat label="CGPA" value={`${profile.cgpa} / 10`} />
            <Stat label="LeetCode Solved" value={profile.leetcode} />
            <Stat label="Location" value={profile.location} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">{label}</p>
      <p className="font-display text-xl font-semibold text-ink">{value}</p>
    </div>
  );
}
