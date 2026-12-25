"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

export function GallerySection() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const photos = weddingConfig.gallery;

  const close = () => setSelectedIdx(null);
  const prev = () =>
    setSelectedIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  const next = () =>
    setSelectedIdx((i) => (i === null ? null : (i + 1) % photos.length));

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <section id="gallery" className="py-24 px-4 sm:px-8 bg-[#F5F0E6] paper-texture">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
            Captured Memories
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
            Moments of Us
          </h2>
          <GoldDivider />
        </div>

        {/* Editorial Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`group relative overflow-hidden border border-[#D9C6A5] bg-[#FFFDF8] p-2 text-left cursor-pointer ${
                photo.featured ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  photo.featured ? "aspect-[4/5] lg:h-full" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 32vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#344333]/95 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute top-5 right-5 p-2 text-[#FFFDF8] hover:text-[#D9C6A5] cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>

            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 p-2 text-[#FFFDF8] hover:text-[#D9C6A5] cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="relative w-full max-w-3xl aspect-[4/5] max-h-[85vh]">
              <Image
                src={photos[selectedIdx].src}
                alt={photos[selectedIdx].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 p-2 text-[#FFFDF8] hover:text-[#D9C6A5] cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
