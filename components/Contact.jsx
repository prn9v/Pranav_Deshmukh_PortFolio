"use client";
import { useState } from "react";
import { Check, Code2, Copy, CornerDownLeft, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";
import { useSite } from "./SiteProvider";

const socials = [
  { href: profile.links.github, label: "GitHub", Icon: Github },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: profile.links.codolio, label: "Codolio", Icon: Code2 },
];

export function Contact() {
  const { keySound } = useSite();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied: the address is visible and selectable.
    }
  };

  return (
    <section id="contact" className="overflow-hidden bg-main pt-20 text-white transition-colors duration-700 sm:pt-28">
      <div className="mx-auto grid max-w-wide items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-hero font-extrabold">
            Let&apos;s build <span className="block font-extralight">something.</span>
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">
            Open to SDE roles and internship opportunities. Reach out, I reply fast.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="break-all font-mono text-base font-semibold sm:text-xl">{profile.email}</span>
            <button type="button" onClick={copy} className="btn bg-white text-ink">
              {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="flex justify-center" style={{ perspective: 900 }}>
          <a href={`mailto:${profile.email}`} onPointerDown={keySound} className="keycap keycap-pop keycap-giant focus-ring">
            <span className="keycap-face flex h-52 w-64 flex-col justify-between p-6 sm:h-64 sm:w-80 sm:p-8">
              <CornerDownLeft size={64} strokeWidth={2.5} />
              <span className="text-4xl font-extrabold sm:text-5xl">Email me</span>
            </span>
          </a>
        </div>
      </div>

      <footer className="mx-auto mt-20 flex max-w-wide flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/40 px-5 py-6 sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex flex-wrap gap-2">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noreferrer" className="focus-ring flex min-h-11 items-center gap-2 rounded-xl px-3 underline-offset-4 hover:underline">
                <Icon size={18} /> {label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
