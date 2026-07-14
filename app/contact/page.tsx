// app/contact/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/layout/Footer";
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoColRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      // TODO: wire this up to a real API route (e.g. /api/contact using Resend)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  // hero fade-in on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.3"
        )
        .fromTo(
          bodyRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.5"
        )
        .fromTo(
          socialsRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          formRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        );
    });

    return () => ctx.revert();
  }, []);

  // subtle scroll reveal for the tools/availability/elsewhere row
  useEffect(() => {
    const ctx = gsap.context(() => {
      infoColRefs.current.forEach((col, i) => {
        if (!col) return;
        gsap.fromTo(
          col,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: col, start: "top 85%", once: true },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="w-full bg-[#0A0D27]">
      {/* ── hero: orange, headline + form ─────────────────── */}
      <section className="flex min-h-screen w-full flex-col justify-center bg-[#E72D01] px-6 pt-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* left: headline */}
          <div className="flex flex-col justify-center gap-7">
            <span
              ref={eyebrowRef}
              className="font-cantarell text-xs uppercase tracking-[0.25em] text-white/80 opacity-0"
            >
              Contact
            </span>
            <h1
              ref={headlineRef}
              className="font-tektur text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl opacity-0"
            >
              Get in
              <br />
              touch.
            </h1>
            <p
              ref={bodyRef}
              className="max-w-sm font-cantarell text-base leading-relaxed text-white/85 sm:text-lg opacity-0"
            >
              Whether it&apos;s a new site, a redesign,
              for your business — tell me a bit about the project and
              I&apos;ll get back to you within a day or two.
            </p>
            <div
              ref={socialsRef}
              className="mt-2 flex items-center gap-6 opacity-0"
            >
              <a
                href="https://www.linkedin.com/in/muawaz-ahmad/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/75 transition-colors duration-300 hover:text-white"
              >
                <FaLinkedin size={32} />
              </a>

              <a
                href="https://github.com/muawaz-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-white/75 transition-colors duration-300 hover:text-white"
              >
                <FaGithub size={32} />
              </a>
<a
              
                href="https://www.instagram.com/muawaz_dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/75 transition-colors duration-300 hover:text-white"
              >
                <FaInstagram size={32} />
              </a>
            </div>
          </div>
          {/* right: form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col mb-12 gap-7 opacity-0 lg:pt-2"
          >
            <div className="flex flex-col gap-3">
              <label
                htmlFor="name"
                className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/70"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="border-b border-white/30 bg-transparent py-3 font-cantarell text-white placeholder:text-white/40 outline-none transition-colors duration-300 focus:border-white"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label
                htmlFor="email"
                className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/70"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="border-b border-white/30 bg-transparent py-3 font-cantarell text-white placeholder:text-white/40 outline-none transition-colors duration-300 focus:border-white"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label
                htmlFor="message"
                className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/70"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about your project..."
                className="resize-none border-b border-white/30 bg-transparent py-3 font-cantarell text-white placeholder:text-white/40 outline-none transition-colors duration-300 focus:border-white"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-2 flex w-fit items-center gap-3 rounded-full border border-white/40 px-8 py-3 font-cantarell text-xs font-medium uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "submitting" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="font-cantarell text-sm text-white/90">
                Thanks — message sent. I&apos;ll be in touch soon.
              </p>
            )}
            {status === "error" && (
              <p className="font-cantarell text-sm text-white">
                Something went wrong. Try emailing directly instead.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* ── last section, now pinned so the footer can rise over it ── */}
      <section className="relative h-[200vh]">
        <div className="sticky top-0 flex h-screen justify-center pt-30 items-start px-6 sm:px-10 lg:px-16">
          <div className="mx-auto grid justify-items-center w-full max-w-6xl grid-cols-1 gap-10 sm:grid-cols-3">
            <div
              ref={(el) => { infoColRefs.current[0] = el; }}
              className="flex items-center flex-col gap-3 opacity-0"
            >
              <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
                Tools
              </span>
              <p className="font-cantarell text-lg text-white/90">
                Next.js, React, Tailwind, GSAP
              </p>
            </div>

            <div
              ref={(el) => { infoColRefs.current[1] = el; }}
              className="flex items-center flex-col gap-3 opacity-0"
            >
              <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
                Availability
              </span>
              <p className="font-cantarell text-lg text-white/90">
                Open to new projects
              </p>
            </div>

            <div
              ref={(el) => { infoColRefs.current[2] = el; }}
              className="flex flex-col items-center gap-3 opacity-0"
            >
              <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
                Elsewhere
              </span>
              <div className="flex items-center gap-5">
                <a
                  href="https://www.linkedin.com/in/muawaz-ahmad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-white/75 transition-colors duration-300 hover:text-white"
                >
                  <FaLinkedin size={22} />
                </a>
                <a
                  href="https://github.com/muawaz-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-white/75 transition-colors duration-300 hover:text-white"
                >
                  <FaGithub size={22} />
                </a>
                <a
                  href="https://www.instagram.com/muawaz_dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-white/75 transition-colors duration-300 hover:text-white"
                >
                  <FaInstagram size={22} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}