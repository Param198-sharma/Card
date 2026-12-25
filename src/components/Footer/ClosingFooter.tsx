import React from "react";
import Image from "next/image";
import { weddingConfig } from "@/config/wedding";
import { GoldDivider, MonogramCrest } from "@/components/Botanical/BotanicalOrnaments";

export function ClosingFooter() {
  return (
    <footer className="py-24 px-4 sm:px-8 bg-[#344333] text-[#FFFDF8] text-center relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="mx-auto w-44 sm:w-52 aspect-[4/5] relative border-2 border-[#D9C6A5] p-1.5 bg-[#FFFDF8]/10">
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={weddingConfig.closingPhoto}
              alt={`${weddingConfig.bride.firstName} and ${weddingConfig.groom.firstName}`}
              fill
              sizes="220px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <h2 className="mt-8 font-script text-5xl sm:text-6xl text-[#FFFDF8]">
          {weddingConfig.bride.fullName}
        </h2>
        <p className="font-heading text-2xl italic text-[#D9C6A5] my-1">&amp;</p>
        <h2 className="font-script text-5xl sm:text-6xl text-[#FFFDF8]">
          {weddingConfig.groom.fullName}
        </h2>

        <p className="mt-4 text-xs tracking-[0.28em] uppercase text-[#D9C6A5]">
          {weddingConfig.displayDate}
        </p>

        <GoldDivider />

        <p className="font-heading text-2xl sm:text-3xl italic text-[#F5F0E6]">
          &ldquo;Your presence is the greatest gift.&rdquo;
        </p>
        <p className="mt-2 text-sm text-[#E7D8CB]/85">
          We cannot wait to celebrate this beautiful beginning with you.
        </p>

        <div className="mt-10 inline-flex items-center justify-center bg-[#FFFDF8] rounded-full p-2">
          <MonogramCrest monogram={weddingConfig.monogram} />
        </div>
      </div>
    </footer>
  );
}
