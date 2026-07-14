// ScrollStory.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Portfolio from "@/components/home/Portfolio";
import AboutIntro from "@/components/home/About";
import { SCROLL_PHASES } from "@/data/scrollPhases";

const {
  EXPAND_END, TEXT2_START, TEXT2_END, BG_FADE_END,
  CONTENT_START, CONTENT_FULL, HOLD_END, PORTFOLIO_FADE_END,
  HEADLINE_START, HEADLINE_FULL, HEADLINE_HOLD_END, HEADLINE_FADE_END,
  BG_SWAP_END, SHRINK_END, ABOUT_START, ABOUT_FULL,
} = SCROLL_PHASES;

/* ── scroll-phase boundaries ─────────────────────────────── */
/* ── scroll-phase boundaries ─────────────────────────────── */

const CIRCLE_COLOR = "#E72D01";
const BG_COLOR = "#0A0D27";
const MIN_SCALE = 0.055; // only used for the initial *expand-in* dot

function easeIn(t: number) {
  return t * t * t;
}
function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}
function clamp01(n: number) {
  return Math.min(Math.max(n, 0), 1);
}
function lerpColor(hexA: string, hexB: string, t: number) {
  const a = parseInt(hexA.slice(1), 16);
  const b = parseInt(hexB.slice(1), 16);
  const ar = (a >> 16) & 0xff, ag = (a >> 8) & 0xff, ab = a & 0xff;
  const br = (b >> 16) & 0xff, bg = (b >> 8) & 0xff, bb = b & 0xff;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

export default function ScrollStory() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calc = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const p = (window.scrollY - sectionTop) / scrollable;
      setProgress(clamp01(p));
    };
    calc();
    window.addEventListener("scroll", calc, { passive: true });
    window.addEventListener("resize", calc, { passive: true });
    return () => {
      window.removeEventListener("scroll", calc);
      window.removeEventListener("resize", calc);
    };
  }, []);

  /* ── expand phase ────────────────────────────────────── */
  const expandRaw = clamp01(progress / EXPAND_END);
  const expandProgress = easeIn(expandRaw);

  /* ── circle scale: expand -> hold at full -> shrink to ZERO ── */
  let circleScale: number;
  if (progress <= EXPAND_END) {
    circleScale = MIN_SCALE + expandProgress * (1 - MIN_SCALE);
  } else if (progress < BG_SWAP_END) {
    circleScale = 1;
  } else {
    const shrinkRaw = clamp01((progress - BG_SWAP_END) / (SHRINK_END - BG_SWAP_END));
    const shrinkEase = easeOut(shrinkRaw);
    circleScale = 1 - shrinkEase; // goes all the way to 0, no leftover dot
  }

  /* ── circle opacity: safety fade so no antialiased speck lingers ── */
  const circleOpacity =
    progress >= SHRINK_END - 0.03
      ? 1 - clamp01((progress - (SHRINK_END - 0.03)) / 0.03)
      : 1;

  /* ── text 1 ──────────────────────────────────────────── */
  const text1Opacity = 1 - clamp01((progress - (EXPAND_END - 0.1)) / 0.1);

  /* ── text 2 ──────────────────────────────────────────── */
  const text2FadeIn = clamp01((progress - TEXT2_START) / 0.06);
  const text2FadeOut = 1 - clamp01((progress - (TEXT2_END - 0.06)) / 0.06);
  const text2Opacity = Math.min(text2FadeIn, text2FadeOut);
  const text2Scale = 0.9 + text2FadeIn * 0.1;

  /* ── circle color: orange -> navy, stays navy through the rest ── */
  const bgFadeProgress = clamp01((progress - TEXT2_END) / (BG_FADE_END - TEXT2_END));
  const circleColor = lerpColor(CIRCLE_COLOR, BG_COLOR, bgFadeProgress);

  /* ── portfolio: fade in, hold, fade out ─────────────────── */
  const portfolioFadeIn = clamp01((progress - CONTENT_START) / (CONTENT_FULL - CONTENT_START));
  const portfolioFadeOut = 1 - clamp01((progress - HOLD_END) / (PORTFOLIO_FADE_END - HOLD_END));
  const portfolioOpacity = Math.min(portfolioFadeIn, portfolioFadeOut);

  /* ── headline: "Built to convert" ───────────────────────── */
  const headlineFadeIn = clamp01((progress - HEADLINE_START) / (HEADLINE_FULL - HEADLINE_START));
  const headlineFadeOut = 1 - clamp01((progress - HEADLINE_HOLD_END) / (HEADLINE_FADE_END - HEADLINE_HOLD_END));
  const headlineOpacity = Math.min(headlineFadeIn, headlineFadeOut);
  const headlineScale = 0.9 + headlineFadeIn * 0.1;

  /* ── section base color: navy -> orange, hidden until circle shrinks ── */
  const bgSwapProgress = clamp01((progress - HEADLINE_FADE_END) / (BG_SWAP_END - HEADLINE_FADE_END));
  const sectionBgColor = lerpColor(BG_COLOR, CIRCLE_COLOR, bgSwapProgress);

  /* ── about: fades in once circle is fully gone ─────────── */
  const aboutOpacity = clamp01((progress - ABOUT_START) / (ABOUT_FULL - ABOUT_START));

  return (
<section
id="scroll-story"
  ref={wrapperRef}
  className="relative h-[1150vh] md:h-[1650vh] w-full"
  style={{ backgroundColor: sectionBgColor }}
>
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden">
        <p
          className="absolute z-10 select-none text-center font-tektur tracking-[0.2em] text-white text-2xl lg:text-3xl xl:text-4xl"
          style={{
            top: `calc(50% + ${110 * circleScale}vmax + 36px)`,
            opacity: text1Opacity,
            transform: `translateY(${(1 - text1Opacity) * 12}px)`,
          }}
        >
          Creativity sparks attention
        </p>

        <p
          className="absolute z-30 select-none text-center font-tektur tracking-[0.2em] text-white text-3xl lg:text-4xl xl:text-5xl"
          style={{
            opacity: text2Opacity,
            transform: `scale(${text2Scale}) translateY(${(1 - text2Opacity) * 20}px)`,
          }}
        >
          Attention drives results
        </p>

        {/* ── "Built to convert" headline, over navy after portfolio ── */}
        <p
          className="absolute z-30 select-none text-center font-tektur tracking-[0.2em] text-white text-3xl lg:text-4xl xl:text-5xl"
          style={{
            opacity: headlineOpacity,
            transform: `scale(${headlineScale}) translateY(${(1 - headlineOpacity) * 20}px)`,
            pointerEvents: "none",
          }}
        >
          Built to convert
        </p>

        <div
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220vmax] rounded-full"
          style={{
            backgroundColor: circleColor,
            opacity: circleOpacity,
            transform: `translate(-50%, -50%) scale(${circleScale})`,
          }}
        />

        <div
          className="absolute inset-0 z-20 flex items-center justify-center"
          style={{
            opacity: portfolioOpacity,
            transform: `translateY(${(1 - portfolioOpacity) * 30}px)`,
            pointerEvents: portfolioOpacity > 0.5 ? "auto" : "none",
          }}
        >
          <Portfolio />
        </div>

        <div
          className="absolute inset-0 z-20 flex items-center justify-center"
          style={{
            opacity: aboutOpacity,
            transform: `translateY(${(1 - aboutOpacity) * 30}px)`,
            pointerEvents: aboutOpacity > 0.5 ? "auto" : "none",
          }}
        >
          <AboutIntro />
        </div>
      </div>
    </section>
  );
}