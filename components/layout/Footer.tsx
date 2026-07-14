"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { scrollToAbout } from "@/lib/scrollToAbout";
import { FaInstagram, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (pathname === "/") {
      scrollToAbout();
    } else {
      sessionStorage.setItem("scrollToAbout", "true");
      router.push("/");
    }
  };

  return (
    <footer className="relative z-100 -mt-[100vh] flex h-screen w-full flex-col justify-between overflow-hidden bg-[#0A0D27] px-6 pb-8 pt-16 sm:px-10 lg:px-16">
     {/* ── giant headline + socials ─────────────────────────────── */}
<div className="flex flex-1 flex-col justify-center gap-10 lg:flex-row lg:items-center lg:justify-between">
  <h2 className="font-tektur text-[13vw] font-bold leading-[0.95] tracking-tight text-white sm:text-[11vw] lg:text-[9vw]">
    Let&apos;s build
    <br />
    something<span className="text-[#E72D01]">.</span>
  </h2>

  <div className="flex items-center gap-8 lg:flex-col lg:items-end lg:gap-10">
    <a
      href="https://www.linkedin.com/in/muawaz-ahmad/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="text-white/60 transition-colors duration-300 hover:text-white"
    >
      <FaLinkedin size={44} />
    </a>

    <a
      href="https://github.com/muawaz-dev"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      className="text-white/60 transition-colors duration-300 hover:text-white"
    >
      <FaGithub size={44} />
    </a>

    <a
      href="https://www.instagram.com/muawaz_dev"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="text-white/60 transition-colors duration-300 hover:text-white"
    >
      <FaInstagram size={44} />
    </a>
  </div>
</div>

      {/* ── nav + contact row ──────────────────────────── */}
      <div className="flex flex-col gap-10 py-6  border-t border-white/15 sm:flex-row items-center sm:justify-between">
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          <Link
            href="/"
            className="font-cantarell text-sm uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-white"
          >
            Home
          </Link>

          <a
            href="#about"
            onClick={handleAboutClick}
            className="font-cantarell text-sm uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-white"
          >
            About
          </a>

          <Link
            href="/case-studies"
            className="font-cantarell text-sm uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-white"
          >
            Case Studies
          </Link>

          <Link
            href="/contact"
            className="font-cantarell text-sm uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-white"
          >
            Contact
          </Link>
        </nav>

        <div className="flex flex-col gap-2 my-4 sm:items-end">
          <a
            href="mailto:hello@muawaz.dev"
            className="flex items-center gap-2 font-cantarell text-sm text-white/70 transition-colors duration-300 hover:text-white"
          >
            <FaEnvelope size={14} />
            muawaz8@gmail.com
          </a>
        </div>
      </div>

      {/* ── bottom row ─────────────────────────────────── */}
      <div className="flex flex-col-reverse pt-4 items-start gap-4 border-t border-white/15 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-cantarell text-xs tracking-[0.15em] text-white/40">
          © {new Date().getFullYear()} Muawaz Ahmad. All rights reserved.
        </span>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 font-cantarell text-xs uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-white"
        >
          Back to top
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-colors duration-300">
            ↑
          </span>
        </button>
      </div>
    </footer>
  );
}