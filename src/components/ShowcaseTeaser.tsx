"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import FallbackImage from "./FallbackImage";

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseTeaser() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".teaser-fade", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 bg-background px-4 pb-4 md:px-8 md:pb-8">
      <Link
        href="/showcase"
        className="teaser-fade cursor-grow group relative block overflow-hidden border border-foreground/15"
      >
        <div className="absolute inset-0">
          <FallbackImage
            src="/showcase/mumbai/1.jpg"
            alt="No Norms Showcase"
            className="h-full w-full object-cover opacity-50 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-70 group-hover:grayscale-0"
            fallback={<div className="h-full w-full bg-gradient-to-br from-moss/40 via-paper to-background" />}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        </div>

        <div className="relative z-10 flex flex-col gap-8 px-8 py-20 md:flex-row md:items-end md:justify-between md:px-16 md:py-28">
          <div>
            <p className="kicker mb-4 !text-accent">Live · In Motion</p>
            <FallbackImage
              src="/showcase/logo.png"
              alt="No Norms Showcase"
              className="h-16 w-auto object-contain md:h-24"
              fallback={
                <h2 className="font-display text-4xl font-bold uppercase leading-[0.92] tracking-tighter text-foreground md:text-7xl">
                  No Norms <br /> Showcase
                </h2>
              }
            />
            <p className="mt-5 max-w-md text-lg text-foreground/70">
              Our live performance series — the roster, one stage, one city at a time. Mumbai&apos;s done. Bengaluru&apos;s live.
            </p>
          </div>

          <div className="flex items-center gap-4 text-foreground">
            <span className="font-display text-lg font-bold uppercase tracking-wide md:text-xl">Enter the Showcase</span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-foreground/30 transition-all duration-300 group-hover:bg-accent group-hover:text-background group-hover:rotate-45">
              <ArrowUpRight className="h-6 w-6" />
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
