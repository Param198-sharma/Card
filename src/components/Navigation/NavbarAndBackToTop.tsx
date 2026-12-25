"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Menu, X } from "lucide-react";
import { weddingConfig } from "@/config/wedding";

const NAV_LINKS = [
  { href: "#story", label: "Our Story" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#venue", label: "Venue" },
  { href: "#rsvp", label: "RSVP" },
  { href: "#guestbook", label: "Blessings" },
];

export function NavbarAndBackToTop() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FFFDF8]/90 backdrop-blur-md border-b border-[#D9C6A5]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="font-script text-2xl sm:text-3xl text-[#344333]"
          >
            {weddingConfig.bride.firstName} &amp; {weddingConfig.groom.firstName}
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs tracking-[0.2em] uppercase text-[#344333] hover:text-[#71816A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden p-2 text-[#344333] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden bg-[#FFFDF8] border-t border-[#D9C6A5]/40 px-6 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs tracking-[0.2em] uppercase text-[#344333] py-1.5"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 p-3 bg-[#344333] hover:bg-[#71816A] text-[#FFFDF8] border border-[#D9C6A5] shadow-md transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
