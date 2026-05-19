import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Minus, Plus, Trash2, Tag, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { useLanguage } from "../../context/LanguageContext";
import { currency } from "../../utils/format";

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    setCheckoutOpen
  } = useStore();
  const { t } = useLanguage();
  const c = t.cart;
  const [coupon, setCoupon] = useState("");

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] bg-maroon-950/80 backdrop-blur-md"
          onClick={() => setCartOpen(false)}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-md flex-col border-l border-royal-gold/30 bg-royal-ivory text-maroon-950"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-royal-gold/20 bg-cream-200 p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full border border-royal-gold/40 bg-royal-gold/15">
                  <ShoppingBag size={16} className="text-royal-gold" />
                </div>
                <div>
                  <p className="font-crest text-xs uppercase tracking-[0.24em] text-royal-deepGold">
                    {c.title}
                  </p>
                  <p className="font-display text-lg text-maroon-900">{cart.length} {c.items}</p>
                </div>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-royal-gold/30 text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
              >
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Sparkles size={40} className="text-royal-gold opacity-50" />
                  <p className="mt-4 font-display text-2xl">{c.empty}</p>
                  <p className="mt-2 max-w-xs text-sm text-maroon-700/70">{c.emptySubtitle}</p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-6 rounded-full bg-maroon-900 px-6 py-3 font-crest text-xs font-bold uppercase tracking-[0.22em] text-royal-ivory transition hover:bg-maroon-800"
                  >
                    {c.browse}
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-4 rounded-sm border border-maroon-950/10 bg-white p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-20 rounded-sm object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-crest text-[9px] uppercase tracking-[0.2em] text-royal-deepGold">
                          {item.category}
                        </p>
                        <p className="font-display text-base font-medium leading-tight">{item.name}</p>
                        <p className="mt-1 text-xs text-maroon-700">
                          {t.product.size} {item.size} · {item.color}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-maroon-950/20 bg-white">
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-royal-gold/20"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-royal-gold/20"
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                          <p className="font-bold">{currency(item.price * item.quantity)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.key)}
                        className="self-start text-maroon-700/50 transition hover:text-rose-500"
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-maroon-950/10 bg-royal-pearl p-5">
                {/* Coupon */}
                {!appliedCoupon ? (
                  <div className="mb-4 flex gap-2">
                    <div className="relative flex-1">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-royal-deepGold" />
                      <input
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                        placeholder={c.couponPlaceholder}
                        className="w-full rounded-full border border-maroon-950/20 bg-white py-2.5 pl-9 pr-4 text-xs font-bold uppercase tracking-wider outline-none focus:border-royal-gold"
                      />
                    </div>
                    <button
                      onClick={() => { if (applyCoupon(coupon)) setCoupon(""); }}
                      className="rounded-full bg-maroon-900 px-5 text-xs font-bold uppercase tracking-wider text-royal-ivory transition hover:bg-maroon-800"
                    >
                      {c.apply}
                    </button>
                  </div>
                ) : (
                  <div className="mb-4 flex items-center justify-between rounded-full border border-emerald-400/40 bg-emerald-50 px-4 py-2.5">
                    <span className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                      <Tag size={12} /> {appliedCoupon.code} {c.couponApplied}
                    </span>
                    <button onClick={removeCoupon} className="text-xs text-emerald-700 underline-offset-2 hover:underline">
                      {c.remove}
                    </button>
                  </div>
                )}

                <div className="space-y-2 border-b border-maroon-950/10 pb-4">
                  <Row label={c.subtotal} value={currency(cartSubtotal)} />
                  {cartDiscount > 0 && (
                    <Row label={`${c.discount} (${appliedCoupon.code})`} value={`- ${currency(cartDiscount)}`} accent />
                  )}
                  <Row label="Shipping" value="Free" />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-crest text-xs uppercase tracking-[0.24em] text-royal-deepGold">
                    {c.total}
                  </span>
                  <span className="font-display text-2xl font-bold">{currency(cartTotal)}</span>
                </div>

                <button
                  onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
                  className="btn-luxury mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 font-crest text-xs font-bold uppercase tracking-[0.24em] text-maroon-950 shadow-glow"
                >
                  {c.checkout} <ArrowRight size={14} />
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value, accent }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-maroon-700">{label}</span>
      <span className={`font-bold ${accent ? "text-emerald-600" : ""}`}>{value}</span>
    </div>
  );
}
