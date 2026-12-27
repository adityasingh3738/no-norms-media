"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const manifesto =
  "No Norms Media is a management and marketing company founded by Asmit in 2024, built on one idea: the best talent deserves one roof, real strategy, and room to create without a script.";

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLParagraphElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (wordsRef.current) {
        const words = manifesto.split(" ").map(
          (w) => `<span class="word inline-block mr-[0.28em]" style="opacity:0.15">${w}</span>`
        );
        wordsRef.current.innerHTML = words.join("");

        gsap.to(wordsRef.current.querySelectorAll(".word"), {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: wordsRef.current,
            start: "top 85%",
            end: "bottom 55%",
            scrub: 0.4,
          },
        });
      }

      gsap.from(".manifesto-fade", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });

      countersRef.current.forEach((counter) => {
        if (!counter) return;
        const target = parseInt(counter.getAttribute("data-target") || "0", 10);
        gsap.to(counter, {
          innerHTML: target,
          duration: 1.8,
          snap: { innerHTML: 1 },
          ease: "power2.out",
          scrollTrigger: { trigger: counter, start: "top 90%" },
        });
      });

      gsap.to(".manifesto-marquee", { xPercent: -50, ease: "none", duration: 18, repeat: -1 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" ref={sectionRef} className="relative overflow-hidden border-y border-foreground/10 bg-moss py-28 text-foreground md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <p className="manifesto-fade kicker mb-10 !text-accent">02 / The point of view</p>

        <p
          ref={wordsRef}
          className="font-display max-w-5xl text-3xl font-bold uppercase leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
        >
          {manifesto}
        </p>

        <div className="manifesto-fade mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-3">
          <p className="text-lg leading-relaxed text-foreground/75 md:col-span-2 md:text-xl">
            We represent a diverse roster of genre-breaking artists — working across artist management, music
            marketing, creative strategy, campaigns, and artist development. At the intersection of{" "}
            <strong className="text-foreground">artists, music, culture, and marketing</strong>, we build careers and
            campaigns designed to leave a lasting impact.
          </p>

          <div className="flex gap-10">
            <div>
              <div className="font-display text-5xl font-bold text-accent md:text-6xl">
                <span ref={(el) => { countersRef.current[0] = el; }} data-target="100">0</span>+
              </div>
              <p className="mt-2 text-xs uppercase tracking-widest text-foreground/55">Songs Executed</p>
            </div>
            <div>
              <div className="font-display text-5xl font-bold text-accent md:text-6xl">
                <span ref={(el) => { countersRef.current[1] = el; }} data-target="50">0</span>+
              </div>
              <p className="mt-2 text-xs uppercase tracking-widest text-foreground/55">Songs Marketed</p>
            </div>
          </div>
        </div>
      </div>

      <div className="manifesto-fade relative mt-20 w-[115%] -translate-x-[7.5%] -rotate-1 bg-accent py-5 text-background shadow-2xl md:mt-28">
        <div className="manifesto-marquee flex w-max whitespace-nowrap">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="font-display mx-6 text-3xl font-bold uppercase tracking-tighter md:text-5xl">
              We Don&apos;t Follow Norms <span className="mx-6 opacity-40">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
