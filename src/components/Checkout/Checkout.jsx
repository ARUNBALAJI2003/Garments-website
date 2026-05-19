import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, CreditCard, Truck, MapPin, User } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { currency } from "../../utils/format";

export default function Checkout() {
  const { checkoutOpen, setCheckoutOpen, cart, cartTotal, showToast } = useStore();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const steps = [
    { num: 1, label: "Shipping", icon: MapPin },
    { num: 2, label: "Payment", icon: CreditCard },
    { num: 3, label: "Review", icon: Check }
  ];

  function placeOrder() {
    setDone(true);
    setTimeout(() => {
      setCheckoutOpen(false);
      setDone(false);
      setStep(1);
      showToast("Order placed successfully");
    }, 2400);
  }

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] overflow-y-auto bg-black/40 /85 backdrop-blur-md"
        >
          <div className="min-h-full p-4 sm:p-8">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mx-auto max-w-5xl overflow-hidden rounded-sm border border-royal-gold/30 bg-royal-ivory shadow-velvet"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-maroon-950/10 bg-maroon-950 p-5 text-maroon-950 ">
                <div>
                  <p className="font-crest text-xs uppercase tracking-[0.24em] text-royal-gold">
                    Atelier Checkout
                  </p>
                  <p className="font-display text-2xl">Complete Your Order</p>
                </div>
                <button
                  onClick={() => setCheckoutOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-royal-gold/30 transition hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>

              {done ? (
                <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, ease: "backOut" }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-gold-gradient text-maroon-950"
                  >
                    <Check size={32} strokeWidth={3} />
                  </motion.div>
                  <h3 className="mt-5 font-display text-3xl text-maroon-950">Thank you, royal client.</h3>
                  <p className="mt-2 max-w-md font-serif text-base text-maroon-800">
                    Your order has entered our atelier. A concierge will reach out within 24 hours to confirm
                    measurements and delivery preferences.
                  </p>
                </div>
              ) : (
                <>
                  {/* Steps */}
                  <div className="flex items-center justify-center gap-3 border-b border-maroon-950/10 px-6 py-5">
                    {steps.map((s, idx) => (
                      <React.Fragment key={s.num}>
                        <div
                          className={`flex items-center gap-2 ${
                            step >= s.num ? "text-maroon-950" : "text-maroon-700/40"
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 place-items-center rounded-full border-2 transition ${
                              step >= s.num
                                ? "border-royal-gold bg-royal-gold text-maroon-950"
                                : "border-maroon-950/20"
                            }`}
                          >
                            {step > s.num ? <Check size={14} /> : <s.icon size={14} />}
                          </span>
                          <span className="hidden font-crest text-[10px] uppercase tracking-[0.22em] sm:block">
                            {s.label}
                          </span>
                        </div>
                        {idx < steps.length - 1 && (
                          <div
                            className={`h-px w-8 sm:w-16 ${
                              step > s.num ? "bg-royal-gold" : "bg-maroon-950/15"
                            }`}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="grid gap-0 md:grid-cols-[1fr_360px]">
                    {/* Form */}
                    <div className="p-6 md:p-8">
                      {step === 1 && (
                        <div>
                          <h3 className="font-display text-2xl text-maroon-950">Shipping Details</h3>
                          <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <Field label="First Name" placeholder="Aanya" />
                            <Field label="Last Name" placeholder="Kapoor" />
                            <Field label="Email" placeholder="aanya@royal.in" />
                            <Field label="Phone" placeholder="+91 98765 43210" />
                            <Field label="Address" placeholder="Royal Plaza, Lane 7" full />
                            <Field label="City" placeholder="Mumbai" />
                            <Field label="Pincode" placeholder="400001" />
                          </div>
                        </div>
                      )}
                      {step === 2 && (
                        <div>
                          <h3 className="font-display text-2xl text-maroon-950">Payment</h3>
                          <div className="mt-5 space-y-3">
                            {[
                              ["Credit / Debit Card", "Secure international gateway"],
                              ["UPI", "PhonePe · GPay · Paytm"],
                              ["Net Banking", "All major Indian banks"],
                              ["Cash on Delivery", "Available for orders below ₹50,000"]
                            ].map(([title, sub], i) => (
                              <label
                                key={title}
                                className="flex cursor-pointer items-start gap-3 rounded-sm border border-maroon-950/15 bg-white p-4 transition has-[:checked]:border-royal-gold has-[:checked]:bg-royal-gold/5"
                              >
                                <input
                                  type="radio"
                                  name="pay"
                                  defaultChecked={i === 0}
                                  className="mt-1 accent-royal-gold"
                                />
                                <div>
                                  <p className="font-crest text-sm font-bold uppercase tracking-[0.18em]">
                                    {title}
                                  </p>
                                  <p className="text-xs text-maroon-700">{sub}</p>
                                </div>
                              </label>
                            ))}
                          </div>
                        </div>
                      )}
                      {step === 3 && (
                        <div>
                          <h3 className="font-display text-2xl text-maroon-950">Review Your Order</h3>
                          <div className="mt-5 space-y-3">
                            {cart.map((item) => (
                              <div
                                key={item.key}
                                className="flex items-center gap-3 rounded-sm border border-maroon-950/10 bg-white p-3"
                              >
                                <img
                                  src={item.image}
                                  className="h-16 w-14 rounded-sm object-cover"
                                  alt={item.name}
                                />
                                <div className="flex-1">
                                  <p className="font-display text-base">{item.name}</p>
                                  <p className="text-xs text-maroon-700">
                                    {item.size} · {item.color} · Qty {item.quantity}
                                  </p>
                                </div>
                                <p className="font-bold">{currency(item.price * item.quantity)}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-8 flex justify-between">
                        <button
                          onClick={() => setStep(Math.max(1, step - 1))}
                          disabled={step === 1}
                          className="rounded-full border border-maroon-950/20 px-6 py-3 font-crest text-xs font-bold uppercase tracking-[0.22em] text-maroon-950 transition hover:bg-maroon-950 hover:text-maroon-950  disabled:opacity-30"
                        >
                          Back
                        </button>
                        {step < 3 ? (
                          <button
                            onClick={() => setStep(step + 1)}
                            className="rounded-full bg-maroon-950 px-7 py-3 font-crest text-xs font-bold uppercase tracking-[0.22em] text-maroon-950  transition hover:bg-maroon-800"
                          >
                            Continue
                          </button>
                        ) : (
                          <button
                            onClick={placeOrder}
                            className="btn-luxury rounded-full bg-gold-gradient px-7 py-3 font-crest text-xs font-bold uppercase tracking-[0.22em] text-maroon-950 shadow-glow"
                          >
                            Place Order
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Order summary */}
                    <div className="border-l border-maroon-950/10 bg-royal-pearl p-6 md:p-8">
                      <p className="font-crest text-xs uppercase tracking-[0.24em] text-royal-deepGold">
                        Order Summary
                      </p>
                      <div className="mt-4 space-y-3 border-b border-maroon-950/10 pb-4 text-sm">
                        <div className="flex justify-between">
                          <span>Items ({cart.length})</span>
                          <span>{currency(cartTotal)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span className="text-emerald-600">Free</span>
                        </div>
                        <div className="flex justify-between">
                          <span>GST</span>
                          <span>Inclusive</span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-baseline justify-between">
                        <span className="font-crest text-xs uppercase tracking-[0.22em]">Total</span>
                        <span className="font-display text-2xl font-bold">{currency(cartTotal)}</span>
                      </div>
                      <div className="mt-6 flex items-center gap-2 rounded-sm border border-royal-gold/40 bg-white p-3 text-xs text-maroon-700">
                        <Truck size={14} className="text-royal-gold" />
                        Estimated delivery in 14-21 days
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, placeholder, full }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="font-crest text-[10px] font-bold uppercase tracking-[0.22em] text-royal-deepGold">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-sm border border-maroon-950/20 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-royal-gold focus:ring-1 focus:ring-royal-gold/30"
      />
    </div>
  );
}
