"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Hero() {
  const [bgLoaded, setBgLoaded] = useState(false);
  const [figureLoaded, setFigureLoaded] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);

  const bgImgRef = useRef<HTMLDivElement>(null);
  const headingRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const figureImgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const ready = bgLoaded && figureLoaded && fontsReady;

  // Wait for the actual font files to be loaded and swapped in,
  // not just for the DOM to exist — this is what stops the "snap".
  useEffect(() => {
    if (typeof document === "undefined" || !("fonts" in document)) {
      setFontsReady(true);
      return;
    }
    document.fonts.ready.then(() => setFontsReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        bgImgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.1 }
      )
        .fromTo(
          headingRefs.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
          "-=0.7"
        )
        .fromTo(
          paraRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          figureImgRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.6"
        )
        .fromTo(
          labelRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="relative flex min-h-svh w-full items-center justify-center overflow-hidden">
      <div ref={bgImgRef} className="absolute inset-0 opacity-0">
        <Image
          src="/home/hero-bg.jpeg"
          alt=""
          fill
          priority
          className="object-cover object-center"
          onLoad={() => setBgLoaded(true)}
        />
      </div>

      <div className="font-tektur absolute max-w-6xl font-bolder text-[2.5rem] xs:text-[3rem] md:text-[5rem] lg:text-[5.5rem] xl:text-[6rem] inset-x-0 top-[38%] md:top-[35%] lg:top-[45%] xl:top-[45%] 2xl:top-[50%] z-10 -translate-y-1/2 select-none whitespace-nowrap px-4 lg:px-12 xl:px-16 text-center leading-none tracking-[0.02] text-white lg:inset-x-auto lg:left-0 lg:w-[58%] lg:pl-6 lg:pr-[4vw] lg:text-right">
        <h1
          ref={(el) => { headingRefs.current[0] = el; }}
          className="text-center opacity-0"
        >
          Creative
        </h1>
        <h1
          ref={(el) => { headingRefs.current[1] = el; }}
          className="text-center opacity-0"
        >
          Web Designer
        </h1>
        <p
          ref={paraRef}
          className="mx-auto mt-4 max-w-md whitespace-normal text-center font-cantarell text-base font-normal normal-case tracking-normal text-white/80 md:text-lg opacity-0"
        >
          Building clean, modern websites that bring ideas to life.
        </p>
      </div>

      <div
        className="absolute bottom-0 lg:left-auto left-1/2 -translate-x-[40%] sm:-translate-x-0 sm:right-0 xl:right-10 lg:right-5 2xl:right-20 z-20 aspect-[628/809] w-auto [--figure-h:240px] sm:[--figure-h:340px] lg:[--figure-h:370px] xl:[--figure-h:500px] 2xl:[--figure-h:560px]"
        style={{ height: "var(--figure-h)" }}
      >
        <div ref={figureImgRef} className="relative h-full w-full opacity-0">
          <Image
            src="/home/hero-figure-2.png"
            alt="Portrait"
            fill
            priority
            className="object-contain object-bottom"
            onLoad={() => setFigureLoaded(true)}
          />
        </div>

        <div
          ref={labelRef}
          className="pointer-events-none absolute left-[30%] top-[62%] [--ll:24px] sm:[--ll:32px] lg:[--ll:48px] xl:[--ll:56px] 2xl:[--ll:64px] opacity-0"
        >
          <span className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]" />
          <span
            className="absolute left-0 top-0 h-px origin-left rotate-[145deg] bg-white/60"
            style={{ width: "var(--ll)" }}
          />
          <span
            className="absolute h-px bg-white/60"
            style={{
              left: "calc(var(--ll) * -1.4167)",
              top: "calc(var(--ll) * 0.5833)",
              width: "calc(var(--ll) * 0.5833)",
            }}
          />
          <span
            className="absolute whitespace-nowrap text-right font-cantarell text-[9px] font-medium uppercase tracking-[0.15em] text-white/90 sm:text-[10px] sm:tracking-[0.2em] lg:text-[11px] lg:tracking-[0.3em]"
            style={{
              right: "calc(var(--ll) * 1.4167)",
              top: "calc(var(--ll) * 0.3958)",
            }}
          >
            Muawaz Ahmad
          </span>
        </div>
      </div>
    </section>
  );
}