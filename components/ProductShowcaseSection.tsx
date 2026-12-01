"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, Check, ArrowRight, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSiteConfig } from "@/context/SiteConfigContext";

export interface CatalogProduct {
  id: string;
  name: string;
  category?: string;
  sku?: string;
  price?: string | number;
  description?: string;
  image?: string;
  featured?: boolean;
}

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return `$${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

export default function ProductShowcaseSection() {
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();

  const allProducts: CatalogProduct[] = Array.isArray(config.products) ? config.products : [];
  const featuredProducts = allProducts.filter((p) => p.featured);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 4);

  const handleSave = (item: CatalogProduct) => {
    const numericPrice = Number(String(item.price ?? "").replace(/[^0-9.]/g, "")) || 0;
    addToCart({
      id: item.id,
      name: item.name,
      brand: config.companyName || "NCLA Beauty",
      category: "sets",
      wholesalePrice: numericPrice,
      msrp: numericPrice,
      asin: item.sku || "Catalog",
      upc: item.category || "Beauty",
      moq: 1,
      rating: 0,
      reviewsCount: 0,
      image: item.image || "/images/cat-body.jpg",
      description: item.description || "",
      inStock: true,
      fbaReady: true,
      ungatingGuaranteed: false,
      specs: {
        size: item.sku || "Standard",
        caseWeight: "Standard Pack",
        unitsPerCase: 1,
        shelfLife: "Standard",
      },
    });
  };

  return (
    <section
      id="featured"
      className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#4a2e20]/15 pb-6 mb-8">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#b55512] block mb-1.5">
            Featured Selection
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#2e1d14] tracking-tight">
            Featured Products
          </h2>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d06b1f] hover:bg-[#b85a16] text-white text-xs font-medium transition-colors self-start sm:self-auto"
        >
          <span>View All Products ({allProducts.length})</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {displayProducts.length === 0 ? (
        <div className="p-10 rounded-3xl bg-[#fbf4ee] border border-[#4a2e20]/10 text-center text-sm text-[#7a5d4d] flex flex-col items-center gap-2">
          <Package className="w-8 h-8 text-[#d06b1f]" />
          <p>No featured products yet. Add products in the Admin Panel.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayProducts.map((item) => {
            const isAdded = cart.some((i) => i.product.id === item.id);
            const detailHref = `/products/${encodeURIComponent(item.id)}`;
            const priceLabel = formatUsd(item.price);
            return (
              <div
                key={item.id}
                className="bg-[#fbf4ee] rounded-2xl border border-[#4a2e20]/10 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <Link href={detailHref} className="block flex-1">
                  <div className="relative w-full aspect-[4/3] bg-[#edd3c1] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image || "/images/cat-body.jpg"}
                      alt={item.name}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.category && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-semibold uppercase tracking-wider text-[#2e1d14]">
                        {item.category}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-[#8b6c5c]">
                        {item.sku || ""}
                      </span>
                      {priceLabel && (
                        <span className="text-sm font-bold text-[#4a2e20]">{priceLabel}</span>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-[#2e1d14] leading-snug group-hover:underline">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-[#5f4638] mt-2 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                </Link>

                <div className="px-5 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSave(item)}
                    className={`w-full py-2.5 px-3 rounded-full text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                      isAdded
                        ? "bg-[#4a2e20] text-white"
                        : "bg-white hover:bg-[#4a2e20] hover:text-white text-[#2e1d14] border border-[#4a2e20]/15"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
