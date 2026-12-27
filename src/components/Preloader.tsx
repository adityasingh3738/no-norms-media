"use client";

import React, { useEffect } from "react";
import gsap from "gsap";

export default function Preloader() {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
      },
    });

    tl.fromTo(
      ".loader-line",
      { yPercent: 110 },
      { yPercent: 0, duration: 1, stagger: 0.08, ease: "power4.out" }
    )
      .to(".loader-count", { innerText: 100, duration: 1.1, snap: { innerText: 1 }, ease: "power2.out" }, "<")
      .to(".loader-line", { yPercent: -110, duration: 0.8, stagger: 0.05, ease: "power3.in" }, "+=0.3")
      .to(".loader-overlay", { yPercent: -100, duration: 1, ease: "power4.inOut" }, "-=0.3")
      .set(".loader-overlay", { display: "none" });
  }, []);

  return (
    <div className="loader-overlay fixed inset-0 z-[9997] flex flex-col items-center justify-center bg-background text-foreground">
      <div className="overflow-hidden">
        <h1 className="loader-line font-display text-5xl font-bold uppercase tracking-tighter md:text-7xl">
          No Norms
        </h1>
      </div>
      <div className="overflow-hidden">
        <h1 className="loader-line font-display text-5xl font-bold uppercase tracking-tighter text-accent md:text-7xl">
          Media
        </h1>
      </div>
      <div className="mt-8 overflow-hidden">
        <p className="loader-line kicker flex items-center gap-2">
          <span className="loader-count">0</span>%
        </p>
      </div>
    </div>
  );
}
