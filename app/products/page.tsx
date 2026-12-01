"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, Check, Search, Package, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileQuickBar from "@/components/MobileQuickBar";
import { useSiteConfig } from "@/context/SiteConfigContext";
import { useCart } from "@/context/CartContext";
import type { CatalogProduct } from "@/components/ProductShowcaseSection";

function formatUsd(price?: string | number) {
  const num = Number(String(price ?? "").replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(num) || num <= 0) return null;
  return `$${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

export default function ProductsPage() {
  const { config } = useSiteConfig();
  const { addToCart, cart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const allProducts: CatalogProduct[] = useMemo(
    () => (Array.isArray(config.products) ? config.products : []),
    [config.products]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    allProducts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProducts.filter((p) => {
      const catMatch = selectedCategory === "All" || p.category === selectedCategory;
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.sku || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [allProducts, selectedCategory, searchQuery]);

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
    <div className="min-h-screen bg-[#f7e5d9] text-[#2e1d14] flex flex-col justify-between pb-20 lg:pb-0">
      <div>
        <Navbar />

        <main className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#4a2e20]/15 pb-6 mb-8">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5f4638] hover:text-[#2e1d14] mb-3"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
              <h1 className="text-3xl sm:text-4xl font-semibold text-[#2e1d14] tracking-tight">
                Product Catalog
              </h1>
              <p className="text-sm text-[#5f4638] mt-1.5 max-w-xl">
                Explore clean, effective products from {config.companyName || "NCLA Beauty"}.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#8b6c5c] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#fbf4ee] border border-[#4a2e20]/15 text-sm text-[#2e1d14] focus:outline-none focus:ring-2 focus:ring-[#d06b1f]"
              />
            </div>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#d06b1f] text-white"
                      : "bg-[#fbf4ee] text-[#2e1d14] border border-[#4a2e20]/15 hover:bg-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="p-12 rounded-3xl bg-[#fbf4ee] border border-[#4a2e20]/10 text-center text-sm text-[#7a5d4d] flex flex-col items-center gap-2">
              <Package className="w-8 h-8 text-[#d06b1f]" />
              <p>No products matched your filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((item) => {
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
                        {item.featured && (
                          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#d06b1f] text-[10px] font-semibold uppercase tracking-wider text-white">
                            Featured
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
                        <h2 className="text-base font-semibold text-[#2e1d14] leading-snug group-hover:underline">
                          {item.name}
                        </h2>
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
        </main>
      </div>

      <Footer />
      <MobileQuickBar />
    </div>
  );
}
