// lib/scrollToAbout.ts
import { SCROLL_PHASES } from "@/data/scrollPhases";

export function scrollToAbout() {
  const section = document.getElementById("scroll-story");
  if (!section) return;

  const scrollable = section.offsetHeight - window.innerHeight;
  // land just after ABOUT_FULL so the section is already at full opacity, not mid-fade
  const targetProgress = SCROLL_PHASES.ABOUT_FULL + 0.01;
  const targetY = section.offsetTop + scrollable * targetProgress;

  window.scrollTo({ top: targetY, behavior: "smooth" });
}