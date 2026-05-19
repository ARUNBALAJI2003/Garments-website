import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ArrowDownAZ } from "lucide-react";
import { products, filters } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import ProductFilters from "./ProductFilters";
import SectionIntro from "../UI/SectionIntro";

export default function ProductGallery() {
  const [active, setActive] = useState({
    categories: "All",
    occasions: "All",
    types: "All"
  });
  const [sort, setSort] = useState("featured");

  const shown = useMemo(() => {
    let r = products.filter(
      (p) =>
        (active.categories === "All" || p.category === active.categories) &&
        (active.occasions === "All" || p.occasion === active.occasions) &&
        (active.types === "All" || p.type === active.types)
    );
    if (sort === "low-high") r = [...r].sort((a, b) => a.price - b.price);
    else if (sort === "high-low") r = [...r].sort((a, b) => b.price - a.price);
    else if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [active, sort]);

  function update(key, v) {
    setActive((prev) => ({ ...prev, [key]: v }));
  }

  return (
    <section
      id="shop"
      className="relative overflow-hidden bg-[#f5ede0] px-5 py-24 text-maroon-950  sm:px-8 sm:py-28"
    >
      <div className="absolute inset-0 bg-ornate-pattern opacity-30" />
      <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-royal-gold/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            dark
            eyebrow="Trending Products"
            title="The atelier boutique."
            copy="Filter by collection, occasion, and silhouette to build a wedding wardrobe with refined craftsmanship."
          />
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-royal-gold/40 bg-white/60 px-4 py-2.5 text-sm text-maroon-800 backdrop-blur">
              <SlidersHorizontal size={15} className="text-royal-gold" />
              <span className="font-crest text-xs font-semibold uppercase tracking-[0.22em]">
                {shown.length} styles
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-royal-gold/40 bg-white/60 px-4 py-2.5 backdrop-blur">
              <ArrowDownAZ size={15} className="text-royal-gold" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent font-crest text-xs font-semibold uppercase tracking-[0.22em] text-maroon-800 outline-none"
              >
                <option value="featured" className="bg-[#f5ede0]">
                  Featured
                </option>
                <option value="low-high" className="bg-[#f5ede0]">
                  Price: Low to High
                </option>
                <option value="high-low" className="bg-[#f5ede0]">
                  Price: High to Low
                </option>
                <option value="rating" className="bg-[#f5ede0]">
                  Top Rated
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <ProductFilters filters={filters} active={active} onChange={update} />
        </div>

        <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        {shown.length === 0 && (
          <div className="mt-16 rounded-sm border border-royal-gold/20 bg-white/40 py-20 text-center backdrop-blur">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-royal-gold/30 bg-cream-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-royal-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
              </svg>
            </div>
            <p className="font-display text-2xl text-maroon-950">No styles match your filters</p>
            <p className="mt-2 text-base text-maroon-700">Try a different combination or reset your filters</p>
            <button
              onClick={() => setActive({ categories: "All", occasions: "All", types: "All" })}
              className="mt-6 rounded-full border border-royal-gold bg-royal-gold/10 px-8 py-3 font-crest text-xs font-bold uppercase tracking-[0.2em] text-maroon-950 transition hover:bg-royal-gold hover:text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
