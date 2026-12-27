"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MagneticButton({
  children,
  className = "",
  strength = 28,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      const dx = (e.clientX - (left + width / 2)) / (width / 2);
      const dy = (e.clientY - (top + height / 2)) / (height / 2);
      gsap.to(el, { x: dx * strength, y: dy * strength, duration: 0.35, ease: "power2.out" });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={`inline-block cursor-grow ${className}`}>
      {children}
    </div>
  );
}
