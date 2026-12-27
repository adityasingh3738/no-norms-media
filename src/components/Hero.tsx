"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const photos = [
  "/sarpdansh.jpg",
  "/parv.jpg",
  "/sicklot.jpg",
  "/2raw.jpg",
  "/dflacko.jpg",
  "/dhadkan.jpg",
  "/bigscratch.jpg",
  "/y2g.jpg",
  "/navyug.jpg",
  "/highborn.jpg",
];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.6 });
      tl.fromTo(
        ".hero-line",
        { yPercent: 110, rotate: 3 },
        { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, ease: "power4.out" }
      ).fromTo(subRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.7")
        .fromTo(".hero-scroll-cue", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=0.4");

      gsap.to(".hero-row", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });

      gsap.to([headlineRef.current, subRef.current], {
        opacity: 0,
        y: -60,
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "60% top", scrub: 0.6 },
      });

      const onMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 24;
        const y = (e.clientY / window.innerHeight - 0.5) * 24;
        gsap.to(".hero-bg", { x: -x, y: -y, duration: 1.4, ease: "power2.out" });
        gsap.to(headlineRef.current, { x: x * 0.6, y: y * 0.6, duration: 1.4, ease: "power2.out" });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-background">
      <div className="hero-bg absolute inset-0 z-0 scale-[1.2]">
        <div className="absolute inset-0 flex flex-col justify-center gap-4 opacity-55 -rotate-2">
          {[photos, [...photos].reverse(), photos].map((row, i) => (
            <div key={i} className={`hero-row flex w-max gap-4 ${i % 2 ? "" : ""}`}>
              {[...row, ...row].map((src, j) => (
                <div
                  key={`${i}-${j}`}
                  className="relative h-[26vh] w-[24vw] min-w-[200px] overflow-hidden border border-foreground/10 md:h-[32vh] md:w-[18vw]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover grayscale contrast-125" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background/70" />
      </div>

      <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <h1
          ref={headlineRef}
          className="font-display flex flex-col items-center font-bold uppercase leading-[0.84] tracking-[-0.055em] text-foreground"
        >
          <span className="overflow-hidden">
            <span className="hero-line block text-6xl md:text-[7.5rem] lg:text-[9rem]">We Don&apos;t</span>
          </span>
          <span className="overflow-hidden">
            <span className="hero-line block text-6xl md:text-[7.5rem] lg:text-[9rem] text-accent">Follow Norms.</span>
          </span>
          <span className="overflow-hidden mt-5">
            <span className="hero-line block text-3xl md:text-5xl lg:text-6xl tracking-[-0.03em]">We Build Them.</span>
          </span>
        </h1>
        <p ref={subRef} className="mt-9 max-w-xl text-base text-foreground/65 md:text-lg">
          An artist management company representing bold, boundary-pushing creatives shaping the future of Indian Hip Hop.
        </p>
      </div>

      <div className="hero-scroll-cue absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 opacity-0">
        <span className="kicker">Scroll</span>
        <div className="h-12 w-px animate-pulse bg-moss" />
      </div>
    </section>
  );
}
