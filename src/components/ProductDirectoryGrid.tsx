"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Tag, ArrowRight, Star, ArrowUp, X } from "lucide-react";

export interface DirectoryProduct {
  asin: string;
  slug?: string;
  title: string;
  brand?: string;
  category?: string;
  badge?: string;
  image: string;
  aiImages?: string[];
  aiImageAlt?: string;
  rating?: number;
  reviewCount?: number;
  boughtPastMonth?: string;
  features: string[];
}

export default function ProductDirectoryGrid({
  products,
}: {
  products: DirectoryProduct[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    for (const p of products) {
      if (p.category) cats.add(p.category);
    }
    return Array.from(cats);
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [products, activeCategory, query]);

  return (
    <div className="space-y-6">
      {/* Sticky Shopify-Style Filter & Search Bar */}
      <div className="sticky top-16 z-20 -mx-5 px-5 py-3 bg-[#faf8f5]/95 backdrop-blur-md border-y border-stone-200/80 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pantry bins, spice racks, organizers..."
              className="w-full bg-white border border-stone-300 rounded-xl pl-10 pr-9 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-amber-500"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs font-semibold text-stone-500 whitespace-nowrap">
              {filtered.length} {filtered.length === 1 ? "pick" : "picks"}
            </span>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-0.5 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                activeCategory === cat
                  ? "bg-stone-900 text-amber-300 shadow-xs"
                  : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Shopify-Level 2-Col Mobile / 3-Col Desktop Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
        {filtered.map((product) => {
          const href = `/products/${product.slug || product.asin}`;
          const heroImg = product.aiImages?.[0] || product.image;
          const isLifestyle = Boolean(product.aiImages?.[0]);
          const altText =
            isLifestyle && product.aiImageAlt
              ? product.aiImageAlt
              : product.title;
          const shortTitle = product.title.split(/[|,(]/)[0].trim();

          return (
            <Link
              key={product.asin}
              href={href}
              className="group bg-white border border-stone-200/90 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition duration-200 flex flex-col"
            >
              <div
                className={`relative aspect-square w-full bg-white flex items-center justify-center border-b border-stone-100 overflow-hidden ${
                  isLifestyle ? "" : "p-4 sm:p-7"
                }`}
              >
                {product.badge && (
                  <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 bg-stone-900/90 backdrop-blur-sm text-amber-300 text-[10px] sm:text-[11px] font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                    {product.badge}
                  </span>
                )}
                <img
                  src={heroImg}
                  alt={altText}
                  className={
                    isLifestyle
                      ? "w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      : "max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                  }
                />
              </div>
              <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between space-y-2.5 sm:space-y-4">
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-center justify-between gap-1 text-[10px] sm:text-xs text-stone-500">
                    <span className="font-bold uppercase tracking-wider text-stone-600 truncate">
                      {product.brand || "Featured"}
                    </span>
                    {product.category && (
                      <span className="hidden sm:inline-flex items-center gap-1 bg-stone-100 px-2.5 py-0.5 rounded-full shrink-0">
                        <Tag className="w-3 h-3" />
                        {product.category}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-stone-900 text-xs sm:text-base md:text-lg leading-snug line-clamp-2 group-hover:text-amber-700 transition">
                    {shortTitle}
                  </h3>
                  <p className="hidden sm:line-clamp-2 text-xs text-stone-500 leading-relaxed">
                    {product.features[0]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-stone-100">
                  <span className="text-[10px] sm:text-xs font-semibold text-stone-500">
                    Full Review
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-amber-700">
                    View <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Floating Back-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold text-xs px-3.5 py-2.5 rounded-full shadow-lg border border-stone-700 inline-flex items-center gap-1.5 transition cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Top
        </button>
      )}
    </div>
  );
}
