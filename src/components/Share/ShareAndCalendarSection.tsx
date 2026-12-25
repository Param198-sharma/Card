"use client";

import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CalendarPlus, Check, Copy, Share2 } from "lucide-react";
import { weddingConfig } from "@/config/wedding";
import { formatGoogleCalendarUrl } from "@/lib/utils";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

export function ShareAndCalendarSection() {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [shareUrl, setShareUrl] = useState("https://example.com");

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const calendarUrl = formatGoogleCalendarUrl({
    title: `${weddingConfig.bride.firstName} & ${weddingConfig.groom.firstName} Wedding`,
    startISO: weddingConfig.weddingDateISO,
    endISO: new Date(
      new Date(weddingConfig.weddingDateISO).getTime() + 4 * 60 * 60 * 1000
    ).toISOString(),
    location: `${weddingConfig.venue.name}, ${weddingConfig.venue.address}`,
    details: `Join us to celebrate the wedding of ${weddingConfig.bride.fullName} & ${weddingConfig.groom.fullName}.`,
  });

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `You are warmly invited to the wedding of ${weddingConfig.bride.firstName} & ${weddingConfig.groom.firstName} on ${weddingConfig.displayDate}. View invitation: ${shareUrl}`
  )}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section className="py-20 px-4 sm:px-8 bg-[#FFFDF8] border-t border-[#D9C6A5]/40">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
          Save &amp; Share
        </p>
        <h2 className="mt-2 font-heading text-3xl sm:text-4xl text-[#344333]">
          Keep This Invitation Handy
        </h2>
        <GoldDivider />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#344333] hover:bg-[#71816A] text-[#FFFDF8] text-xs tracking-[0.2em] uppercase border border-[#D9C6A5] transition-colors"
          >
            <CalendarPlus className="w-4 h-4" />
            Add to Google Calendar
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#71816A] hover:bg-[#344333] text-[#FFFDF8] text-xs tracking-[0.2em] uppercase border border-[#D9C6A5] transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Share on WhatsApp
          </a>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5F0E6] hover:bg-[#E7D8CB]/60 text-[#344333] text-xs tracking-[0.2em] uppercase border border-[#D9C6A5] transition-colors cursor-pointer"
          >
            {copiedUrl ? <Check className="w-4 h-4 text-[#71816A]" /> : <Copy className="w-4 h-4" />}
            {copiedUrl ? "Link Copied" : "Copy Invitation Link"}
          </button>
        </div>

        <div className="mt-10 inline-flex flex-col items-center bg-[#F5F0E6] border border-[#D9C6A5] p-6">
          <QRCodeSVG value={shareUrl} size={120} fgColor="#344333" bgColor="#F5F0E6" />
          <p className="mt-3 text-[11px] tracking-[0.2em] uppercase text-[#71816A]">
            Scan to Open Invitation
          </p>
        </div>
      </div>
    </section>
  );
}
