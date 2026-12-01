"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function FaqSection() {
  const { config } = useSiteConfig();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const companyName = config.companyName || "DAILY NEW DEALS LLC";

  const faqs = [
    {
      q: "Are all products sourced from authorized brands & distributors?",
      a: `Yes. ${companyName} procures consumer goods and personal care products exclusively through authorized brand partners and verified wholesale distributors with full supply-chain documentation.`,
    },
    {
      q: "Do you supply retail-ready and Amazon FBA compliant inventory?",
      a: "All products in our catalog—including lip care, body scrubs, hair care, and facial serums—are prepared to meet retail and Amazon FBA wholesale quality and packaging standards.",
    },
    {
      q: "Can brands and suppliers partner for wholesale or private label?",
      a: `Yes. Alongside wholesale trade and distribution, ${companyName} collaborates on product sourcing, private label branding, import, export, and general trading.`,
    },
    {
      q: "How can I request wholesale pricing or bulk case quantities?",
      a: "Click any product to view its detail page, add items to your Inquiry Bag, or submit a direct inquiry through the contact form below. Our purchasing team responds promptly.",
    },
    {
      q: "What product categories do you currently focus on?",
      a: "Our active catalog covers lip care, body care, hair care, facial skincare, and curated multi-pack consumer essentials ready for e-commerce and retail distribution.",
    },
  ];

  return (
    <section
      id="faqs"
      className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Product Visual */}
        <div className="lg:col-span-6">
          <div className="p-3 sm:p-4 rounded-3xl bg-[#fbf4ee] border border-[#4a2e20]/10 shadow-sm">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#edd3c1]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/banner-scrub.jpg"
                alt={`${companyName} Product Highlights`}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Right: Clean Editorial FAQ Accordion */}
        <div className="lg:col-span-6 flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#b55512] mb-1.5">
            Questions &amp; Quality Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#2e1d14] tracking-tight mb-5">
            Frequently Asked Questions
          </h2>

          <div className="border-t border-[#4a2e20]/20">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border-b border-[#4a2e20]/20">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="text-xs sm:text-sm font-medium text-[#2e1d14] group-hover:text-[#b55512] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7a5d4d] flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#b55512]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 pr-6 text-xs sm:text-[13px] text-[#5f4638] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
