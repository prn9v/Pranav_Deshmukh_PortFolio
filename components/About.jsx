"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { Tilt } from "./Tilt";

const stats = [
  { value: profile.cgpa, label: "CGPA out of 10" },
  { value: profile.leetcode, label: "LeetCode problems solved" },
  { value: "1500+", label: "participants at the hackathon I organized" },
];

export function About() {
  return (
    <section id="about" className="overflow-hidden bg-white py-20 text-ink sm:py-28">
      <div className="mx-auto grid max-w-wide gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <motion.div
          initial={{ rotate: -14, y: -60 }}
          whileInView={{ rotate: -3, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 70, damping: 7 }}
          style={{ transformOrigin: "50% -40%" }}
          className="mx-auto w-full max-w-[340px]"
        >
          <Tilt amount={16}>
            <div className="rounded-[28px] bg-main p-4 text-white shadow-lift transition-colors duration-700">
              <div className="mx-auto mb-4 h-3 w-20 rounded-full bg-white" />
              <Image
                src="/profile.png"
                alt="Pranav Deshmukh, smiling, in a white shirt"
                width={763}
                height={763}
                sizes="340px"
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <p className="mt-4 text-4xl font-extrabold leading-none">Pranav</p>
              <p className="text-4xl font-extralight leading-tight">Deshmukh</p>
              <p className="mt-3 border-t border-white/40 pt-3 font-mono text-sm">{profile.location}</p>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <h2 className="text-section font-extrabold">
            Hard problems, <span className="block font-extralight">boring infrastructure.</span>
          </h2>
          <div className="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed">
            <p>
              I like taking a hard architecture problem apart (a payment ledger that can&apos;t
              double-spend, a chatbot that can&apos;t hallucinate) and building the disciplined
              infrastructure underneath that makes the interesting part possible: service discovery,
              circuit breakers, event queues, vector retrieval.
            </p>
            <p>
              I&apos;m a Computer Science undergrad at {profile.college}. Outside of shipping code, I
              lead the GFG RBU technical chapter, mentoring juniors and running GenAI and GitHub
              sessions.
            </p>
          </div>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[18ch]">{s.label}</dt>
                <dd className="text-6xl font-extrabold tracking-tight text-main transition-colors duration-700">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
