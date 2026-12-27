"use client";

import React, { useEffect } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  useEffect(() => {
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    if (window.matchMedia("(pointer: coarse)").matches) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

    const move = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [role='button'], input, textarea, .cursor-grow");
      if (interactive) {
        gsap.to(ring, { scale: 2.8, backgroundColor: "var(--accent)", borderColor: "transparent", duration: 0.35, ease: "power3.out" });
        gsap.to(dot, { scale: 0, opacity: 0, duration: 0.25 });
      } else {
        gsap.to(ring, { scale: 1, backgroundColor: "transparent", borderColor: "rgba(244,240,232,0.5)", duration: 0.35, ease: "power3.out" });
        gsap.to(dot, { scale: 1, opacity: 1, duration: 0.25 });
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.body.classList.add("hide-cursor");

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.body.classList.remove("hide-cursor");
    };
  }, []);

  return (
    <>
      <div
        id="cursor-dot"
        className="cursor-dot fixed top-0 left-0 z-[9999] hidden h-1.5 w-1.5 rounded-full bg-foreground mix-blend-difference pointer-events-none lg:block"
      />
      <div
        id="cursor-ring"
        className="fixed top-0 left-0 z-[9998] hidden h-9 w-9 rounded-full border border-foreground/50 mix-blend-difference pointer-events-none lg:block"
      />
    </>
  );
}
