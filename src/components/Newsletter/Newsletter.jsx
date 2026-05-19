import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, Sparkles } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { useLanguage } from "../../context/LanguageContext";
import { OrnamentDivider } from "../UI/Ornament";

export default function Newsletter() {
  const { showToast } = useStore();
  const { t } = useLanguage();
  const n = t.newsletter;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast(n.emailError, "error");
      return;
    }
    setSubmitted(true);
    showToast(n.welcome);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 4000);
  };

  return (
    <section className="relative overflow-hidden bg-[#f5ede0] dark:bg-maroon-950 py-24 md:py-32">
      {/* Ornate background pattern */}
      <div className="absolute inset-0 bg-ornate-pattern opacity-[0.07]" />

      {/* Gold radial glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[42rem] rounded-full bg-royal-gold/15 blur-[110px]" />
      <div className="absolute -bottom-40 left-1/4 h-72 w-72 rounded-full bg-deepGold/20 blur-[90px]" />

      {/* Decorative corner ornaments */}
      <div className="pointer-events-none absolute left-8 top-8 h-20 w-20 border-l-2 border-t-2 border-royal-gold/30" />
      <div className="pointer-events-none absolute right-8 top-8 h-20 w-20 border-r-2 border-t-2 border-royal-gold/30" />
      <div className="pointer-events-none absolute bottom-8 left-8 h-20 w-20 border-b-2 border-l-2 border-royal-gold/30" />
      <div className="pointer-events-none absolute bottom-8 right-8 h-20 w-20 border-b-2 border-r-2 border-royal-gold/30" />

      <div className="container relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          {/* Eyebrow */}
          <div className="mb-8 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-royal-gold/60" />
            <Sparkles className="h-4 w-4 text-royal-gold" />
            <span className="font-crest text-xs uppercase tracking-[0.4em] text-royal-gold">
              {n.eyebrow}
            </span>
            <Sparkles className="h-4 w-4 text-royal-gold" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-royal-gold/60" />
          </div>

          {/* Heading */}
          <h2 className="font-display text-4xl leading-tight text-maroon-950 dark:text-ivory sm:text-5xl md:text-6xl">
            {n.title1}
            <span className="block italic text-royal-gold shine-text">
              {n.title2}
            </span>
          </h2>

          <div className="mx-auto my-8 flex justify-center">
            <OrnamentDivider />
          </div>

          {/* Description */}
          <p className="mx-auto max-w-2xl font-serif text-lg leading-relaxed text-maroon-700/80 dark:text-ivory/70 md:text-xl">
            {n.copy}
          </p>

          {/* Form */}
          <div className="mx-auto mt-12 max-w-xl">
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center justify-center gap-3 rounded-full border border-royal-gold/40 bg-royal-gold/10 px-8 py-5"
              >
                <CheckCircle className="h-6 w-6 text-royal-gold" />
                <span className="font-crest text-sm uppercase tracking-[0.25em] text-royal-gold">
                  {n.onList}
                </span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="group relative flex flex-col items-stretch gap-3 sm:flex-row sm:gap-0"
              >
                <div className="relative flex-1">
                  <Mail className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-royal-gold/70" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={n.placeholder}
                    className="h-14 w-full rounded-full border border-royal-gold/30 bg-maroon-900/60 pl-14 pr-6 font-serif text-base text-ivory placeholder:text-maroon-700/50 dark:text-ivory/40 backdrop-blur-md outline-none transition-all focus:border-royal-gold focus:ring-2 focus:ring-royal-gold/30 sm:rounded-r-none sm:border-r-0"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-luxury group/btn relative flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-deepGold via-royal-gold to-deepGold px-10 font-crest text-sm uppercase tracking-[0.25em] text-maroon-950 transition-all hover:shadow-glow sm:rounded-l-none"
                >
                  <span>{n.subscribe}</span>
                  <Send className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </form>
            )}

            <p className="mt-6 font-serif text-xs italic text-maroon-700/50 dark:text-ivory/40">
              {n.privacy}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
