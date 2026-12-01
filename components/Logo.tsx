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
  const subWord = hasLlc ? words[words.length - 1] : "GLOBAL";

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
  const horizonColor = isLight ? "#F7E5D9" : "#4A2E20";
  const ringBg = isLight ? "rgba(247,229,217,0.08)" : "rgba(208,107,31,0.08)";

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 select-none group min-w-0">
      {/* Inspiring Rising-Horizon & Global Emblem */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7 sm:w-10 sm:h-10 flex-shrink-0 transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`dnd-sun-${variant}`} x1="12" y1="12" x2="38" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F2B863" />
            <stop offset="55%" stopColor="#D06B1F" />
            <stop offset="100%" stopColor="#9A3F12" />
          </linearGradient>
        </defs>

        {/* Outer Global Ring */}
        <circle
          cx="24"
          cy="24"
          r="20.5"
          fill={ringBg}
          stroke={`url(#dnd-sun-${variant})`}
          strokeWidth="1.9"
        />

        {/* Rising Sun / Daily Deal Dome */}
        <path
          d="M13.5 25C13.5 18.8 18.2 14.5 24 14.5C29.8 14.5 34.5 18.8 34.5 25"
          fill={`url(#dnd-sun-${variant})`}
        />

        {/* Sun Rays (Daily Freshness) */}
        <path
          d="M24 8.5V11.2M13.2 12.6L15.1 14.6M34.8 12.6L32.9 14.6"
          stroke="#E5A952"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Global Horizon Curve */}
        <path
          d="M8.5 27.5C15.5 23.5 32.5 23.5 39.5 27.5"
          stroke={horizonColor}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Lower Latitude Arc */}
        <path
          d="M14.5 33.5C19 35.8 29 35.8 33.5 33.5"
          stroke={`url(#dnd-sun-${variant})`}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>

      {/* Editorial Brand Wordmark */}
      <div className="flex flex-col leading-none min-w-0">
        <span
          className="text-[11px] sm:text-[15px] font-bold tracking-[0.12em] sm:tracking-[0.16em] uppercase truncate"
          style={{
            color: textColor,
            fontFamily: "Georgia, 'Times New Roman', serif",
          }}
        >
          {mainWord}
        </span>
        <div className="flex items-center gap-1.5 mt-0.5 sm:mt-1">
          <span className="w-2.5 sm:w-3 h-[1.5px] rounded-full bg-[#D06B1F] flex-shrink-0" />
          <span
            className="text-[8px] sm:text-[10px] font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase truncate"
            style={{ color: subColor }}
          >
            {subWord} &bull; GLOBAL
          </span>
        </div>
      </div>
    </div>
  );
}
