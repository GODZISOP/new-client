"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

interface LogoProps {
  variant?: "dark" | "light";
}

export default function Logo({ variant = "dark" }: LogoProps) {
  const { config } = useSiteConfig();
  const isLight = variant === "light";
  const rawName = config.companyName || "DAILY NEW DEALS LLC";

  const words = rawName.trim().split(/\s+/);
  const hasLlc = words.length > 1 && /^(LLC|L\.L\.C\.|INC\.?|LTD\.?)$/i.test(words[words.length - 1]);
  const mainWord = hasLlc ? words.slice(0, -1).join(" ") : rawName;
  const subWord = hasLlc ? words[words.length - 1] : "FLORIDA LLC";

  if (config.logo) {
    return (
      <div className="flex items-center select-none group">
        <div className="h-8 sm:h-9 max-w-[150px] flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.logo}
            alt={rawName}
            className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  const textColor = isLight ? "#F7E5D9" : "#2E1D14";
  const subColor = isLight ? "#E5A952" : "#B55512";
  const facetStroke = isLight ? "#F7E5D9" : "#4A2E20";

  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      {/* Faceted Ruby/Gemstone Emblem */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:rotate-3"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`ak-gem-${variant}`} x1="6" y1="6" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5A952" />
            <stop offset="55%" stopColor="#D06B1F" />
            <stop offset="100%" stopColor="#9E420F" />
          </linearGradient>
        </defs>
        <path
          d="M24 4L42 17L24 44L6 17L24 4Z"
          fill={`url(#ak-gem-${variant})`}
          fillOpacity={isLight ? "0.28" : "0.18"}
          stroke="#D06B1F"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M6 17H42M24 4L16.5 17L24 44L31.5 17L24 4Z"
          stroke={facetStroke}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className="text-sm sm:text-base font-bold tracking-[0.18em] uppercase"
          style={{ color: textColor }}
        >
          {mainWord}
        </span>
        <span
          className="text-[9px] sm:text-[10px] font-semibold tracking-[0.28em] uppercase mt-0.5"
          style={{ color: subColor }}
        >
          {subWord}
        </span>
      </div>
    </div>
  );
}
