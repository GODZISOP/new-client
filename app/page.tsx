"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ProductShowcaseSection, { CatalogProduct } from "@/components/ProductShowcaseSection";
import ServicesSection from "@/components/ServicesSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import AdminPanel from "@/admin/AdminPanel";
import { useSiteConfig } from "@/context/SiteConfigContext";

function checkIsAdminHashOrQuery() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash.toLowerCase();
  return hash.startsWith("#admin") || hash.startsWith("#/admin") || params.has("admin");
}

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return "$5";
  return `$${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

export default function Home() {
  const { config, refresh } = useSiteConfig();
  const [isAdminHash, setIsAdminHash] = useState(false);

  useEffect(() => {
    setIsAdminHash(checkIsAdminHashOrQuery());
    const onRoute = () => setIsAdminHash(checkIsAdminHashOrQuery());
    window.addEventListener("hashchange", onRoute);
    window.addEventListener("popstate", onRoute);
    return () => {
      window.removeEventListener("hashchange", onRoute);
      window.removeEventListener("popstate", onRoute);
    };
  }, []);

  if (isAdminHash) {
    return (
      <AdminPanel
        onExitAdmin={(targetSlug?: string) => {
          const nextUrl = targetSlug ? `/?site=${encodeURIComponent(targetSlug)}` : "/";
          window.history.pushState({}, "", nextUrl);
          setIsAdminHash(false);
          refresh();
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const companyName = config.companyName || "NCLA Beauty";
  const allProducts: CatalogProduct[] = Array.isArray(config.products) ? config.products : [];
  const heroFeatured = allProducts.find((p) => p.featured) || allProducts[0];
  const heroProductHref = heroFeatured
    ? `/products/${encodeURIComponent(heroFeatured.id)}`
    : "/products";

  const categoryCards = [
    {
      label: config.categoryCards?.[0]?.label || "hair",
      image: config.categoryCards?.[0]?.image || "/images/cat-hair.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[1]?.label || "body",
      image: config.categoryCards?.[1]?.image || "/images/cat-body.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[2]?.label || "face",
      image: config.categoryCards?.[2]?.image || "/images/cat-face.jpg",
      href: "/products",
    },
    {
      label: config.categoryCards?.[3]?.label || "other",
      image: config.categoryCards?.[3]?.image || "/images/cat-other.jpg",
      href: "/products",
    },
  ];

  const heroTags = [
    config.heroCards?.[0]?.title || "Awareness",
    config.heroCards?.[1]?.title || "Comfort",
    config.heroCards?.[2]?.title || "Care",
  ];

  return (
    <div className="w-full min-h-screen bg-[#f7e5d9] text-[#2e1d14] pb-20 lg:pb-0">
      {/* Top Navbar */}
      <Navbar />

      {/* SECTION 1: HERO FULL-BLEED EDITORIAL */}
      <section className="w-full">
        <div className="relative w-full min-h-[540px] sm:h-[78vh] sm:max-h-[700px] overflow-hidden bg-[#c96f24] flex flex-col justify-end">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={config.heroImage || "/images/hero.jpg"}
            alt={companyName}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />

          {/* Bottom Content Row inside Hero */}
          <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pt-28 pb-6 sm:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6">
            {/* Left: Editorial Headline */}
            <div className="max-w-md text-white">
              <h1 className="text-2xl sm:text-4xl font-normal tracking-tight leading-[1.15]">
                {config.heroTitle || "Whole body care"}
              </h1>
              <p className="text-sm sm:text-xl font-light text-white/95 mt-1">
                {config.heroSubtitle || "For every shape, every shade"}
              </p>
              <span className="inline-block mt-2.5 sm:mt-3 text-[11px] tracking-wider text-white/80">
                {config.eyebrowStandard || `@${companyName.toLowerCase().replace(/\s+/g, "")}`}
              </span>
            </div>

            {/* Right: Floating Frosted Product Card */}
            <div className="flex flex-col items-start sm:items-end gap-2 max-w-[230px] sm:max-w-[260px] w-full">
              <div className="flex flex-wrap gap-1.5">
                {heroTags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-md border border-white/40 text-[10px] font-medium text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={heroProductHref}
                className="w-full p-3 sm:p-4 rounded-2xl bg-white/25 hover:bg-white/35 backdrop-blur-xl border border-white/45 text-white transition-colors relative group"
              >
                <span className="w-6 h-6 rounded-full bg-white text-[#2e1d14] flex items-center justify-center absolute top-2.5 right-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
                <div className="text-center pr-5">
                  <div className="text-xs sm:text-base font-medium leading-tight">
                    {heroFeatured?.name || "Peach Lip Scrub"}
                  </div>
                </div>
                <div className="mt-2.5 w-full h-16 sm:h-24 rounded-xl overflow-hidden bg-white/20 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroFeatured?.image || "/images/banner-scrub.jpg"}
                    alt={heroFeatured?.name || "Featured Product"}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT US / BRAND MISSION (Detailed Entity & Owner Profile) */}
      <section
        id="mission"
        className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#b55512] block mb-1.5">
                {config.about?.eyebrow || "About Us"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#2e1d14] tracking-tight">
                {config.about?.heading || "Company Overview & Mission"}
              </h2>
            </div>

            {/* Structured Official Entity & Owner Card */}
            <div className="p-4 sm:p-6 rounded-3xl bg-[#fbf4ee] border border-[#4a2e20]/10 space-y-3 text-xs">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 pb-2.5 border-b border-[#4a2e20]/10">
                <span className="text-[#7a5d4d] uppercase tracking-wider font-medium">Legal Entity</span>
                <span className="font-semibold text-[#2e1d14] sm:text-right">{companyName}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 pb-2.5 border-b border-[#4a2e20]/10">
                <span className="text-[#7a5d4d] uppercase tracking-wider font-medium">Managing Member</span>
                <span className="font-semibold text-[#2e1d14] sm:text-right">
                  {config.ownerFullName || "Yasir Bashir"}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 pb-2.5 border-b border-[#4a2e20]/10">
                <span className="text-[#7a5d4d] uppercase tracking-wider font-medium">Registration</span>
                <span className="font-semibold text-[#2e1d14] sm:text-right">
                  {config.address?.jurisdiction || "Florida LLC • Filing #L26000125711"}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 pb-2.5 border-b border-[#4a2e20]/10">
                <span className="text-[#7a5d4d] uppercase tracking-wider font-medium">Principal Office</span>
                <span className="font-semibold text-[#2e1d14] sm:text-right sm:max-w-[230px]">
                  {config.address?.full || "1317 EDGEWATER DR #5401, ORLANDO, FL. US 32804"}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <span className="text-[#7a5d4d] uppercase tracking-wider font-medium">Contact</span>
                <span className="font-semibold text-[#2e1d14] sm:text-right break-words">
                  {config.email || "Info.Dailynewdeals@gmail.com"} &bull; {config.phonePrimary || "+1 (512) 678-5674"}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 max-w-2xl space-y-4 text-xs sm:text-[15px] text-[#4a3529] leading-relaxed lg:pt-6">
            <p>
              {config.about?.mission ||
                `${companyName} is a Florida-registered Limited Liability Company (Filing #L26000125711), led by Sole Managing Member ${config.ownerFullName || "Yasir Bashir"} and headquartered at 1317 Edgewater Dr #5401, Orlando, FL 32804. We engage in wholesale trade, product sourcing, e-commerce, retail sales, private label branding, distribution, import, export, and general trading of consumer goods and other lawful products.`}
            </p>
            <p>
              {config.about?.sourcingNote ||
                `Under the leadership of ${config.ownerFullName || "Yasir Bashir"}, ${companyName} partners directly with authorized brands, manufacturers, and verified distributors to operate and scale our retail operations on Amazon through the Amazon FBA Wholesale model.`}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex px-7 py-2.5 rounded-full bg-[#d06b1f] hover:bg-[#b85a16] text-white text-xs font-medium tracking-wide transition-colors shadow-sm"
              >
                {config.about?.ctaButton || "Learn more"}
              </Link>
              <Link
                href="/#contact"
                className="inline-flex px-7 py-2.5 rounded-full border border-[#4a2e20]/25 hover:bg-white text-[#2e1d14] text-xs font-medium tracking-wide transition-colors"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Category Cards Grid */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {categoryCards.map((card, idx) => (
            <Link
              key={idx}
              href={card.href}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#edd3c1] group shadow-sm hover:shadow-md transition-shadow"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.image}
                alt={card.label}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/90 text-[#2e1d14] text-[11px] font-medium">
                  {card.label}
                </span>
                <span className="w-6 h-6 rounded-full bg-white/90 text-[#2e1d14] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 3: FULL-WIDTH FEATURE BANNER */}
      <section className="w-full relative h-[460px] sm:h-[620px] overflow-hidden bg-[#c86a1f]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={config.bannerImage || "/images/banner-scrub.jpg"}
          alt={heroFeatured?.name || companyName}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20" />

        {/* Centered Brand Wordmark */}
        <div className="absolute inset-x-0 top-8 sm:top-14 text-center px-4">
          <span className="text-base sm:text-2xl font-medium tracking-[0.24em] sm:tracking-[0.28em] uppercase text-white/95 drop-shadow">
            {config.about?.bannerEyebrow || companyName}
          </span>
        </div>

        {/* Bottom-Left Frosted Product Card */}
        <div className="absolute left-4 right-4 sm:right-auto sm:left-10 lg:left-14 bottom-5 sm:bottom-10 sm:max-w-[260px]">
          <div className="flex flex-wrap gap-1.5 mb-2">
            {heroTags.map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-md border border-white/40 text-[10px] font-medium text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-white/25 backdrop-blur-xl border border-white/45 text-white relative">
            <Link
              href={heroProductHref}
              className="w-6 h-6 rounded-full bg-white text-[#2e1d14] flex items-center justify-center absolute top-3 right-3"
              aria-label="View Product"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <div className="text-[10px] uppercase tracking-wider text-white/80">For Sale</div>
            <div className="text-base font-medium mt-1 pr-6">
              {heroFeatured?.name || "Peach Lip Scrub"}
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-lg font-medium">{formatUsd(heroFeatured?.price)}</span>
              <Link
                href={heroProductHref}
                className="px-4 py-1.5 rounded-full bg-white hover:bg-[#fbf4ee] text-[#2e1d14] text-[11px] font-semibold transition-colors"
              >
                Buy now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PRODUCTS (From Admin Panel) */}
      <Reveal>
        <ProductShowcaseSection />
      </Reveal>

      {/* SECTION 5: SERVICES BENTO */}
      <Reveal delay={40}>
        <ServicesSection />
      </Reveal>

      {/* SECTION 6: FAQs & PRODUCT STANDARDS */}
      <Reveal delay={60}>
        <FaqSection />
      </Reveal>

      {/* SECTION 6: CONTACT US */}
      <Reveal delay={80}>
        <ContactSection />
      </Reveal>

      {/* FOOTER */}
      <Footer />

      <MobileQuickBar />
    </div>
  );
}
