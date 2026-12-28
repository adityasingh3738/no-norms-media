"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import MagneticButton from "@/components/MagneticButton";
import { bengaluruShow } from "@/data/showcase";

gsap.registerPlugin(ScrollTrigger);

export default function BengaluruShow() {
  const sectionRef = useRef<HTMLElement>(null);
  const { poster, ticketUrl, date, time, venue, area, lineup } = bengaluruShow;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".blr-fade", {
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
    <section
      id="bengaluru"
      ref={sectionRef}
      className="relative z-10 border-t border-foreground/10 bg-background py-20 text-foreground md:py-28"
    >
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 px-6 md:flex-row md:items-center md:gap-16 md:px-12 lg:gap-24">
        <div className="blr-fade w-full md:w-5/12">
          <a
            href={ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book tickets for No Norms Showcase Bangalore on Skillbox"
            className="cursor-grow group mx-auto block aspect-[1122/1402] max-w-[520px] overflow-hidden border border-foreground/15"
          >
            <FallbackImage
              src={poster}
              alt={`No Norms Showcase Bangalore poster: ${lineup.join(", ")}. ${date}, ${venue}, ${area}.`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              fallback={<div className="h-full w-full bg-gradient-to-br from-moss/40 via-paper to-background" />}
            />
          </a>
        </div>

        <div className="md:w-7/12">
          <p className="blr-fade kicker mb-4 !text-accent">Next Up · Live</p>
          <h2 className="blr-fade font-display text-4xl font-bold uppercase leading-[0.95] tracking-tighter md:text-5xl lg:text-7xl">
            No Norms Showcase <br />
            <span className="text-accent">Bangalore</span>
          </h2>

          <p className="blr-fade font-display mt-6 max-w-xl text-lg font-bold uppercase tracking-wide text-foreground/70 md:text-xl">
            {lineup.join(" / ")}
          </p>

          <dl className="blr-fade mt-10 grid max-w-xl gap-6 border-t border-foreground/15 pt-8 sm:grid-cols-2">
            <div>
              <dt className="mb-2 text-xs uppercase tracking-widest text-foreground/40">When</dt>
              <dd className="font-display text-xl uppercase tracking-wide">
                {date}
                <br />
                {time}
              </dd>
            </div>
            <div>
              <dt className="mb-2 text-xs uppercase tracking-widest text-foreground/40">Where</dt>
              <dd className="font-display text-xl uppercase tracking-wide">
                {venue}
                <br />
                {area}
              </dd>
            </div>
          </dl>

          <div className="blr-fade mt-10 flex">
            <MagneticButton>
              <a
                href={ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-grow inline-flex items-center gap-3 bg-accent px-10 py-5 font-display font-bold uppercase tracking-widest text-background transition-colors hover:bg-foreground"
              >
                Book Tickets <ArrowUpRight className="h-5 w-5" />
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
