import React from "react";

interface BrandLogoProps {
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <div
      className="inline-flex items-center gap-2 min-w-0 select-none"
      aria-label="FIGXO – Fight Zero-Click. Fix Your Traffic."
    >
      {/* Tactical War-Room Shield Emblem: Dark Green Army + Camo + Red Commando + Gold */}
      <svg
        viewBox="0 0 40 40"
        className={`${compact ? "w-8 h-8" : "w-9 h-9"} shrink-0 drop-shadow-xs`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="asc-armor" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#354723" />
            <stop offset="50%" stopColor="#16210d" />
            <stop offset="100%" stopColor="#2b3a1c" />
          </linearGradient>
          <clipPath id="asc-shield-clip">
            <path d="M20 4.5L32.5 9.2V19.6C32.5 27.6 27.1 33.4 20 35.8C12.9 33.4 7.5 27.6 7.5 19.6V9.2L20 4.5Z" />
          </clipPath>
        </defs>

        {/* Outer Dark Green Army Armor Bevel + Gold Rim */}
        <path
          d="M20 2L35 7.7V19.8C35 29.1 28.6 35.7 20 38.4C11.4 35.7 5 29.1 5 19.8V7.7L20 2Z"
          fill="url(#asc-armor)"
          stroke="#f59e0b"
          strokeWidth="1.35"
        />

        {/* Inner Camouflage Plate + Red Commando Stripe */}
        <g clipPath="url(#asc-shield-clip)">
          {/* Green Berets Woodland Camo (default, pale-white, dark-navy, dark-green) */}
          <g className="brand-camo-woodland">
            <rect x="6" y="4" width="28" height="33" fill="#2d401c" />
            <path
              d="M6 7C11 6 15 11 12 15C9 19 5 16 6 12Z"
              fill="#4f6632"
            />
            <path
              d="M20 4C25 5 29 9 27 14C25 18 18 15 17 10Z"
              fill="#1b2910"
            />
            <path
              d="M11 22C16 19 22 21 21 27C20 32 13 33 9 28Z"
              fill="#7c6d48"
            />
            <path
              d="M24 20C30 18 34 22 33 28C32 33 25 34 22 29Z"
              fill="#3f3121"
            />
            <path
              d="M15 30C19 28 24 31 23 36H12Z"
              fill="#1b2910"
            />
            <path
              d="M27 7C31 6 34 10 33 14C30 15 26 12 27 7Z"
              fill="#657a3c"
            />
          </g>

          {/* Desert Ops Camo (active in desert-storm theme) */}
          <g className="brand-camo-desert">
            <rect x="6" y="4" width="28" height="33" fill="#c9ae82" />
            <path
              d="M6 7C11 6 15 11 12 15C9 19 5 16 6 12Z"
              fill="#8f6d43"
            />
            <path
              d="M20 4C25 5 29 9 27 14C25 18 18 15 17 10Z"
              fill="#4b5a2b"
            />
            <path
              d="M11 22C16 19 22 21 21 27C20 32 13 33 9 28Z"
              fill="#5e462d"
            />
            <path
              d="M24 20C30 18 34 22 33 28C32 33 25 34 22 29Z"
              fill="#38471f"
            />
            <path
              d="M15 30C19 28 24 31 23 36H12Z"
              fill="#7a5d38"
            />
            <path
              d="M27 7C31 6 34 10 33 14C30 15 26 12 27 7Z"
              fill="#dfd0b2"
            />
          </g>

          {/* Bold Red Commando Diagonal Sash */}
          <path d="M5 24L35 12V19L5 31Z" fill="#c81e1e" opacity="0.96" />
          {/* Hazard Gold Trim Lines */}
          <path d="M5 22.3L35 10.3V12L5 24Z" fill="#facc15" />
          <path d="M5 31L35 19V20.6L5 32.6Z" fill="#facc15" />
          {/* Subtle Top Armor Sheen */}
          <path
            d="M20 4.5L32.5 9.2V13.8L20 9.4L7.5 13.8V9.2L20 4.5Z"
            fill="#ffffff"
            opacity="0.16"
          />
        </g>

        {/* Center Dark Green Army Crosshair Medallion + Gold Star */}
        <circle
          cx="20"
          cy="19.5"
          r="5.1"
          fill="#18240f"
          stroke="#facc15"
          strokeWidth="1.25"
        />
        <path
          d="M20 12.6V15.3M20 23.7V26.4M13.1 19.5H15.8M24.2 19.5H26.9"
          stroke="#fef08a"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <polygon
          points="20,16.1 21.1,18.4 23.6,18.7 21.8,20.4 22.3,22.9 20,21.6 17.7,22.9 18.2,20.4 16.4,18.7 18.9,18.4"
          fill="#facc15"
        />
      </svg>

      {/* Unified Military Nameplate: Exact equal width for FIGXO and FIGURE IT. FIX IT. */}
      {!compact && (
        <div className="brand-nameplate inline-flex flex-col items-stretch overflow-hidden rounded-[4px] leading-none shrink-0">
          {/* Top Bar: Army Stencil on Camouflage + Dark Green Army Backing */}
          <span className="brand-ammo-plate font-stencil brand-shield-title px-3 pt-[4px] pb-[3px] text-[18.5px] leading-none whitespace-nowrap text-center">
            FIGXO
          </span>

          {/* Bottom Bar: Full-width Red Commando Box flanked by Golden Stars */}
          <span className="brand-commander-box w-full inline-flex items-center justify-between gap-1 px-1.5 py-[2.5px] text-[7.5px] font-mono font-extrabold tracking-[0.04em] uppercase leading-none whitespace-nowrap">
            <svg
              viewBox="0 0 12 12"
              className="w-[7.5px] h-[7.5px] shrink-0"
              aria-hidden="true"
            >
              <polygon
                points="6,0.6 7.5,4.1 11.4,4.4 8.4,6.9 9.3,10.7 6,8.7 2.7,10.7 3.6,6.9 0.6,4.4 4.5,4.1"
                fill="#facc15"
                stroke="#713f12"
                strokeWidth="0.6"
              />
            </svg>
            <span className="leading-none">FIGURE IT. FIX IT.</span>
            <svg
              viewBox="0 0 12 12"
              className="w-[7.5px] h-[7.5px] shrink-0"
              aria-hidden="true"
            >
              <polygon
                points="6,0.6 7.5,4.1 11.4,4.4 8.4,6.9 9.3,10.7 6,8.7 2.7,10.7 3.6,6.9 0.6,4.4 4.5,4.1"
                fill="#facc15"
                stroke="#713f12"
                strokeWidth="0.6"
              />
            </svg>
          </span>
        </div>
      )}
    </div>
  );
};
