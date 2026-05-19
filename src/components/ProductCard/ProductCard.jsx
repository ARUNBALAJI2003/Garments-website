import React from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { currency, discount } from "../../utils/format";

export default function ProductCard({ product, dark = false }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wished = isWishlisted(product.id);
  const off = discount(product.originalPrice, product.price);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className={`group flex flex-col overflow-hidden rounded-sm border transition duration-500 hover:-translate-y-1 hover:shadow-glow ${
        dark
          ? "border-royal-gold/20 bg-maroon-900/40 text-royal-ivory backdrop-blur"
          : "border-maroon-200 bg-white text-maroon-950 shadow-sm"
      }`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-200">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Top corner badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          <span className="rounded-sm bg-maroon-950/80 px-3 py-1 font-crest text-[9px] font-bold uppercase tracking-[0.2em] text-royal-gold backdrop-blur">
            {product.badge}
          </span>
          {off > 0 && (
            <span className="rounded-sm bg-royal-gold px-3 py-1 font-crest text-[9px] font-bold uppercase tracking-[0.2em] text-maroon-950">
              -{off}% off
            </span>
          )}
        </div>

        {/* Wishlist always visible top-right */}
        <button
          onClick={() => toggleWishlist(product)}
          aria-label={`Wishlist ${product.name}`}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition ${
            wished
              ? "bg-rose-500 text-royal-ivory"
              : "bg-royal-ivory/85 text-maroon-950 hover:bg-royal-gold"
          }`}
        >
          <Heart size={15} fill={wished ? "currentColor" : "none"} />
        </button>

        {/* Slide-up overlay on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-maroon-900/95 px-4 py-3 transition-transform duration-500 group-hover:translate-y-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuickViewProduct(product)}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-royal-gold/40 bg-white/5 py-2 font-crest text-[10px] font-bold uppercase tracking-[0.2em] text-royal-pearl transition hover:border-royal-gold hover:text-royal-gold"
            >
              <Eye size={13} /> Quick View
            </button>
            <button
              onClick={() => addToCart(product)}
              className="flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-4 py-2 font-crest text-[10px] font-bold uppercase tracking-[0.2em] text-maroon-950"
            >
              <ShoppingBag size={13} /> Add
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`font-crest text-[10px] font-bold uppercase tracking-[0.22em] ${
              dark ? "text-royal-gold" : "text-royal-deepGold"
            }`}
          >
            {product.category} · {product.type}
          </span>
          <div className="flex items-center gap-1">
            <Star size={12} fill="#c59a45" className="text-royal-gold" />
            <span className={`text-xs font-bold ${dark ? "text-royal-pearl" : "text-maroon-700"}`}>
              {product.rating}
            </span>
          </div>
        </div>

        <h3 className="mt-3 font-display text-2xl font-medium leading-tight">{product.name}</h3>

        <div className="mt-2 flex items-center gap-2">
          {product.colors.slice(0, 4).map((c, i) => (
            <span
              key={c}
              title={c}
              className={`h-3 w-3 rounded-full border ${
                dark ? "border-royal-gold/50" : "border-maroon-950/30"
              }`}
              style={{
                background:
                  c === "Maroon"
                    ? "#741b28"
                    : c === "Ivory" || c === "Cream"
                    ? "#fff8e9"
                    : c === "Crimson"
                    ? "#9a2638"
                    : c === "Gold" || c === "Champagne"
                    ? "#c59a45"
                    : c === "Wine"
                    ? "#722f37"
                    : c === "Rose"
                    ? "#e8a4b6"
                    : c === "Emerald"
                    ? "#1f5f3f"
                    : c === "Black"
                    ? "#0a0a0a"
                    : c === "Navy" || c === "Royal Blue"
                    ? "#1e3a5f"
                    : c === "Pink"
                    ? "#e91e63"
                    : c === "Sky"
                    ? "#87ceeb"
                    : c === "Mint"
                    ? "#98ff98"
                    : c === "Peach"
                    ? "#ffcba4"
                    : c === "Lavender"
                    ? "#b497d6"
                    : c === "Yellow"
                    ? "#f4c542"
                    : c === "Red"
                    ? "#c1272d"
                    : c === "Green"
                    ? "#2d5e3e"
                    : "#999"
              }}
            />
          ))}
          {product.colors.length > 4 && (
            <span className={`text-[10px] ${dark ? "text-royal-pearl/60" : "text-maroon-700"}`}>
              +{product.colors.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div>
            <p className="font-display text-xl font-bold">{currency(product.price)}</p>
            {product.originalPrice > product.price && (
              <p
                className={`text-xs line-through ${
                  dark ? "text-royal-pearl/50" : "text-maroon-700/60"
                }`}
              >
                {currency(product.originalPrice)}
              </p>
            )}
          </div>
          <span
            className={`font-crest text-[9px] uppercase tracking-[0.2em] ${
              product.stock < 10 ? "text-rose-500" : dark ? "text-royal-gold" : "text-royal-deepGold"
            }`}
          >
            {product.stock < 10 ? `Only ${product.stock} left` : "In stock"}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
