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
  const frameBg = isLight ? "#F7E5D9" : "#4A2E20";
  const dStroke = isLight ? "#4A2E20" : "#F7E5D9";

  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      {/* Daily New Deals Rounded Emblem */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="12" fill={frameBg} />
        <rect
          x="6.5"
          y="6.5"
          width="35"
          height="35"
          rx="8.5"
          stroke="#D06B1F"
          strokeWidth="1.8"
          fill="#D06B1F"
          fillOpacity="0.14"
        />
        <path
          d="M15.5 16H23C28.2 16 32 19.4 32 24C32 28.6 28.2 32 23 32H15.5V16Z"
          stroke={dStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 21H23.5C25.5 21 26.8 22.2 26.8 24C26.8 25.8 25.5 27 23.5 27H20.5V21Z"
          fill="#E5A952"
        />
      </svg>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase"
          style={{ color: textColor }}
        >
          {mainWord}
        </span>
        <span
          className="text-[9px] sm:text-[10px] font-semibold tracking-[0.26em] uppercase mt-0.5"
          style={{ color: subColor }}
        >
          {subWord}
        </span>
      </div>
    </div>
  );
}
