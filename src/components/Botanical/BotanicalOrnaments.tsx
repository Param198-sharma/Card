import React from "react";

export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-6 ${className}`}>
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#D9C6A5] to-[#D9C6A5]" />
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        className="text-[#D9C6A5] shrink-0"
        aria-hidden="true"
      >
        <path
          d="M14 2C14 8 18 12 25 14C18 16 14 20 14 26C14 20 10 16 3 14C10 12 14 8 14 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <circle cx="14" cy="14" r="2.2" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#D9C6A5] to-[#D9C6A5]" />
    </div>
  );
}

export function BotanicalCorner({
  position = "top-left",
  className = "",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const rotation = {
    "top-left": "rotate-0",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-[-1]",
  }[position];

  return (
    <svg
      width="150"
      height="150"
      viewBox="0 0 150 150"
      fill="none"
      className={`pointer-events-none select-none ${rotation} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M10 138C14 90 36 46 88 20C108 10 128 8 142 10"
        stroke="#71816A"
        strokeWidth="1.3"
        strokeOpacity="0.55"
      />
      <path
        d="M18 112C24 76 48 44 98 26"
        stroke="#D9C6A5"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M32 90C18 78 18 58 32 48C44 60 44 78 32 90Z"
        fill="#71816A"
        fillOpacity="0.22"
        stroke="#71816A"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M64 52C54 34 60 18 76 14C84 28 78 44 64 52Z"
        fill="#71816A"
        fillOpacity="0.18"
        stroke="#71816A"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M44 108C56 96 76 98 84 112C70 120 54 118 44 108Z"
        fill="#D9C6A5"
        fillOpacity="0.3"
        stroke="#D9C6A5"
        strokeWidth="1"
      />
      <path
        d="M94 34C102 22 118 20 128 30C116 40 102 42 94 34Z"
        fill="#E7D8CB"
        fillOpacity="0.55"
        stroke="#D9C6A5"
        strokeWidth="0.9"
      />
      <circle cx="110" cy="18" r="3" fill="#D9C6A5" fillOpacity="0.8" />
      <circle cx="20" cy="116" r="2.5" fill="#D9C6A5" fillOpacity="0.8" />
    </svg>
  );
}

/**
 * Rich botanical foliage cluster for the sage envelope doors (reference video inspired).
 */
export function EnvelopeBotanicalCluster({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M25 245C45 180 85 110 175 35"
        stroke="#D9C6A5"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M52 195C28 175 30 142 54 128C72 146 72 178 52 195Z"
        fill="#FFFDF8"
        fillOpacity="0.12"
        stroke="#D9C6A5"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M84 150C106 135 134 142 144 166C120 176 96 168 84 150Z"
        fill="#344333"
        fillOpacity="0.28"
        stroke="#D9C6A5"
        strokeWidth="1"
        strokeOpacity="0.4"
      />
      <path
        d="M110 105C88 86 92 54 118 42C134 62 130 92 110 105Z"
        fill="#FFFDF8"
        fillOpacity="0.14"
        stroke="#D9C6A5"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <path
        d="M148 68C168 54 194 60 202 82C180 90 158 84 148 68Z"
        fill="#D9C6A5"
        fillOpacity="0.22"
        stroke="#D9C6A5"
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      <circle cx="178" cy="34" r="3" fill="#D9C6A5" fillOpacity="0.65" />
      <circle cx="72" cy="212" r="2.5" fill="#D9C6A5" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Draped ivory & champagne-gold canopy arch for the top of the Hero invitation card.
 */
export function DrapedCanopyArch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 110"
      preserveAspectRatio="none"
      fill="none"
      className={`w-full h-14 sm:h-20 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 0H800V22C710 68 620 76 530 28C460 66 340 66 270 28C180 76 90 68 0 22V0Z"
        fill="#E7D8CB"
        fillOpacity="0.55"
      />
      <path
        d="M0 22C90 68 180 76 270 28C340 66 460 66 530 28C620 76 710 68 800 22"
        stroke="#D9C6A5"
        strokeWidth="1.5"
      />
      <path
        d="M0 10C95 54 185 60 270 16C345 52 455 52 530 16C615 60 705 54 800 10"
        stroke="#D9C6A5"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeDasharray="4 4"
      />
      <circle cx="270" cy="28" r="4" fill="#D9C6A5" />
      <circle cx="530" cy="28" r="4" fill="#D9C6A5" />
      <circle cx="400" cy="56" r="4.5" fill="#71816A" fillOpacity="0.7" stroke="#D9C6A5" strokeWidth="1" />
    </svg>
  );
}

/**
 * Symmetrical botanical floral & foliage border for the bottom of the Hero card.
 */
export function GardenFloralBorder({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 90"
      fill="none"
      className={`w-full h-14 sm:h-20 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M40 75C160 75 260 35 400 35C540 35 640 75 760 75"
        stroke="#71816A"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M90 68C190 68 280 46 400 46C520 46 610 68 710 68"
        stroke="#D9C6A5"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      {/* Left & Right Botanical Leaves */}
      <path d="M180 60C165 44 172 28 192 26C198 42 192 54 180 60Z" fill="#71816A" fillOpacity="0.22" stroke="#71816A" strokeWidth="0.9" />
      <path d="M250 48C238 32 246 18 264 18C268 32 262 44 250 48Z" fill="#D9C6A5" fillOpacity="0.35" stroke="#D9C6A5" strokeWidth="0.9" />
      <path d="M620 60C635 44 628 28 608 26C602 42 608 54 620 60Z" fill="#71816A" fillOpacity="0.22" stroke="#71816A" strokeWidth="0.9" />
      <path d="M550 48C562 32 554 18 536 18C532 32 538 44 550 48Z" fill="#D9C6A5" fillOpacity="0.35" stroke="#D9C6A5" strokeWidth="0.9" />
      {/* Center Lotus/Floral Crest */}
      <path d="M400 12C408 26 418 34 400 50C382 34 392 26 400 12Z" fill="#E7D8CB" stroke="#D9C6A5" strokeWidth="1.2" />
      <path d="M380 34C390 32 396 38 400 50C386 48 380 42 380 34Z" fill="#71816A" fillOpacity="0.25" stroke="#71816A" strokeWidth="0.9" />
      <path d="M420 34C410 32 404 38 400 50C414 48 420 42 420 34Z" fill="#71816A" fillOpacity="0.25" stroke="#71816A" strokeWidth="0.9" />
      <circle cx="320" cy="40" r="3" fill="#D9C6A5" />
      <circle cx="480" cy="40" r="3" fill="#D9C6A5" />
    </svg>
  );
}

export function MonogramCrest({ monogram }: { monogram: string }) {
  return (
    <div className="relative inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full text-[#D9C6A5]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.85" />
        <circle
          cx="60"
          cy="60"
          r="48"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="3 3"
          strokeOpacity="0.7"
        />
        <path
          d="M60 4L63 10L60 16L57 10L60 4ZM60 104L63 110L60 116L57 110L60 104ZM4 60L10 57L16 60L10 63L4 60ZM104 60L110 57L116 60L110 63L104 60Z"
          fill="currentColor"
          fillOpacity="0.75"
        />
      </svg>
      <span className="font-heading text-2xl sm:text-3xl tracking-widest text-[#344333]">
        {monogram}
      </span>
    </div>
  );
}
