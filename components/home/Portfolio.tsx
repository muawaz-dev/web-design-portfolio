"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS } from "@/data/projects";
import { useRouter } from "next/navigation";
import Link from "next/link";

// how long the fade-out phase runs before we swap content and fade back in
const FADE_MS = 350;

export default function Portfolio() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  // remembers which direction the last transition moved, purely for future use
  // (e.g. if you want to slide instead of fade later)
  const [, setDirection] = useState<"next" | "prev">("next");

  const project = PROJECTS[current];

  const changeProject = (dir: "next" | "prev") => {
    if (isFading) return; // ignore clicks mid-transition
    setDirection(dir);
    setIsFading(true);

    window.setTimeout(() => {
      setCurrent((c) => {
        if (dir === "next") return (c + 1) % PROJECTS.length;
        return (c - 1 + PROJECTS.length) % PROJECTS.length;
      });
      setImageLoaded(false); // reset so the incoming image fades in too
      setIsFading(false);
    }, FADE_MS);
  };

  const goNext = () => changeProject("next");
  const goPrev = () => changeProject("prev");

  return (
    <section className="h-screen w-screen transition-colors duration-700 ease-out">
      <div className="w-full flex justify-center items-center h-full">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-10 px-6 py-16 sm:px-10 lg:flex-row lg:items-center lg:gap-16 lg:px-12">
          {/* ── image ────────────────────────────────────── */}
          <div
            className={`relative aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl bg-white/5 lg:w-1/2 transition-opacity ease-out ${
              isFading ? "opacity-0" : "opacity-100"
            }`}
            style={{ transitionDuration: `${FADE_MS}ms` }}
          >
            <Image
              key={project.slug}
              src={project.image}
              alt={project.name}
              fill
              onLoad={() => setImageLoaded(true)}
              className={`object-cover transition-opacity duration-700 ease-out ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* ── text + buttons ───────────────────────────── */}
          <div
            className={`flex w-full max-w-xl flex-col gap-4 lg:w-1/2 transition-opacity ease-out ${
              isFading ? "opacity-0" : "opacity-100"
            }`}
            style={{ transitionDuration: `${FADE_MS}ms` }}
          >
            <span
              key={`cat-${project.slug}`}
              className="font-cantarell text-xs uppercase tracking-[0.2em] text-white/70"
            >
              {project.category}
            </span>

            <h2
              key={`name-${project.slug}`}
              className="font-tektur text-4xl font-bold leading-tight text-white sm:text-5xl"
            >
              {project.name}
            </h2>

            <p
              key={`desc-${project.slug}`}
              className="font-cantarell text-base text-white/80 sm:text-lg"
            >
              {project.description}
            </p>

            {/* ── controls row ─────────────────────────── */}
            <div className="mt-4 flex items-center gap-4">
              {/* prev / next circular arrow buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors duration-300 hover:border-white/70 hover:bg-white/5 hover:text-white"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="stroke-white/70 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:stroke-white"
                  >
                    <path
                      d="M15 6l-6 6 6 6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors duration-300 hover:border-white/70 hover:bg-white/5 hover:text-white"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="stroke-white/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:stroke-white"
                  >
                    <path
                      d="M9 6l6 6-6 6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {/* view case studies */}
              <Link
                href={`/case-studies/${project.slug}`}
                className="flex w-fit items-center gap-3 rounded-full border border-white/25 bg-white px-6 py-3 text-xs font-medium tracking-[0.25em] text-black transition-all duration-600 hover:scale-105"
              >
                View Case Study
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}