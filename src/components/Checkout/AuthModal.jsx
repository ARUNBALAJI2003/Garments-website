import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Crown } from "lucide-react";
import { useStore } from "../../context/StoreContext";

export default function AuthModal() {
  const { authOpen, setAuthOpen, showToast } = useStore();
  const [mode, setMode] = useState("login");

  function handleSubmit(e) {
    e.preventDefault();
    setAuthOpen(false);
    showToast(mode === "login" ? "Welcome back to the atelier" : "Account created — welcome to royalty");
  }

  return (
    <AnimatePresence>
      {authOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/40 /85 backdrop-blur-md p-4"
          onClick={() => setAuthOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-sm border border-royal-gold/30 bg-royal-ivory shadow-velvet md:grid-cols-2"
          >
            <button
              onClick={() => setAuthOpen(false)}
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-maroon-900/80 text-royal-ivory transition hover:bg-royal-gold hover:text-maroon-950"
            >
              <X size={15} />
            </button>

            {/* Image side */}
            <div className="relative hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85"
                alt="Rajvansh Atelier"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-maroon-950/60 via-maroon-950/20 to-maroon-950/60" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <Crown size={32} className="text-royal-gold drop-shadow-lg" />
                <p className="mt-4 font-crest text-xs uppercase tracking-[0.32em] text-royal-gold">
                  Royal Member Access
                </p>
                <p className="mt-2 font-display text-3xl leading-tight text-white drop-shadow-md">
                  Step into the atelier.
                </p>
                <p className="mt-3 font-serif text-base text-white/90 drop-shadow">
                  Save your wardrobe, track orders, and unlock exclusive bridal previews.
                </p>
              </div>
            </div>

            {/* Form side */}
            <div className="p-7 md:p-9">
              <p className="font-crest text-xs uppercase tracking-[0.28em] text-royal-deepGold">
                {mode === "login" ? "Welcome Back" : "Join the Royalty"}
              </p>
              <h2 className="mt-2 font-display text-3xl text-maroon-950">
                {mode === "login" ? "Sign In" : "Create Account"}
              </h2>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {mode === "register" && (
                  <InputField icon={User} type="text" placeholder="Full name" />
                )}
                <InputField icon={Mail} type="email" placeholder="Email address" />
                <InputField icon={Lock} type="password" placeholder="Password" />

                {mode === "login" && (
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 text-maroon-700">
                      <input type="checkbox" className="accent-royal-gold" /> Remember me
                    </label>
                    <a className="text-royal-deepGold hover:underline" href="#">
                      Forgot password?
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-luxury w-full rounded-full bg-maroon-900 py-3.5 font-crest text-xs font-bold uppercase tracking-[0.24em] text-royal-ivory transition hover:bg-maroon-800"
                >
                  {mode === "login" ? "Sign In" : "Create Account"}
                </button>
              </form>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-maroon-950/15" />
                <span className="text-[10px] uppercase tracking-[0.24em] text-maroon-700">or</span>
                <div className="h-px flex-1 bg-maroon-950/15" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button className="rounded-full border border-maroon-950/20 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:border-royal-gold">
                  Google
                </button>
                <button className="rounded-full border border-maroon-950/20 py-2.5 text-xs font-bold uppercase tracking-wider transition hover:border-royal-gold">
                  Apple
                </button>
              </div>

              <p className="mt-6 text-center text-xs text-maroon-700">
                {mode === "login" ? "Don't have an account?" : "Already a member?"}{" "}
                <button
                  onClick={() => setMode(mode === "login" ? "register" : "login")}
                  className="font-bold text-royal-deepGold underline-offset-2 hover:underline"
                >
                  {mode === "login" ? "Register" : "Sign in"}
                </button>
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function InputField({ icon: Icon, ...props }) {
  return (
    <div className="relative">
      <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-royal-deepGold" />
      <input
        {...props}
        className="w-full rounded-sm border border-maroon-950/20 bg-white py-3 pl-10 pr-3 text-sm outline-none transition focus:border-royal-gold focus:ring-1 focus:ring-royal-gold/30"
      />
    </div>
  );
}
