import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Package, Check, Truck, MapPin, Clock } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { orderHistory } from "../../data/products";
import { currency } from "../../utils/format";

export default function OrderTracking() {
  const { trackingOpen, setTrackingOpen } = useStore();
  const [activeOrder, setActiveOrder] = useState(orderHistory[0]);

  const stages = ["Order Placed", "Atelier Crafting", "Quality Check", "Shipped", "Delivered"];

  return (
    <AnimatePresence>
      {trackingOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] overflow-y-auto bg-black/40 dark:bg-maroon-950/85 backdrop-blur-md"
        >
          <div className="min-h-full p-4 sm:p-8">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-royal-deepGold/30 bg-[#f5ede0] shadow-velvet"
            >
              <div className="flex items-center justify-between border-b border-maroon-200 bg-maroon-900 p-5 text-royal-ivory">
                <div>
                  <p className="font-crest text-xs uppercase tracking-[0.24em] text-royal-gold">
                    Track Order
                  </p>
                  <p className="font-display text-2xl">Your Royal Couriers</p>
                </div>
                <button
                  onClick={() => setTrackingOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-royal-gold/30 transition hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid gap-0 md:grid-cols-[280px_1fr]">
                {/* Order list */}
                <div className="border-b border-maroon-950/10 bg-royal-pearl p-4 md:border-b-0 md:border-r">
                  <p className="mb-3 font-crest text-[10px] uppercase tracking-[0.24em] text-royal-deepGold">
                    Recent Orders
                  </p>
                  <div className="space-y-2">
                    {orderHistory.map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setActiveOrder(o)}
                        className={`w-full rounded-sm border p-3 text-left transition ${
                          activeOrder.id === o.id
                            ? "border-royal-gold bg-royal-gold/10"
                            : "border-maroon-950/10 bg-white hover:border-royal-gold/40"
                        }`}
                      >
                        <p className="font-crest text-xs font-bold tracking-wider text-maroon-950">
                          {o.id}
                        </p>
                        <p className="mt-1 text-xs text-maroon-700">{o.date}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider ${
                              o.status === "Delivered"
                                ? "text-emerald-600"
                                : o.status === "In Transit"
                                ? "text-amber-600"
                                : "text-royal-deepGold"
                            }`}
                          >
                            {o.status}
                          </span>
                          <span className="text-xs font-bold">{currency(o.total)}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tracking detail */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-crest text-xs uppercase tracking-[0.22em] text-royal-deepGold">
                        Order Status
                      </p>
                      <p className="font-display text-2xl text-maroon-950">{activeOrder.status}</p>
                    </div>
                    <div className="grid h-14 w-14 place-items-center rounded-full bg-gold-gradient text-maroon-950">
                      <Package size={20} />
                    </div>
                  </div>

                  <div className="mt-7 space-y-0">
                    {stages.map((stage, idx) => {
                      const reached = activeOrder.tracking.includes(stage);
                      const isLast = idx === stages.length - 1;
                      return (
                        <div key={stage} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`grid h-9 w-9 place-items-center rounded-full border-2 transition ${
                                reached
                                  ? "border-royal-gold bg-royal-gold text-maroon-950"
                                  : "border-maroon-950/15 bg-white text-maroon-700/40"
                              }`}
                            >
                              {reached ? <Check size={14} /> : <Clock size={14} />}
                            </div>
                            {!isLast && (
                              <div
                                className={`h-12 w-0.5 ${
                                  reached ? "bg-royal-gold" : "bg-maroon-950/15"
                                }`}
                              />
                            )}
                          </div>
                          <div className={`pb-6 ${reached ? "" : "opacity-50"}`}>
                            <p className="font-crest text-sm font-bold uppercase tracking-[0.18em] text-maroon-950">
                              {stage}
                            </p>
                            <p className="mt-1 text-xs text-maroon-700">
                              {reached
                                ? `Completed ${activeOrder.date}`
                                : "Pending"}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <InfoCard icon={MapPin} title="Delivery Address" content="Royal Plaza, Mumbai" />
                    <InfoCard icon={Truck} title="Carrier" content="Atelier Express" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function InfoCard({ icon: Icon, title, content }) {
  return (
    <div className="rounded-sm border border-maroon-950/10 bg-royal-pearl p-3">
      <div className="flex items-center gap-2 text-royal-deepGold">
        <Icon size={14} />
        <p className="font-crest text-[10px] font-bold uppercase tracking-[0.22em]">{title}</p>
      </div>
      <p className="mt-1 text-sm font-bold text-maroon-950">{content}</p>
    </div>
  );
}
