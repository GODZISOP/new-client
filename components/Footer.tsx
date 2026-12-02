"use client";

import React from "react";
import Link from "next/link";
import { useSiteConfig } from "@/context/SiteConfigContext";
import Logo from "./Logo";

export default function Footer() {
  const { config } = useSiteConfig();
  const companyName = config.companyName || "DAILY NEW DEALS LLC";
  const ownerName = config.ownerFullName || config.ownerName || "Yasir Bashir";
  const email = config.email || "Info.Dailynewdeals@gmail.com";
  const phone = config.phonePrimary || "+1 (512) 678-5674";
  const fullAddress =
    config.address?.full || "1317 EDGEWATER DR #5401, ORLANDO, FL. US 32804";
  const jurisdiction = config.address?.jurisdiction || "Florida LLC • Filing #L26000125711";

  return (
    <footer className="w-full bg-[#4a2e20] text-[#f7e5d9] py-12 sm:py-14 px-4 sm:px-8 lg:px-12 mt-8">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-6 space-y-4">
          <Logo variant="light" />
          <p className="text-xs sm:text-sm text-[#f7e5d9]/80 max-w-md leading-relaxed">
            {config.footer?.description ||
              "Clean, elegant, and effective beauty & skincare products crafted for everyday life."}
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2 text-xs sm:text-sm">
          <span className="text-[11px] uppercase tracking-widest text-[#f7e5d9]/60 font-semibold mb-1">
            Navigation
          </span>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/products" className="hover:text-white transition-colors">Catalog</Link>
          <Link href="/#mission" className="hover:text-white transition-colors">Brand Mission</Link>
          <Link href="/#faqs" className="hover:text-white transition-colors">FAQs</Link>
          <Link href="/#contact" className="hover:text-white transition-colors">Contact Us</Link>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2 text-xs sm:text-sm">
          <span className="text-[11px] uppercase tracking-widest text-[#f7e5d9]/60 font-semibold mb-1">
            Contact &amp; Office
          </span>
          <span>{ownerName}</span>
          <span>{email}</span>
          <span>{phone}</span>
          <span className="text-[#f7e5d9]/75 text-xs mt-1 leading-relaxed">
            {fullAddress}
          </span>
          <span className="text-[#f7e5d9]/60 text-[11px]">
            {jurisdiction}
          </span>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#f7e5d9]/70">
        <span>&copy; {new Date().getFullYear()} {companyName}. All rights reserved.</span>
        <span>{email}</span>
      </div>
    </footer>
  );
}
