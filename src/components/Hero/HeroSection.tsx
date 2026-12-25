"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import {
  BotanicalCorner,
  DrapedCanopyArch,
  GardenFloralBorder,
  GoldDivider,
} from "@/components/Botanical/BotanicalOrnaments";

interface HeroSectionProps {
  guestName: string | null;
}

export function HeroSection({ guestName }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-8 bg-[#F5F0E6] paper-texture overflow-hidden"
    >
      {/* Delicate Botanical Corners */}
      <BotanicalCorner position="top-left" className="absolute top-2 left-2 w-24 h-24 sm:w-36 sm:h-36 opacity-80" />
      <BotanicalCorner position="top-right" className="absolute top-2 right-2 w-24 h-24 sm:w-36 sm:h-36 opacity-80" />
      <BotanicalCorner position="bottom-left" className="absolute bottom-2 left-2 w-24 h-24 sm:w-36 sm:h-36 opacity-80" />
      <BotanicalCorner position="bottom-right" className="absolute bottom-2 right-2 w-24 h-24 sm:w-36 sm:h-36 opacity-80" />

      <div className="relative z-10 max-w-5xl w-full mx-auto bg-[#FFFDF8]/95 border border-[#D9C6A5] p-4 sm:p-8 md:p-12 shadow-[0_18px_55px_rgba(52,67,51,0.12)] overflow-hidden">
        {/* Draped Canopy Arch at Top (Reference Video Aesthetic) */}
        <DrapedCanopyArch className="-mx-4 sm:-mx-8 md:-mx-12 -mt-4 sm:-mt-8 md:-mt-12 mb-4" />

        <div className="border border-[#D9C6A5]/55 p-5 sm:p-10 text-center relative">
          {/* Subtle Gold Corner Diamonds */}
          <span className="absolute -top-1.5 -left-1.5 w-3 h-3 rotate-45 bg-[#D9C6A5]" aria-hidden="true" />
          <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rotate-45 bg-[#D9C6A5]" aria-hidden="true" />
          <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 rotate-45 bg-[#D9C6A5]" aria-hidden="true" />
          <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 rotate-45 bg-[#D9C6A5]" aria-hidden="true" />
          {guestName && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-4 font-heading text-xl sm:text-2xl italic text-[#71816A]"
            >
              Dear {guestName},
            </motion.p>
          )}

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-xs sm:text-sm tracking-[0.28em] uppercase text-[#71816A]"
          >
            Together With Their Families
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-6 space-y-1"
          >
            <h1 className="font-script text-5xl sm:text-7xl md:text-8xl text-[#344333] leading-tight">
              {weddingConfig.bride.fullName}
            </h1>
            <p className="font-heading text-2xl sm:text-3xl italic text-[#D9C6A5] py-1">
              &amp;
            </p>
            <h2 className="font-script text-5xl sm:text-7xl md:text-8xl text-[#344333] leading-tight">
              {weddingConfig.groom.fullName}
            </h2>
          </motion.div>

          <GoldDivider />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-xs sm:text-sm tracking-[0.25em] uppercase text-[#344333]/85"
          >
            Joyfully Invite You To Celebrate Their Wedding
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-3 font-heading text-2xl sm:text-3xl text-[#71816A] tracking-wide"
          >
            {weddingConfig.displayDate} &middot; {weddingConfig.venue.city}
          </motion.p>

          {/* Featured Couple Photograph in Luxury Botanical Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-10 mx-auto max-w-md relative"
          >
            <div className="relative p-3 border-2 border-[#D9C6A5] bg-[#F5F0E6] shadow-xl">
              <div className="border border-[#71816A]/35 p-1.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={weddingConfig.heroPhoto}
                    alt={`${weddingConfig.bride.firstName} and ${weddingConfig.groom.firstName}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 440px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#rsvp"
              className="px-8 py-3 bg-[#344333] hover:bg-[#71816A] text-[#FFFDF8] text-xs tracking-[0.22em] uppercase border border-[#D9C6A5] transition-colors shadow-sm"
            >
              RSVP Now
            </a>
            <a
              href="#events"
              className="px-8 py-3 bg-transparent hover:bg-[#E7D8CB]/50 text-[#344333] text-xs tracking-[0.22em] uppercase border border-[#71816A] transition-colors"
            >
              View Celebrations
            </a>
          </div>
        </div>

        {/* Symmetrical Garden Floral Border at Bottom */}
        <GardenFloralBorder className="mt-6" />
      </div>
    </section>
  );
}
