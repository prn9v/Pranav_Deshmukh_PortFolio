"use client";
import { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, Github, Linkedin, Volume2, VolumeX } from "lucide-react";
import { profile } from "@/lib/data";
import { useSite } from "./SiteProvider";

const KeyboardScene = dynamic(() => import("./KeyboardScene"), { ssr: false });

/** Flat keycaps, shown when the browser cannot run WebGL. */
function FlatKeys() {
  return (
    <div className="flex h-full items-center justify-center gap-2 px-4" aria-hidden="true">
      {[..."PRANAV"].map((letter, i) => (
        <span key={i} className={`keycap text-4xl font-extrabold sm:text-6xl ${i % 2 ? "keycap-pop" : ""}`}>
          <span className="keycap-face px-4 py-5 sm:px-7 sm:py-8">{letter}</span>
        </span>
      ))}
    </div>
  );
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <FlatKeys /> : this.props.children;
  }
}

export function Hero() {
  const stage = useRef(null);
  const [visible, setVisible] = useState(true);
  const { sound, toggleSound } = useSite();

  // Stop rendering the 3D scene once it has scrolled away.
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="hero" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-main pt-24 text-white transition-colors duration-700 sm:pt-28">
      <div className="relative z-10 mx-auto grid w-full max-w-wide gap-x-12 gap-y-6 px-5 sm:px-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <h1 className="text-hero font-extrabold">
          Full-stack
          <span className="block font-extralight sm:whitespace-nowrap">&amp; GenAI developer</span>
        </h1>
        <div className="lg:pb-3">
          <p className="max-w-[46ch] text-lg leading-relaxed">
            Hi, I&apos;m {profile.name}. I build production-grade microservices, payment
            infrastructure and AI systems that ship, not just prototypes.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-pop text-ink">
              See projects <ArrowDown size={18} />
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
              <Github size={18} /> GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn bg-white px-3.5 text-ink">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      <div ref={stage} className="relative min-h-[330px] flex-1 sm:min-h-[430px]">
        <div className="absolute inset-x-0 -bottom-16 -top-10" aria-hidden="true">
          <SceneBoundary>
            <KeyboardScene active={visible} />
          </SceneBoundary>
        </div>
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-wide items-center justify-between gap-4 px-5 pb-5 sm:px-8">
        <p className="text-sm sm:text-base">
          <span className="hidden md:inline">Type my name, press a key, or turn the knob.</span>
          <span className="md:hidden">Tap the keys. Turn the knob.</span>
        </p>
        <button type="button" onClick={toggleSound} aria-pressed={sound} className="focus-ring pointer-events-auto flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm sm:text-base">
          {sound ? <Volume2 size={18} /> : <VolumeX size={18} />} Key sounds {sound ? "on" : "off"}
        </button>
      </div>
    </section>
  );
}
