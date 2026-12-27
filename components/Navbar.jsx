"use client";
import { useState } from "react";
import { Menu, Palette, X } from "lucide-react";
import { profile } from "@/lib/data";
import { useSite } from "./SiteProvider";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { colorway, nextColorway } = useSite();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav aria-label="Main" className="mx-auto max-w-wide rounded-2xl bg-white text-ink shadow-nav">
        <div className="flex h-14 items-center justify-between gap-3 pl-5 pr-2">
          <a href="#hero" className="focus-ring text-lg font-extrabold tracking-tight">
            Pranav <span className="font-extralight">Deshmukh</span>
          </a>
          <ul className="hidden gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="focus-ring block rounded-xl px-4 py-2 transition-colors hover:bg-ink hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={nextColorway}
              aria-label={`Change colours. Now ${colorway.name}`}
              title="Change colours"
              className="focus-ring grid h-10 w-10 place-items-center rounded-xl bg-pop transition-transform hover:rotate-12"
            >
              <Palette size={19} />
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="focus-ring hidden h-10 items-center rounded-xl bg-main px-5 font-semibold text-white transition-colors hover:bg-ink sm:flex"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="focus-ring grid h-10 w-10 place-items-center rounded-xl md:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <ul id="mobile-menu" className="border-t border-ink/10 p-2 md:hidden">
            {[...links, { href: "#contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="focus-ring block rounded-xl px-4 py-3 text-xl font-bold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
