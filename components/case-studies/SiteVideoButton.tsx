// components/case-studies/SiteVideoButton.tsx
"use client";

import { useState } from "react";

export default function SiteVideoButton({ videoSrc }: { videoSrc: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex font-cantarell w-fit items-center gap-3 rounded-full border border-white/25 bg-white px-6 py-3 text-xs font-medium tracking-[0.25em] text-black transition-all duration-600 hover:scale-105"
      >
        View Site Video
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close video"
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors duration-300 hover:border-white/70 hover:text-white"
          >
            ✕
          </button>

          <video
            src={videoSrc}
            controls
            autoPlay
            className="max-h-[85vh] w-full max-w-4xl rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}