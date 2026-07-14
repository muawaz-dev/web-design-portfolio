// Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { scrollToAbout } from "@/lib/scrollToAbout";

const links = [
  { href: "/", label: "Home" },
  { href: "#about", label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

const mid = (links.length - 1) / 2;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    if (sessionStorage.getItem("scrollToAbout") !== "true") return;

    sessionStorage.removeItem("scrollToAbout");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => scrollToAbout());
    });
  }, [pathname]);

  // Close the mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);

    if (pathname === "/") {
      scrollToAbout();
    } else {
      sessionStorage.setItem("scrollToAbout", "true");
      router.push("/");
    }
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex justify-center">
      <div
        className={`relative flex translate-y-6 items-center gap-6 px-8 py-3 transition-transform duration-500 ease-out will-change-transform ${
          scrolled ? "translate-y-4" : "translate-y-6"
        }`}
      >
        <span
          aria-hidden
          className={`absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/10 shadow-lg backdrop-blur-md transition-opacity duration-500 ease-out ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Desktop / tablet nav — unchanged */}
        <ul className="font-tektur [--nav-spread:20px] hidden items-center gap-12 sm:[--nav-spread:35px] md:flex lg:[--nav-spread:50px]">
          {links.map((link, i) => {
            const style = {
              transform: scrolled
                ? "translateX(0)"
                : `translateX(calc(var(--nav-spread) * ${i - mid}))`,
            };
            const className =
              "inline-block whitespace-nowrap text-sm font-medium uppercase tracking-wide text-white transition-transform duration-500 ease-out will-change-transform hover:text-white/70";

            return (
              <li key={link.href}>
                {link.href === "#about" ? (
                  <a
                    href={link.href}
                    onClick={handleAboutClick}
                    style={style}
                    className={className}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} style={style} className={className}>
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="relative flex h-6 w-7 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`h-[2px] w-full bg-white transition-transform duration-300 ease-out ${
              mobileOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-full bg-white transition-opacity duration-300 ease-out ${
              mobileOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-[2px] w-full bg-white transition-transform duration-300 ease-out ${
              mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`fixed inset-x-4 top-[4.5rem] z-40 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D27]/95 shadow-lg backdrop-blur-md transition-all duration-300 ease-out md:hidden ${
          mobileOpen
            ? "max-h-80 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="font-tektur flex flex-col items-center gap-6 py-8">
          {links.map((link) => {
            const className =
              "inline-block text-sm font-medium uppercase tracking-wide text-white transition-colors duration-300 ease-out hover:text-white/70";

            return (
              <li key={link.href}>
                {link.href === "#about" ? (
                  <a href={link.href} onClick={handleAboutClick} className={className}>
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={className}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}