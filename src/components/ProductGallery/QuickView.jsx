import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag, Star, Truck, Shield, Award, Minus, Plus } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { currency, discount } from "../../utils/format";
import SizeSelector from "../ProductGallery/SizeSelector";
import ColorSelector from "../ProductGallery/ColorSelector";

export default function QuickView() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSize(quickViewProduct.sizes?.[0]);
      setColor(quickViewProduct.color);
      setQty(1);
      setActiveImg(0);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;
  const p = quickViewProduct;
  const off = discount(p.originalPrice, p.price);
  const wished = isWishlisted(p.id);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-maroon-950/80 backdrop-blur-md p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl overflow-hidden rounded-sm border border-royal-gold/30 bg-royal-ivory text-maroon-950 shadow-velvet md:grid-cols-2 max-h-[90vh]"
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-maroon-950/80 text-royal-ivory backdrop-blur transition hover:bg-royal-gold hover:text-maroon-950"
            >
              <X size={18} />
            </button>

            {/* Image side */}
            <div className="relative bg-[#ede3d3]">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={p.images?.[activeImg] || p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {p.images && p.images.length > 1 && (
                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 px-4">
                  {p.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`h-14 w-14 overflow-hidden rounded-sm border-2 transition ${
                        activeImg === i ? "border-royal-gold" : "border-transparent opacity-60"
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details side */}
            <div className="flex max-h-[90vh] flex-col overflow-y-auto p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="rounded-sm bg-maroon-950 px-3 py-1 font-crest text-[9px] font-bold uppercase tracking-[0.22em] text-royal-gold">
                  {p.badge}
                </span>
                <span className="font-crest text-[10px] uppercase tracking-[0.24em] text-royal-deepGold">
                  {p.category} · {p.type} · {p.occasion}
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-medium leading-tight md:text-4xl">{p.name}</h2>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < Math.floor(p.rating) ? "#c59a45" : "none"}
                      className="text-royal-gold"
                    />
                  ))}
                </div>
                <span className="text-sm font-bold">{p.rating}</span>
                <span className="text-xs text-maroon-700">({p.reviews} reviews)</span>
              </div>

              <div className="mt-4 flex items-baseline gap-3">
                <p className="font-display text-3xl font-bold">{currency(p.price)}</p>
                {p.originalPrice > p.price && (
                  <>
                    <p className="text-base text-maroon-700/70 line-through">
                      {currency(p.originalPrice)}
                    </p>
                    <span className="rounded-sm bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
                      {off}% OFF
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 font-serif text-base leading-relaxed text-maroon-800">{p.description}</p>

              <div className="mt-5 space-y-5 border-t border-maroon-950/10 pt-5">
                <ColorSelector colors={p.colors} value={color} onChange={setColor} />
                <SizeSelector sizes={p.sizes} value={size} onChange={setSize} />

                <div>
                  <p className="mb-3 font-crest text-[10px] font-bold uppercase tracking-[0.24em] text-royal-deepGold">
                    Quantity
                  </p>
                  <div className="inline-flex items-center gap-2 rounded-full border border-maroon-950/20 bg-white">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-royal-gold/20"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-bold">{qty}</span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-royal-gold/20"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <button
                  onClick={() => {
                    addToCart(p, { size, color, quantity: qty });
                    setQuickViewProduct(null);
                  }}
                  className="btn-luxury flex flex-1 items-center justify-center gap-2 rounded-full bg-maroon-950 py-3.5 font-crest text-xs font-bold uppercase tracking-[0.24em] text-maroon-950  transition hover:bg-maroon-800"
                >
                  <ShoppingBag size={15} /> Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(p)}
                  className={`grid h-12 w-12 place-items-center rounded-full border transition ${
                    wished
                      ? "border-rose-500 bg-rose-500 text-maroon-950 "
                      : "border-maroon-950/20 hover:border-royal-gold"
                  }`}
                >
                  <Heart size={16} fill={wished ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Trust badges */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-maroon-950/10 pt-5">
                {[
                  [Truck, "Free Shipping"],
                  [Shield, "Authentic"],
                  [Award, "Atelier Quality"]
                ].map(([Icon, label]) => (
                  <div key={label} className="flex flex-col items-center gap-1 text-center">
                    <Icon size={18} className="text-royal-gold" />
                    <span className="font-crest text-[9px] uppercase tracking-[0.2em] text-maroon-700">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
