"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { MonogramCrest, EnvelopeBotanicalCluster } from "@/components/Botanical/BotanicalOrnaments";

interface InvitationEnvelopeProps {
  guestName: string | null;
  onOpen: () => void;
}

const GOLD_PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  top: `${10 + ((i * 23) % 78)}%`,
  delay: (i % 5) * 0.12,
  size: i % 3 === 0 ? 6 : 4,
}));

export function InvitationEnvelope({ guestName, onOpen }: InvitationEnvelopeProps) {
  const [opening, setOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, shouldReduceMotion ? 150 : 1250);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={opening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.6, delay: opening ? 0.7 : 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F5F0E6]"
        role="dialog"
        aria-modal="true"
        aria-label="Wedding Invitation Envelope"
      >
        {/* Skip button */}
        <button
          type="button"
          onClick={onOpen}
          className="fixed top-5 right-5 z-50 px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-[#FFFDF8] bg-[#344333]/60 hover:bg-[#344333]/80 backdrop-blur-sm border border-[#D9C6A5]/50 transition-colors cursor-pointer"
        >
          Skip
        </button>

        {/* Left & Right Sage Botanical Doors (Reference Video Aesthetic) */}
        <motion.div
          initial={{ x: 0 }}
          animate={opening ? { x: "-100%" } : { x: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 1.1, ease: [0.65, 0, 0.35, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 sage-botanical-bg border-r-2 border-[#D9C6A5]/80 shadow-2xl overflow-hidden"
        >
          <div className="absolute inset-4 border border-[#D9C6A5]/30 pointer-events-none" />
          <EnvelopeBotanicalCluster className="absolute top-6 left-4 w-40 sm:w-56 opacity-80" />
          <EnvelopeBotanicalCluster className="absolute bottom-6 right-4 w-40 sm:w-56 opacity-70 rotate-180" />
        </motion.div>

        <motion.div
          initial={{ x: 0 }}
          animate={opening ? { x: "100%" } : { x: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 1.1, ease: [0.65, 0, 0.35, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 sage-botanical-bg border-l-2 border-[#D9C6A5]/80 shadow-2xl overflow-hidden"
        >
          <div className="absolute inset-4 border border-[#D9C6A5]/30 pointer-events-none" />
          <EnvelopeBotanicalCluster className="absolute top-6 right-4 w-40 sm:w-56 opacity-80 scale-x-[-1]" />
          <EnvelopeBotanicalCluster className="absolute bottom-6 left-4 w-40 sm:w-56 opacity-70 scale-y-[-1]" />
        </motion.div>

        {/* Gold Particles on Open */}
        {opening && !shouldReduceMotion && (
          <div className="pointer-events-none absolute inset-0 z-30">
            {GOLD_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, scale: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.6], y: -60 }}
                transition={{ duration: 1.1, delay: p.delay, ease: "easeOut" }}
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
                className="absolute rounded-full bg-[#D9C6A5] shadow-[0_0_8px_#D9C6A5]"
              />
            ))}
          </div>
        )}

        {/* Center Scalloped Crest & Invitation Card */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={
            opening
              ? { scale: 1.06, opacity: 0, y: -24 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-20 mx-4 w-full max-w-md bg-[#FFFDF8] paper-texture border border-[#D9C6A5] p-8 sm:p-10 text-center shadow-[0_20px_60px_rgba(52,67,51,0.35)]"
        >
          <div className="border border-[#D9C6A5]/50 p-6 sm:p-8 flex flex-col items-center">
            <MonogramCrest monogram={weddingConfig.monogram} />

            {guestName && (
              <p className="mt-4 font-heading text-lg italic text-[#71816A]">
                Dear {guestName},
              </p>
            )}

            <p className="mt-4 text-xs tracking-[0.28em] uppercase text-[#71816A]">
              A Special Invitation Awaits
            </p>

            <h1 className="mt-3 font-script text-4xl sm:text-5xl text-[#344333]">
              {weddingConfig.bride.firstName} &amp; {weddingConfig.groom.firstName}
            </h1>

            <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#344333]/70">
              {weddingConfig.displayDate}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className="mt-8 w-full sm:w-auto px-7 py-3.5 bg-[#344333] hover:bg-[#71816A] text-[#FFFDF8] text-xs tracking-[0.22em] uppercase border border-[#D9C6A5] transition-all duration-300 shadow-md cursor-pointer"
            >
              Open Your Invitation
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
