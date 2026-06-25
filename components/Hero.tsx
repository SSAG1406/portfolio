"use client";

import PitchContour from "./PitchContour";
import { profile } from "@/lib/profile";
import { ArrowDown, MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-36 md:pt-40">
      <div className="container-tight w-full">
        <p className="eyebrow mb-6">Speech AI · Research · Engineering</p>

        <h1 className="font-display text-[12vw] md:text-[6.4vw] leading-[0.98] text-parchment max-w-5xl">
          {profile.name}
        </h1>

        <p className="font-display italic text-xl md:text-2xl text-parchment-dim mt-6 max-w-2xl">
          {profile.role}
        </p>

        <div className="my-10 md:my-12 -mx-2 opacity-90">
          <PitchContour className="w-full h-28 md:h-36" />
        </div>

        <p className="font-sans text-base md:text-lg text-parchment-dim max-w-xl leading-relaxed">
          {profile.thesis}
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <a href="#projects" className="btn-primary">
            View the work
          </a>
          <button
            className="btn-ghost"
            onClick={() => window.dispatchEvent(new CustomEvent("open-chat"))}
          >
            <MessageCircle size={15} />
            Ask about me
          </button>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-parchment-dim hover:text-brass transition-colors"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-widest2">Scroll</span>
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
