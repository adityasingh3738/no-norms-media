"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IndiaMap from "@/components/IndiaMap";

gsap.registerPlugin(ScrollTrigger);

export default function RoadmapMap() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".roadmap-fade", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 bg-background py-24 text-foreground md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="roadmap-fade mx-auto mb-16 max-w-2xl text-center">
          <p className="kicker mb-4">The Rollout</p>
          <h2 className="font-display text-4xl font-bold uppercase tracking-tighter md:text-6xl">
            Where We&apos;re <span className="text-accent">Headed</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/60">
            Mumbai&apos;s in the books. Bengaluru is live right now. Six more cities are already in motion.
          </p>
        </div>

        <div className="roadmap-fade">
          <IndiaMap />
        </div>
      </div>
    </section>
  );
}
