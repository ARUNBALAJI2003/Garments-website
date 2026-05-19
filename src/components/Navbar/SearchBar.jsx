import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, TrendingUp } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { products } from "../../data/products";
import { currency } from "../../utils/format";

export default function SearchBar() {
  const { searchOpen, setSearchOpen, setQuickViewProduct } = useStore();
  const [query, setQuery] = useState("");

  const trending = ["Bridal Lehenga", "Wedding Sherwani", "Kanjeevaram Saree", "Reception Gown"];

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.occasion.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/40 /85 backdrop-blur-xl"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto mt-20 max-w-3xl px-5"
          >
            <div className="rounded-2xl border border-royal-gold/40 bg-[#f5ede0] shadow-velvet">
              <div className="flex items-center gap-3 border-b border-royal-gold/25 px-5 py-4">
                <Search size={22} className="text-royal-gold" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search lehengas, sherwanis, sarees..."
                  className="flex-1 bg-transparent font-serif text-xl text-maroon-950 outline-none placeholder:text-maroon-600"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-royal-gold/40 text-maroon-800 transition hover:border-royal-gold hover:text-royal-gold"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-5">
                {!query.trim() ? (
                  <div>
                    <p className="mb-3 flex items-center gap-2 font-crest text-sm font-bold uppercase tracking-[0.24em] text-maroon-950">
                      <TrendingUp size={14} className="text-royal-gold" /> Trending searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {trending.map((t) => (
                        <button
                          key={t}
                          onClick={() => setQuery(t)}
                          className="rounded-full border border-royal-gold/40 bg-white/70 px-4 py-2 text-sm font-medium text-maroon-900 transition hover:border-royal-gold hover:bg-royal-gold/10 hover:text-royal-gold"
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : results.length === 0 ? (
                  <p className="py-6 text-center text-base font-medium text-maroon-800">No results for "{query}"</p>
                ) : (
                  <div className="space-y-2">
                    {results.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setQuickViewProduct(p);
                          setSearchOpen(false);
                          setQuery("");
                        }}
                        className="flex w-full items-center gap-4 rounded-xl border border-transparent p-2 text-left transition hover:border-royal-gold/30 hover:bg-royal-gold/10"
                      >
                        <img src={p.image} alt={p.name} className="h-16 w-16 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="font-display text-lg text-maroon-950">{p.name}</p>
                          <p className="text-xs font-bold uppercase tracking-[0.2em] text-royal-deepGold">
                            {p.category} / {p.type}
                          </p>
                        </div>
                        <p className="font-bold text-royal-gold">{currency(p.price)}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
