import React from "react";
import InstagramIcon from "./icons/InstagramIcon";

export default function Footer() {
  return (
    <footer className="relative border-t border-foreground/10 bg-paper py-16 text-foreground">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12 px-6 md:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
              No Norms <span className="text-accent">Media</span>
            </h2>
            <p className="mt-2 text-sm text-foreground/50">We don&apos;t follow norms. We build them.</p>
          </div>

          <a
            href="https://instagram.com/nonorms.media"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-grow flex items-center gap-2 text-sm font-semibold uppercase tracking-wider hover:text-accent transition-colors"
          >
            <InstagramIcon className="h-5 w-5" /> @nonorms.media
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-foreground/10 pt-8 text-xs text-foreground/40 md:flex-row">
          <p>&copy; 2026 No Norms Media. All rights reserved.</p>
          <p>Noida, Uttar Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
