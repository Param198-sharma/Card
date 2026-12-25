import React from "react";
import { weddingConfig } from "@/config/wedding";
import { GoldDivider } from "@/components/Botanical/BotanicalOrnaments";

export function DressCodeSection() {
  return (
    <section id="dress-code" className="py-24 px-4 sm:px-8 bg-[#F5F0E6] paper-texture">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs tracking-[0.28em] uppercase text-[#71816A]">
          Dress Code
        </p>
        <h2 className="mt-2 font-heading text-4xl sm:text-5xl text-[#344333]">
          {weddingConfig.dressCode.title}
        </h2>
        <GoldDivider />
        <p className="mt-4 text-sm sm:text-base text-[#344333]/80 max-w-2xl mx-auto leading-relaxed">
          {weddingConfig.dressCode.subtitle}
        </p>

        {/* Colour Swatches */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-6">
          {weddingConfig.dressCode.palette.map((color) => (
            <div key={color.name} className="flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full border-2 border-[#D9C6A5] shadow-sm"
                style={{ backgroundColor: color.hex }}
                aria-label={color.name}
              />
              <p className="mt-3 font-subheading text-sm text-[#344333]">
                {color.name}
              </p>
              <p className="text-xs text-[#71816A]">{color.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
          <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-6">
            <h3 className="font-subheading text-lg text-[#344333]">For Ladies</h3>
            <p className="mt-2 text-sm text-[#344333]/80 leading-relaxed">
              {weddingConfig.dressCode.ladiesNote}
            </p>
          </div>
          <div className="bg-[#FFFDF8] border border-[#D9C6A5] p-6">
            <h3 className="font-subheading text-lg text-[#344333]">For Gentlemen</h3>
            <p className="mt-2 text-sm text-[#344333]/80 leading-relaxed">
              {weddingConfig.dressCode.gentlemenNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
