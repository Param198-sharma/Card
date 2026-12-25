"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { BotanicalCorner, GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

export function EventsSection() {
  return (
    <section id="events" className="py-24 px-4 sm:px-8 bg-[#FFFDF8] border-t border-[#D9C6A5]/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
            Itinerary
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
            The Wedding Celebrations
          </h2>
          <GoldDivider />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {weddingConfig.events.map((event, idx) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="relative bg-[#F5F0E6] paper-texture border border-[#D9C6A5] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <BotanicalCorner
                position={idx % 2 === 0 ? "top-right" : "top-left"}
                className="absolute top-1 right-1 w-16 h-16 opacity-60"
              />

              <div>
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#71816A]">
                  {event.subtitle || "Celebration"}
                </span>
                <h3 className="mt-2 font-heading text-3xl text-[#344333]">
                  {event.title}
                </h3>

                <div className="mt-5 space-y-2.5 text-sm text-[#344333]/85">
                  <p className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#71816A] shrink-0" />
                    <span>{event.date}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#71816A] shrink-0" />
                    <span>{event.time}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#71816A] shrink-0" />
                    <span>{event.venue}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#71816A] shrink-0" />
                    <span>Dress Code: {event.dressCode}</span>
                  </p>
                </div>

                <p className="mt-5 text-sm text-[#344333]/75 leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#D9C6A5]/50">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#344333] hover:text-[#71816A] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  View Location
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
