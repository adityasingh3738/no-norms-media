"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Megaphone, Calendar, Users, PenTool, Music } from "lucide-react";
import { services } from "@/data/artists";

gsap.registerPlugin(ScrollTrigger);

const icons = [Users, Briefcase, Calendar, Megaphone, Music, PenTool];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-row", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative z-10 bg-background pb-16 pt-28 text-foreground md:pb-20 md:pt-36">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-16 px-6 md:flex-row md:px-12">
        <div className="md:w-1/3">
          <p className="kicker mb-4">04 / The offering</p>
          <h2 className="font-display mb-6 text-4xl font-bold uppercase tracking-tighter md:text-5xl">
            What We <span className="text-accent">Do</span>
          </h2>
          <p className="text-lg leading-relaxed text-foreground/60">
            No standard packages. Every artist gets a bespoke blueprint built to break through the noise.
          </p>
        </div>

        <div className="flex flex-col gap-3 md:w-2/3">
          {services.map((service, i) => {
            const Icon = icons[i];
            const active = activeIndex === i;
            return (
              <div key={service.title} className={`service-row border-b border-foreground/15 overflow-hidden transition-[padding] duration-500 ${active ? "pb-8" : "pb-3"}`}>
                <button
                  className="cursor-grow group flex w-full items-center justify-between py-4 text-left"
                  onClick={() => setActiveIndex(active ? -1 : i)}
                >
                  <div className="flex items-center gap-6">
                    <div className={`p-4 transition-colors duration-300 ${active ? "bg-accent text-background" : "bg-paper text-accent group-hover:bg-moss group-hover:text-foreground"}`}>
                      <Icon size={22} />
                    </div>
                    <h3 className={`font-display text-xl font-bold uppercase transition-colors duration-300 md:text-3xl ${active ? "text-foreground" : "text-foreground/40 group-hover:text-moss"}`}>
                      {service.title}
                    </h3>
                  </div>
                  <span className={`text-xl text-moss transition-transform duration-300 ${active ? "rotate-180" : ""}`}>▼</span>
                </button>
                <div className={`grid pl-[72px] transition-all duration-500 ease-in-out md:pl-[88px] ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="pt-2 text-lg leading-relaxed text-foreground/60">{service.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
