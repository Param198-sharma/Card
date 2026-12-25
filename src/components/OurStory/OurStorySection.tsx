"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

export function OurStorySection() {
  return (
    <section id="story" className="py-24 px-4 sm:px-8 bg-[#F5F0E6] paper-texture">
      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
            Our Journey
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
            Two Hearts, One Beautiful Journey
          </h2>
          <GoldDivider />
        </div>

        {/* Bride & Groom Equal Prominence Portraits */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-[#FFFDF8] border border-[#D9C6A5] p-6 text-center shadow-sm"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9C6A5]/60">
              <Image
                src={weddingConfig.bride.photo}
                alt={weddingConfig.bride.fullName}
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover object-top"
              />
            </div>
            <h3 className="mt-5 font-script text-4xl text-[#344333]">
              {weddingConfig.bride.fullName}
            </h3>
            <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#71816A]">
              {weddingConfig.bride.parents}
            </p>
            <p className="mt-3 text-sm text-[#344333]/80 leading-relaxed">
              {weddingConfig.bride.bio}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-[#FFFDF8] border border-[#D9C6A5] p-6 text-center shadow-sm"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D9C6A5]/60">
              <Image
                src={weddingConfig.groom.photo}
                alt={weddingConfig.groom.fullName}
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover object-top"
              />
            </div>
            <h3 className="mt-5 font-script text-4xl text-[#344333]">
              {weddingConfig.groom.fullName}
            </h3>
            <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#71816A]">
              {weddingConfig.groom.parents}
            </p>
            <p className="mt-3 text-sm text-[#344333]/80 leading-relaxed">
              {weddingConfig.groom.bio}
            </p>
          </motion.div>
        </div>

        {/* Vertical Timeline */}
        <div className="mt-20 relative">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#D9C6A5] -translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {weddingConfig.story.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="w-full md:w-1/2 bg-[#FFFDF8] border border-[#D9C6A5] p-6 sm:p-8 shadow-sm">
                    <span className="text-xs tracking-[0.24em] uppercase text-[#71816A]">
                      {item.date}
                    </span>
                    <h3 className="mt-2 font-subheading text-2xl text-[#344333]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#344333]/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="hidden md:flex items-center justify-center w-4 h-4 rounded-full bg-[#71816A] border-2 border-[#D9C6A5] z-10 shrink-0" />

                  <div className="w-full md:w-1/2">
                    {item.image && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D9C6A5] bg-[#FFFDF8] p-2">
                        <div className="relative w-full h-full overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 90vw, 420px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
