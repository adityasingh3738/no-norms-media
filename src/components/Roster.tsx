"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Music, X } from "lucide-react";
import { artists, type Artist } from "@/data/artists";
import InstagramIcon from "./icons/InstagramIcon";

gsap.registerPlugin(ScrollTrigger);

export default function Roster() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Artist | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".artist-card", {
        y: 90,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
      });

      gsap.from(".roster-head", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });

      const cards = gsap.utils.toArray<HTMLElement>(".artist-card");
      cards.forEach((card) => {
        card.addEventListener("mousemove", (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10;
          const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
          gsap.to(card, { rotateX, rotateY, transformPerspective: 900, duration: 0.4, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "elastic.out(1,0.3)" });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="roster" ref={sectionRef} className="relative z-10 bg-background py-28 text-foreground md:py-36" style={{ perspective: "1400px" }}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="roster-head mb-16 flex flex-col items-end justify-between gap-8 md:mb-24 md:flex-row">
          <div>
            <p className="kicker mb-4">01 / The people</p>
            <h2 className="font-display text-4xl font-bold uppercase tracking-tighter md:text-6xl">
              The <span className="text-accent">Roster</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-foreground/60">
              Ten artists. Zero scripts. A handpicked lineup of visionaries who refuse to blend in.
            </p>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {artists.map((artist) => (
            <button
              key={artist.id}
              onClick={() => setSelected(artist)}
              className="artist-card cursor-grow group relative aspect-[4/5] overflow-hidden border border-foreground/15 bg-paper text-left"
              style={{ transformStyle: "preserve-3d" }}
              aria-label={`Open profile for ${artist.name}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artist.image}
                alt={artist.name}
                className="absolute inset-0 h-full w-full object-cover opacity-80 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-35 group-hover:grayscale-0"
              />

              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/90 to-transparent" />

              <div
                className="absolute inset-0 z-10 flex flex-col justify-end p-7 transition-transform duration-500 group-hover:-translate-y-6"
                style={{ transform: "translateZ(40px)" }}
              >
                <p className="kicker mb-1 !text-foreground/80 transition-colors duration-300 group-hover:!text-accent">
                  {artist.role}
                </p>
                <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground md:text-4xl">
                  {artist.name}
                </h3>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-20 translate-y-full bg-accent/95 p-7 text-background backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0">
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">{artist.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-background/60">{artist.stat}</p>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed">{artist.bio}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="artist-dialog fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} profile`}
            onClick={() => setSelected(null)}
          >
            <div
              className="relative grid max-w-3xl grid-cols-1 overflow-hidden border border-accent/60 bg-paper text-foreground md:grid-cols-5"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="absolute right-4 top-4 z-10 text-foreground/70 hover:text-accent"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                <X />
              </button>
              <div className="relative h-56 md:col-span-2 md:h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={selected.image} alt={selected.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-8 md:col-span-3 md:p-12">
                <p className="kicker mb-3">{selected.role}</p>
                <h3 className="font-display mb-5 text-4xl font-bold uppercase tracking-tight text-moss md:text-5xl">
                  {selected.name}
                </h3>
                <p className="mb-8 text-lg leading-relaxed text-foreground/75">{selected.bio}</p>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="bg-accent px-3 py-2 text-xs font-bold uppercase tracking-wider text-background">
                    {selected.stat}
                  </span>
                  {selected.spotify !== "#" && (
                    <a
                      href={selected.spotify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-foreground/10 p-3 hover:bg-accent hover:text-background transition-colors"
                    >
                      <Music className="h-5 w-5" />
                    </a>
                  )}
                  {selected.instagram !== "#" && (
                    <a
                      href={selected.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-foreground/10 p-3 hover:bg-accent hover:text-background transition-colors"
                    >
                      <InstagramIcon className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
