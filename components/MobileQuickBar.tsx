"use client";

import React from "react";
import { ShoppingBag, ArrowUpRight, Phone } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

export default function MobileQuickBar() {
  const { cartCount, setIsCartOpen } = useCart();
  const { config } = useSiteConfig();
  const waNum = config.whatsappNumber || "923017457786";

  return (
    <div className="fixed bottom-4 inset-x-4 z-40 lg:hidden flex items-center justify-between gap-2.5 p-2 rounded-full bg-[#1e241b]/95 backdrop-blur-xl border border-white/20 shadow-2xl">
      {/* Cart Button */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all active:scale-95"
      >
        <div className="relative">
          <ShoppingBag className="w-4 h-4 text-amber-400" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-amber-500 text-neutral-950 text-[9px] font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span>Saved</span>
      </button>

      {/* Direct WhatsApp / Phone Call */}
      <a
        href={`https://wa.me/${waNum}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3.5 py-2.5 rounded-full bg-emerald-600/30 hover:bg-emerald-600/40 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 border border-emerald-500/30"
      >
        <Phone className="w-3.5 h-3.5 text-emerald-400" />
        <span>WhatsApp</span>
      </a>

      {/* Partner / Contact Button */}
      <a
        href="#contact"
        className="flex-1 px-4 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-black tracking-wide text-center flex items-center justify-center gap-1 shadow-md active:scale-95"
      >
        <span>Contact Us</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
