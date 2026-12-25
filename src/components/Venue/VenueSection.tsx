"use client";

import React, { useState } from "react";
import { Check, Copy, MapPin, Navigation, Car, Plane } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

export function VenueSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${weddingConfig.venue.name}, ${weddingConfig.venue.address}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="venue" className="py-24 px-4 sm:px-8 bg-[#FFFDF8] border-t border-[#D9C6A5]/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
            The Destination
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
            Where Our Forever Begins
          </h2>
          <GoldDivider />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-[#F5F0E6] paper-texture border border-[#D9C6A5] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-3xl text-[#344333]">
                {weddingConfig.venue.name}
              </h3>
              <p className="mt-3 flex items-start gap-2.5 text-sm text-[#344333]/85 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#71816A] mt-1 shrink-0" />
                <span>{weddingConfig.venue.address}</span>
              </p>

              <p className="mt-4 text-xs tracking-[0.2em] uppercase text-[#71816A]">
                {weddingConfig.displayDate} &middot; {weddingConfig.displayTime}
              </p>

              <div className="mt-6 space-y-4 pt-6 border-t border-[#D9C6A5]/60 text-sm text-[#344333]/80">
                <div className="flex items-start gap-3">
                  <Car className="w-4 h-4 text-[#71816A] mt-1 shrink-0" />
                  <p>{weddingConfig.venue.parkingInfo}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Plane className="w-4 h-4 text-[#71816A] mt-1 shrink-0" />
                  <p>{weddingConfig.venue.travelInstructions}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={weddingConfig.venue.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#344333] hover:bg-[#71816A] text-[#FFFDF8] text-xs tracking-[0.2em] uppercase border border-[#D9C6A5] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                Get Directions
              </a>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFFDF8] hover:bg-[#E7D8CB]/40 text-[#344333] text-xs tracking-[0.2em] uppercase border border-[#71816A] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#71816A]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Address Copied" : "Copy Address"}
              </button>
            </div>
          </div>

          <div className="border border-[#D9C6A5] bg-[#F5F0E6] p-2 min-h-[320px]">
            <iframe
              title="Wedding Venue Map"
              src={weddingConfig.venue.googleMapsEmbedUrl}
              className="w-full h-full min-h-[300px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
