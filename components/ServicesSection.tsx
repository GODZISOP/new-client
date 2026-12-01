"use client";

import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function ServicesSection() {
  const { config } = useSiteConfig();
  const cards = config.about?.cards || [];

  const s1 = {
    title: cards[0]?.title && cards[0].title.length > 5
      ? cards[0].title
      : "Wholesale Trade & Distribution",
    desc:
      cards[0]?.description ||
      "Engaging in wholesale trade and distribution of consumer goods and lawful products with authorized brand and supplier partners.",
  };

  const s2 = {
    title: cards[1]?.title && cards[1].title.length > 5
      ? cards[1].title
      : "Product Sourcing & General Trading",
    desc:
      cards[1]?.description ||
      "Product sourcing, import, export, and general trading of consumer goods across verified supply channels.",
  };

  const s3 = {
    title: cards[2]?.title && cards[2].title.length > 5
      ? cards[2].title
      : "E-Commerce & Amazon FBA Retail",
    desc:
      cards[2]?.description ||
      "Operating e-commerce and retail sales on Amazon under the Amazon FBA Wholesale model using inventory sourced from brands and distributors.",
  };

  const s4 = {
    title: cards[3]?.title && cards[3].title.length > 5
      ? cards[3].title
      : "Private Label & Brand Growth",
    desc:
      cards[3]?.description ||
      "Building and managing private label consumer product branding alongside our wholesale trade, import, and export operations.",
  };

  return (
    <section
      id="services"
      className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16"
    >
      {/* Bento Grid matching reference layout in warm terracotta/cream palette */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Top Row Left: Square Photo + Accent Header Block */}
        <div className="md:col-span-5 grid grid-cols-12 gap-4">
          <div className="col-span-4 rounded-3xl overflow-hidden bg-[#edd3c1] aspect-square md:aspect-auto min-h-[110px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cat-face.jpg"
              alt="Wholesale Sourcing"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-8 rounded-3xl bg-[#d06b1f] text-white p-6 flex flex-col justify-center">
            <span className="text-[11px] uppercase tracking-widest text-white/80 font-medium">
              Scope of Operations
            </span>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mt-1">
              Our Services
            </h2>
          </div>
        </div>

        {/* Top Row Right: Card 03 */}
        <div className="md:col-span-7 rounded-3xl bg-[#fbf4ee] border border-[#4a2e20]/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <span className="text-5xl sm:text-6xl font-light text-[#d06b1f] leading-none flex-shrink-0">
            03
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[#2e1d14]">{s3.title}</h3>
            <p className="text-xs sm:text-sm text-[#5f4638] mt-1.5 leading-relaxed">{s3.desc}</p>
          </div>
        </div>

        {/* Bottom Row Left: Card 01 */}
        <div className="md:col-span-4 rounded-3xl bg-[#fbf4ee] border border-[#4a2e20]/10 p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[#2e1d14]">{s1.title}</h3>
            <p className="text-xs sm:text-sm text-[#5f4638] mt-2 leading-relaxed">{s1.desc}</p>
          </div>
          <span className="text-5xl sm:text-6xl font-light text-[#e5a952] leading-none">
            01
          </span>
        </div>

        {/* Bottom Row Center: Warm Tinted Card 02 */}
        <div className="md:col-span-5 rounded-3xl bg-[#edd3c1] border border-[#4a2e20]/10 p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-[#2e1d14]">{s2.title}</h3>
            <p className="text-xs sm:text-sm text-[#4a3529] mt-2 leading-relaxed">{s2.desc}</p>
          </div>
          <div className="flex items-end justify-end">
            <span className="text-5xl sm:text-6xl font-light text-white leading-none">
              02
            </span>
          </div>
        </div>

        {/* Bottom Row Right: Photo + Card 04 */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <div className="rounded-3xl overflow-hidden bg-[#edd3c1] h-28 sm:h-32">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cat-hair.jpg"
              alt="Private Label & Distribution"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 rounded-3xl bg-[#4a2e20] text-[#f7e5d9] p-5 flex flex-col justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-white">{s4.title}</h3>
              <p className="text-xs text-[#f7e5d9]/80 mt-1.5 leading-relaxed">{s4.desc}</p>
            </div>
            <span className="text-3xl font-light text-[#e5a952] leading-none self-end">
              04
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
