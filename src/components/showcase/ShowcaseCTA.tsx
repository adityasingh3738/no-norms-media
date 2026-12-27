"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-fade", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative z-10 border-t border-foreground/10 bg-paper py-24 text-foreground md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 text-center md:px-12">
        <p className="cta-fade kicker mb-4 !text-accent">Want In?</p>
        <h2 className="cta-fade font-display mx-auto max-w-3xl text-4xl font-bold uppercase leading-[0.95] tracking-tighter md:text-7xl">
          Bring The Showcase <br /> To Your City
        </h2>
        <p className="cta-fade mx-auto mt-6 max-w-xl text-lg text-foreground/60">
          Promoters, venues, and brands — if your city isn&apos;t on the map yet, let&apos;s change that.
        </p>
        <div className="cta-fade mt-12 flex justify-center">
          <MagneticButton>
            <Link
              href="/#contact"
              className="cursor-grow inline-block bg-accent px-10 py-5 font-display font-bold uppercase tracking-widest text-background transition-colors hover:bg-foreground"
            >
              Get In Touch
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
