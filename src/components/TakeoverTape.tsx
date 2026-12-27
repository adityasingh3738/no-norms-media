"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { takeoverTapeCollaborators } from "@/data/artists";

gsap.registerPlugin(ScrollTrigger);

export default function TakeoverTape() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tape-fade", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.to(".tape-marquee-a", { xPercent: -50, ease: "none", duration: 22, repeat: -1 });
      gsap.to(".tape-marquee-b", { xPercent: -50, ease: "none", duration: 22, repeat: -1 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="takeover" ref={sectionRef} className="relative z-10 overflow-hidden border-y border-foreground/10 bg-background py-28 text-foreground md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <p className="tape-fade kicker mb-4">03 / The case study</p>
        <h2 className="tape-fade font-display max-w-3xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter md:text-7xl">
          The Takeover <span className="text-accent">Tape</span>
        </h2>
        <p className="tape-fade mt-8 max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
          A pioneering project that put explosive underground talent on the same track-list as the names that built
          the genre — proof that No Norms artists belong in the same room as the biggest in the game.
        </p>
      </div>

      <div className="tape-fade relative mt-16 flex flex-col gap-3 md:mt-24">
        <div className="relative w-[120%] -translate-x-[10%] -rotate-1 overflow-hidden border-y border-foreground/10 bg-paper py-6">
          <div className="tape-marquee-a flex w-max whitespace-nowrap">
            {[...takeoverTapeCollaborators, ...takeoverTapeCollaborators].map((name, i) => (
              <span key={i} className="font-display mx-8 text-3xl font-bold uppercase tracking-tight text-foreground/70 md:text-5xl">
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="relative w-[120%] -translate-x-[10%] rotate-1 overflow-hidden border-y border-foreground/10 bg-accent py-6">
          <div className="tape-marquee-b flex w-max whitespace-nowrap">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="font-display mx-8 text-3xl font-bold uppercase tracking-tighter text-background md:text-5xl">
                The Takeover Tape <span className="mx-8 opacity-40">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="tape-fade mx-auto mt-16 max-w-[1600px] px-6 md:mt-24 md:px-12">
        <p className="max-w-2xl text-sm uppercase tracking-widest text-foreground/40">
          Featuring No Norms artists alongside established names from across the scene.
        </p>
      </div>
    </section>
  );
}
