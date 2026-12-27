"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";

export default function ShowcaseHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".showcase-hero-fade", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-background pb-20 pt-36 text-foreground md:pb-28 md:pt-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Link href="/" className="showcase-hero-fade cursor-grow mb-12 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-foreground/50 hover:text-accent transition-colors">
          <ArrowLeft className="h-4 w-4" /> No Norms Media
        </Link>

        <p className="showcase-hero-fade kicker mb-6">The IP</p>

        <div className="showcase-hero-fade mb-10">
          <FallbackImage
            src="/showcase/logo.png"
            alt="No Norms Showcase"
            className="h-20 w-auto object-contain md:h-28"
            fallback={
              <h1 className="font-display text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-8xl">
                No Norms <span className="text-accent">Showcase</span>
              </h1>
            }
          />
        </div>

        <p className="showcase-hero-fade max-w-2xl text-lg leading-relaxed text-foreground/65 md:text-xl">
          Our live performance series — artists from the No Norms roster, sharing one stage, one city at a time. Not a
          tour. A takeover, city by city.
        </p>
      </div>
    </section>
  );
}
