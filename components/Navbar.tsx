"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Logo from "./Logo";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full max-w-[1380px] mx-auto px-3.5 sm:px-8 lg:px-12 pt-3.5 pb-3 sm:pt-4 sm:pb-3.5 flex items-center justify-between gap-2 sm:gap-3 relative z-30">
      {/* Brand Wordmark / Logo */}
      <Link href="/" className="min-w-0 flex-shrink">
        <Logo variant="dark" />
      </Link>

      {/* Center Terracotta Pill Nav (matching screenshot) */}
      <nav className="hidden md:flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#d06b1f] text-white text-xs font-medium shadow-sm">
        <Link
          href="/products"
          className="px-4 py-1.5 rounded-full hover:bg-white/15 transition-colors"
        >
          Catalog
        </Link>
        <Link
          href="/#mission"
          className="px-4 py-1.5 rounded-full hover:bg-white/15 transition-colors"
        >
          About Us
        </Link>
        <Link
          href="/#featured"
          className="px-4 py-1.5 rounded-full hover:bg-white/15 transition-colors"
        >
          Featured
        </Link>
      </nav>

      {/* Right Actions: Inquiry Bag + Dark Espresso Contact Us Pill */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative px-3.5 py-2 rounded-full bg-white/75 hover:bg-white text-[#4a2e20] text-xs font-medium border border-[#4a2e20]/15 transition-colors flex items-center gap-1.5"
          aria-label="Inquiry List"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Bag</span>
          {cartCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#d06b1f] text-white text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <Link
          href="/#contact"
          className="hidden sm:inline-flex px-5 py-2 rounded-full bg-[#4a2e20] hover:bg-[#382217] text-white text-xs font-medium tracking-wide transition-colors shadow-sm"
        >
          Contact Us
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden w-9 h-9 rounded-full bg-white/80 border border-[#4a2e20]/15 flex items-center justify-center text-[#4a2e20]"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-3.5 top-16 z-50 p-4 rounded-3xl bg-[#fbf4ee] border border-[#d06b1f]/25 shadow-2xl flex flex-col gap-1.5 text-sm font-medium text-[#4a2e20]">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-white">
            Home
          </Link>
          <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-white">
            Catalog
          </Link>
          <Link href="/#mission" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-white">
            About Us
          </Link>
          <Link href="/#services" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-white">
            Services
          </Link>
          <Link href="/#faqs" onClick={() => setMobileMenuOpen(false)} className="p-2.5 rounded-xl hover:bg-white">
            FAQs
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 py-3 rounded-full bg-[#4a2e20] text-white text-center text-xs font-semibold"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
