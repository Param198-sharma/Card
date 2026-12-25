"use client";

import React, { useEffect, useState } from "react";
import { weddingConfig } from "@/config/wedding";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isZero: boolean;
}

function calculateTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isZero: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isZero: false,
  };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(weddingConfig.weddingDateISO));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingConfig.weddingDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Seconds", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <section className="py-20 px-4 sm:px-8 bg-[#FFFDF8] border-y border-[#D9C6A5]/40">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
          Save The Date
        </p>
        <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
          Counting Down to Forever
        </h2>
        <GoldDivider />

        {timeLeft?.isZero ? (
          <p className="mt-8 font-script text-5xl text-[#71816A]">
            Today is the day!
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="bg-[#F5F0E6] border border-[#D9C6A5] py-6 px-4 shadow-sm"
              >
                <span className="block font-heading text-4xl sm:text-5xl text-[#344333]">
                  {String(unit.value).padStart(2, "0")}
                </span>
                <span className="mt-2 block text-[11px] tracking-[0.24em] uppercase text-[#71816A]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
