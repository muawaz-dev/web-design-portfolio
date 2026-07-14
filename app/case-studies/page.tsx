// app/case-studies/page.tsx
"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/data/projects";
import Footer from "@/components/layout/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudiesPage() {
  const router = useRouter();

  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
          scrollCueRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);

  // subtle scroll-triggered reveal for case study cards
  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="w-full bg-[#0A0D27] relative">
      {/* ── hero: orange, centered — matches homepage Hero ─────── */}
      <section className="flex min-h-screen w-full flex-col items-center justify-center bg-[#E72D01] px-6 text-center sm:px-10">
        <span
          ref={eyebrowRef}
          className="font-cantarell text-xs uppercase tracking-[0.25em] text-white/80 opacity-0"
        >
          Selected work
        </span>
        <h1
          ref={headlineRef}
          className="mt-5 max-w-4xl font-tektur text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl opacity-0"
        >
          Case Studies
        </h1>
        <p
          ref={bodyRef}
          className="mt-6 max-w-md font-cantarell text-base leading-relaxed text-white/85 sm:text-lg opacity-0"
        >
          A collection of sites built for brands who wanted more than a
          template — bold design, considered motion, and craft in the
          details.
        </p>

        <div
          ref={scrollCueRef}
          className="mt-16 flex flex-col items-center gap-2 text-white/60 opacity-0"
        >
          <span className="font-cantarell text-xs uppercase tracking-[0.2em]">
            .......
          </span>
          <span className="h-10 w-px animate-pulse bg-white/40" />
        </div>
      </section>

      {/* ── showcase grid, pinned so the footer can slide over it ── */}
      <div className="relative">
        <section className="px-6 py-20 sm:px-10 lg:px-16">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <button
                key={project.slug}
                ref={(el) => { cardRefs.current[i] = el; }}
                type="button"
                onClick={() => router.push(`/case-studies/${project.slug}`)}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left opacity-0 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]"
              >
                {/* framed preview — full image, no crop */}
                <div
                  className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden p-6 sm:p-8"
                  style={{ backgroundColor: project.bgColor }}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      sizes="(min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                </div>

                {/* info, below the image rather than overlaid */}
                <div className="flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
                      {project.category} · {project.year}
                    </span>
                    <h2 className="mt-2 font-tektur text-2xl font-bold leading-tight text-white sm:text-3xl">
                      {project.name}
                    </h2>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-lg text-white/80 transition-all duration-300 group-hover:translate-x-1 group-hover:border-white/70 group-hover:text-white">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <section className="relative h-[200vh] bg-[#0A0D27]">
        <div className="sticky -top-30 flex h-screen items-center justify-center">
          <div className="border-t border-b border-white/15 w-screen flex flex-col items-center p-12">
            <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
              Like what you see?
            </span>

            <h2 className="mt-3 font-tektur text-4xl font-bold text-white sm:text-5xl">
              Let's work together<span className="text-[#E72D01]">.</span>
            </h2>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}