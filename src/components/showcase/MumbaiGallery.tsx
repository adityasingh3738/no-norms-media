"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Camera } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import { mumbaiGalleryCount } from "@/data/showcase";

gsap.registerPlugin(ScrollTrigger);

export default function MumbaiGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".mumbai-fade", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 border-t border-foreground/10 bg-paper py-24 text-foreground md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mumbai-fade mb-14 flex flex-col items-end justify-between gap-6 md:flex-row">
          <div>
            <p className="kicker mb-4 !text-accent">Chapter One</p>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tighter md:text-6xl">
              Mumbai. <span className="text-accent">Done.</span>
            </h2>
          </div>
          <p className="max-w-sm text-foreground/60">
            The first No Norms Showcase went down in Mumbai — the whole roster, one night, one city.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: mumbaiGalleryCount }).map((_, i) => (
            <div key={i} className="mumbai-fade relative aspect-[4/5] overflow-hidden border border-foreground/10 bg-background">
              <FallbackImage
                src={`/showcase/mumbai/${i + 1}.jpg`}
                alt={`No Norms Showcase — Mumbai, photo ${i + 1}`}
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-moss/25 to-background text-foreground/25">
                    <Camera className="h-7 w-7" />
                  </div>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
