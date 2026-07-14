// components/case-studies/CaseStudyContent.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SiteVideoButton from "@/components/case-studies/SiteVideoButton";
import Footer from "@/components/layout/Footer";
import type { Project } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudyContent({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const heroImageWrapRef = useRef<HTMLDivElement>(null);
  const siteVideoBtnRef = useRef<HTMLDivElement>(null);
  const roleLabelRef = useRef<HTMLDivElement>(null);
  const editorialRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nextProjectRef = useRef<HTMLAnchorElement>(null);

  // page fade-in, gated on the hero image having loaded
  useEffect(() => {
    if (!heroImageLoaded) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(mainRef.current, { opacity: 1, duration: 0.6 })
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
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
          heroImageWrapRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          siteVideoBtnRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.5"
        )
        .fromTo(
          roleLabelRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=1"
        );
    });

    return () => ctx.revert();
  }, [heroImageLoaded]);

  // subtle scroll reveals for the editorial rows and next-project link
  useEffect(() => {
    const ctx = gsap.context(() => {
      editorialRefs.current.forEach((row) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 85%", once: true },
          }
        );
      });

      if (nextProjectRef.current) {
        gsap.fromTo(
          nextProjectRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: nextProjectRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main ref={mainRef} className="w-full bg-[#0A0D27] opacity-0">
      {/* ── full-bleed hero ─────────────────────────────── */}
      <section
        style={{ backgroundColor: project.bgColor }}
        className="relative flex min-h-screen w-full flex-col overflow-hidden lg:flex-row lg:items-center"
      >
        {/* left: headline */}
        <div className="z-10 flex w-full flex-col justify-center gap-8 px-6 pb-10 pt-32 sm:px-10 lg:w-3/5 lg:pl-20 lg:pb-0 lg:pt-0">
          <span
            ref={eyebrowRef}
            className="font-cantarell text-xs uppercase tracking-[0.25em] text-white/80 opacity-0"
          >
            {project.category} · {project.year}
          </span>
          <h1
            ref={headlineRef}
            className="font-tektur text-5xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl opacity-0"
          >
            {project.name}
          </h1>
          <p
            ref={bodyRef}
            className="max-w-md font-cantarell text-base leading-relaxed text-white/85 sm:text-lg opacity-0"
          >
            {project.description}
          </p>
        </div>

        {/* right: image */}
        <div className="relative z-10 flex w-full flex-col items-center gap-2 pb-8 sm:pb-0 px-6 sm:px-10 lg:h-[65vh] lg:w-2/5 lg:flex-none lg:items-stretch lg:px-0 lg:pb-16 lg:pr-16">
          <div
            ref={heroImageWrapRef}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10] lg:aspect-auto lg:h-full opacity-0"
          >
            <Image
              src={project.image}
              alt={project.name}
              fill
              priority
              className="object-cover object-top lg:object-center"
              sizes="(min-width: 1024px) 40vw, 100vw"
              onLoad={() => setHeroImageLoaded(true)}
            />
          </div>

          {project.siteVideo && (
            <div ref={siteVideoBtnRef} className="flex justify-center opacity-0">
              <SiteVideoButton videoSrc={project.siteVideo} />
            </div>
          )}
        </div>

        {/* bottom label + line + dot */}
        <div
          ref={roleLabelRef}
          className="absolute bottom-10 left-6 z-10 hidden items-center gap-3 sm:flex lg:left-20 opacity-0"
        >
          <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/70">
            {project.role}
          </span>
          <span className="h-px w-16 bg-white/40" />
          <span className="h-2 w-2 rounded-full bg-white" />
        </div>
      </section>

      {/* ── editorial spread: challenge / solution / results ── */}
      <section className="mx-auto max-w-5xl px-6 py-20 sm:px-10 lg:px-16">
        <div
          ref={(el) => { editorialRefs.current[0] = el; }}
          className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 opacity-0 sm:grid-cols-[160px_1fr] sm:gap-16"
        >
          <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
            Challenge
          </span>
          <p className="font-cantarell text-lg leading-relaxed text-white/85 sm:text-xl">
            {project.challenge}
          </p>
        </div>

        <div
          ref={(el) => { editorialRefs.current[1] = el; }}
          className="grid grid-cols-1 gap-10 border-b border-white/15 py-10 opacity-0 sm:grid-cols-[160px_1fr] sm:gap-16"
        >
          <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
            Solution
          </span>
          <p className="font-cantarell text-lg leading-relaxed text-white/85 sm:text-xl">
            {project.solution}
          </p>
        </div>

        <div
          ref={(el) => { editorialRefs.current[2] = el; }}
          className="grid grid-cols-1 gap-10 pt-10 opacity-0 sm:grid-cols-[160px_1fr] sm:gap-16"
        >
          <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
            Results
          </span>
          <p className="font-cantarell text-lg leading-relaxed text-white/85 sm:text-xl">
            {project.results}
          </p>
        </div>

        {/* ── meta row ─────────────────────────────────── */}
        <div
          ref={(el) => { editorialRefs.current[3] = el; }}
          className="mt-14 flex flex-wrap gap-x-12 gap-y-4 border-t border-white/15 pt-8 opacity-0"
        >
          <div>
            <span className="block font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
              Role
            </span>
            <span className="font-cantarell text-sm text-white/80">
              {project.role}
            </span>
          </div>
          <div>
            <span className="block font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
              Year
            </span>
            <span className="font-cantarell text-sm text-white/80">
              {project.year}
            </span>
          </div>
          {project.siteVideo && (
            <div className="flex justify-center">
              <SiteVideoButton videoSrc={project.siteVideo} />
            </div>
          )}
        </div>
      </section>

      {/* ── next project ─────────────────────────────────── */}
      <section className="h-[200vh]">
        <Link
          ref={nextProjectRef}
          href={`/case-studies/${next.slug}`}
          className="group flex border-t border-b border-white/15 sticky top-20 flex-col items-start justify-between gap-4 px-6 py-16 opacity-0 transition-colors duration-300 hover:bg-white/[0.03] sm:flex-row sm:items-center sm:px-10 lg:px-16"
        >
          <div>
            <span className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/50">
              Next project
            </span>
            <h2 className="mt-2 font-tektur text-3xl font-bold text-white sm:text-4xl">
              {next.name}
            </h2>
          </div>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/25 text-xl text-white/80 transition-all duration-300 group-hover:translate-x-1 group-hover:border-white/70 group-hover:text-white">
            →
          </span>
        </Link>
      </section>

      <Footer />
    </main>
  );
}