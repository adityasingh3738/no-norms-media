"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INDIA_MAP_VIEWBOX, indiaRegions } from "@/data/india-map";
import { showcaseCities } from "@/data/showcase";

gsap.registerPlugin(ScrollTrigger);

// Map-only palette: deep emerald land, jade for done/upcoming, vivid orange for live.
const LAND = "#0e3b2e";
const BORDER = "#2c6b55";
const JADE = "#7fcfa8";
const ORANGE = "#ff7a1a";

const statusColor: Record<string, string> = {
  done: JADE,
  live: ORANGE,
  upcoming: JADE,
};

export default function IndiaMap() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".map-region", {
        opacity: 0,
        duration: 1.2,
        stagger: 0.01,
        ease: "power1.out",
        scrollTrigger: { trigger: wrapRef.current, start: "top 75%" },
      });
      gsap.from(".map-pin", {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(2)",
        transformOrigin: "center center",
        scrollTrigger: { trigger: wrapRef.current, start: "top 60%" },
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef}>
      <div className="relative mx-auto w-full max-w-xl">
        <svg viewBox={INDIA_MAP_VIEWBOX} className="h-auto w-full overflow-visible" aria-label="Map of India showing No Norms Showcase cities">
          {indiaRegions.map((region) => (
            <path
              key={region.id}
              d={region.d}
              className="map-region"
              fill={LAND}
              stroke={BORDER}
              strokeWidth={0.8}
            />
          ))}

          {showcaseCities.map((city) => (
            <g key={city.name} className="map-pin cursor-grow">
              {city.status === "live" && (
                <circle cx={city.x} cy={city.y} r={10} fill={ORANGE} opacity={0.45} className="animate-ping" style={{ transformOrigin: `${city.x}px ${city.y}px` }} />
              )}
              <circle
                cx={city.x}
                cy={city.y}
                r={city.status === "upcoming" ? 4 : 6}
                fill={city.status === "upcoming" ? LAND : statusColor[city.status]}
                stroke={statusColor[city.status]}
                strokeWidth={2}
              />
              <text
                x={city.x}
                y={city.y - 10}
                textAnchor="middle"
                fontSize={11}
                fontWeight={700}
                fill={city.status === "live" ? ORANGE : "#e6f4ec"}
                className="font-sans uppercase tracking-wide"
                opacity={city.status === "upcoming" ? 0.75 : 1}
              >
                {city.name}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
        <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground/70">
          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: JADE }} /> Done
        </span>
        <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground/70">
          <span className="relative h-3 w-3">
            <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ backgroundColor: ORANGE }} />
            <span className="absolute inset-0 rounded-full" style={{ backgroundColor: ORANGE }} />
          </span>
          Live Now
        </span>
        <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground/70">
          <span className="h-3 w-3 rounded-full border-2" style={{ borderColor: JADE, backgroundColor: LAND }} /> Upcoming
        </span>
      </div>

      <p className="mt-6 text-center text-xs text-foreground/30">
        Map data via{" "}
        <a href="https://github.com/VictorCazanave/svg-maps" target="_blank" rel="noopener noreferrer" className="underline cursor-grow">
          @svg-maps/india
        </a>{" "}
        (CC-BY-4.0)
      </p>
    </div>
  );
}
