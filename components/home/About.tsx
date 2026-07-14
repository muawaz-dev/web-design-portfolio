// AboutIntro.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

export default function AboutIntro() {
  const [imageLoaded, setImageLoaded] = useState(false);

  const imageWrapRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!imageLoaded) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        imageWrapRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 }
      )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.7"
        )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.4"
        )
        .fromTo(
          bodyRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.5"
        )
        .fromTo(
          buttonRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4"
        );
    });

    return () => ctx.revert();
  }, [imageLoaded]);

  return (
    <section className="relative h-screen w-screen overflow-hidden">
      {/* ── image: centered on mobile/tablet, pinned bottom-left on desktop ── */}
      <div
        ref={imageWrapRef}
        className="
          absolute bottom-0 left-1/2 z-10 h-[55vh] w-[70vw] -translate-x-1/2 opacity-0
          sm:h-[62vh] sm:w-[55vw]
          lg:left-0 lg:h-[95vh] lg:w-[42vw] lg:translate-x-0
        "
      >
        <Image
          src="/home/about-figure-2.png"
          alt="Muawaz"
          fill
          className="object-contain object-bottom"
          sizes="(min-width: 1024px) 42vw, (min-width: 640px) 55vw, 70vw"
          priority
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      {/* ── text: near the top on mobile/tablet, vertically centered + right-aligned on desktop ── */}
      <div
        className="
          relative z-20 flex h-full w-full items-start justify-center px-6 pt-24
          sm:pt-28
          lg:items-center lg:justify-end lg:px-16 lg:pt-0
        "
      >
        <div className="flex w-full max-w-xl flex-col gap-4 text-center lg:text-left">
          <span
            ref={eyebrowRef}
            className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/70 opacity-0"
          >
            About Me
          </span>

          <h2
            ref={headlineRef}
            className="font-tektur text-4xl font-bold leading-tight text-white sm:text-5xl opacity-0"
          >
            Hi, I&apos;m Muawaz
          </h2>

          <p
            ref={bodyRef}
            className="font-cantarell text-base text-white/80 sm:text-lg opacity-0"
          >
            I design and build websites for startups, funded e-commerce
            brands, and SaaS companies — bold, animation-driven, and
            built to convert. No templates, no bloated frameworks, just
            code written for the brand in front of me.
          </p>

          <Link
            ref={buttonRef}
            href="/contact"
            className="mt-4 font-cantarell flex w-fit items-center gap-3 self-center rounded-full border border-white/25 bg-white px-6 py-3 text-xs font-medium tracking-[0.25em] text-black opacity-0 transition-all duration-600 hover:scale-105 lg:self-start"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}