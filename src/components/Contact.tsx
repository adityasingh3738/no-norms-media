"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-fade", {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "71b1f18b-22b8-45ef-b842-bd5dab0911f0");
    formData.append("subject", "New Inquiry from No Norms Media Website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setMessage("Message sent. We'll be in touch soon.");
        form.reset();
        setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 5000);
      } else {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Failed to send. Please try again.");
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative z-10 border-t border-foreground/10 bg-paper pb-28 pt-20 text-foreground md:pb-36 md:pt-24">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-16 px-6 md:flex-row md:gap-24 md:px-12">
        <div className="contact-fade md:w-1/2">
          <p className="kicker mb-4 !text-accent">05 / Start a conversation</p>
          <h2 className="font-display mb-6 text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-7xl">
            Let&apos;s Build Something <br />
            <span className="text-accent">Unbreakable</span>
          </h2>
          <p className="mb-12 max-w-md text-lg text-foreground/60">
            Whether you&apos;re an artist ready to shift culture or a brand looking to align with the new vanguard —
            we want to hear from you.
          </p>

          <div className="space-y-6">
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-foreground/40">Location</p>
              <p className="font-display text-xl uppercase tracking-wide">
                Noida, Uttar Pradesh
                <br />
                India
              </p>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-foreground/40">General Inquiries</p>
              <a
                href="mailto:asmit.nonorms@gmail.com"
                className="font-display cursor-grow text-xl uppercase tracking-wide hover:text-accent transition-colors"
              >
                asmit.nonorms@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="contact-fade md:w-1/2">
          <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
            <div className="flex gap-6 border-b border-foreground/20 pb-4">
              <label className="cursor-grow group flex items-center gap-3">
                <input type="radio" name="Identity" value="Artist" defaultChecked className="peer hidden" />
                <div className="h-4 w-4 rounded-full border border-foreground/40 peer-checked:border-[5px] peer-checked:border-accent group-hover:border-foreground transition-all" />
                <span className="text-sm font-medium uppercase tracking-wider text-foreground/50 peer-checked:text-foreground transition-colors">I&apos;m an Artist</span>
              </label>
              <label className="cursor-grow group flex items-center gap-3">
                <input type="radio" name="Identity" value="Brand" className="peer hidden" />
                <div className="h-4 w-4 rounded-full border border-foreground/40 peer-checked:border-[5px] peer-checked:border-accent group-hover:border-foreground transition-all" />
                <span className="text-sm font-medium uppercase tracking-wider text-foreground/50 peer-checked:text-foreground transition-colors">I&apos;m a Brand</span>
              </label>
            </div>

            {[
              { id: "name", name: "Name", label: "Your Name", type: "text" },
              { id: "email", name: "Email", label: "Your Email", type: "email" },
            ].map((field) => (
              <div className="relative" key={field.id}>
                <input
                  type={field.type}
                  id={field.id}
                  name={field.name}
                  placeholder={field.label.toUpperCase()}
                  required
                  className="peer w-full cursor-grow border-b border-foreground/20 bg-transparent py-4 font-display text-lg uppercase tracking-wider text-foreground placeholder-transparent transition-colors focus:border-accent focus:outline-none"
                />
                <label
                  htmlFor={field.id}
                  className="pointer-events-none absolute left-0 -top-2 text-xs font-medium uppercase tracking-widest text-foreground/40 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-foreground/30 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent"
                >
                  {field.label}
                </label>
              </div>
            ))}

            <div className="relative">
              <textarea
                id="message"
                name="Message"
                placeholder="YOUR MESSAGE"
                rows={4}
                required
                className="peer w-full cursor-grow resize-none border-b border-foreground/20 bg-transparent py-4 font-display text-lg uppercase tracking-wider text-foreground placeholder-transparent transition-colors focus:border-accent focus:outline-none"
              />
              <label
                htmlFor="message"
                className="pointer-events-none absolute left-0 -top-2 text-xs font-medium uppercase tracking-widest text-foreground/40 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-foreground/30 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-accent"
              >
                Your Message
              </label>
            </div>

            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

            <div className="mt-4 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <MagneticButton>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full cursor-grow bg-accent px-10 py-5 font-display font-bold uppercase tracking-widest text-background transition-colors hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
                >
                  {status === "submitting" ? "Sending..." : "Submit Message"}
                </button>
              </MagneticButton>
              {message && (
                <span className={`text-sm font-medium tracking-wide ${status === "success" ? "text-green-400" : "text-red-400"}`}>
                  {message}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
