"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import FallbackImage from "./FallbackImage";

const sectionLinks = [
  { name: "Roster", hash: "roster" },
  { name: "Manifesto", hash: "manifesto" },
  { name: "Takeover Tape", hash: "takeover" },
  { name: "Services", hash: "services" },
  { name: "Contact", hash: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const onHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (navRef.current) {
        if (y > lastY.current && y > 160) {
          gsap.to(navRef.current, { yPercent: -100, duration: 0.5, ease: "power3.out" });
        } else {
          gsap.to(navRef.current, { yPercent: 0, duration: 0.5, ease: "power3.out" });
        }
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = sectionLinks.map((l) => ({ name: l.name, href: onHome ? `#${l.hash}` : `/#${l.hash}` }));

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-foreground/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        <Link href="/" className="cursor-grow flex items-center gap-3">
          <img src="/Logo.png" alt="No Norms Media" className="h-10 w-auto object-contain md:h-12" />
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="cursor-grow group relative text-xs font-semibold uppercase tracking-[0.18em]"
            >
              {link.name}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Link href="/showcase" className="cursor-grow shrink-0 opacity-90 transition-opacity hover:opacity-100">
            <FallbackImage
              src="/showcase/logo.png"
              alt="No Norms Showcase"
              className="h-9 w-auto object-contain"
              fallback={<span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Showcase</span>}
            />
          </Link>
        </div>

        <button className="cursor-grow md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-foreground/10 bg-background px-6 py-8 md:hidden">
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-bold uppercase tracking-tight"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/showcase" onClick={() => setOpen(false)} className="cursor-grow">
              <FallbackImage
                src="/showcase/logo.png"
                alt="No Norms Showcase"
                className="h-12 w-auto object-contain"
                fallback={<span className="font-display text-2xl font-bold uppercase tracking-tight text-accent">Showcase</span>}
              />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
