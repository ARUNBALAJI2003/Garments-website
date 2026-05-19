import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { OrnamentDivider } from "../UI/Ornament";
import { useLanguage } from "../../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section className="relative isolate overflow-hidden bg-[#f5ede0] pt-32 sm:pt-36">
      {/* Backdrop image with overlay */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=2400&q=85"
          alt=""
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5ede0]/85 via-[#f5ede0]/70 to-[#f5ede0]" />
        <div className="absolute inset-0 bg-ornate-pattern opacity-40" />
      </div>

      {/* Decorative gold orbs */}
      <div className="absolute -left-32 top-40 h-72 w-72 rounded-full bg-royal-gold/20 blur-[120px]" />
      <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-maroon-700/40 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pb-32">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3 rounded-full border border-royal-gold/40 bg-royal-gold/10 px-4 py-2 backdrop-blur">
              <Sparkles size={14} className="text-royal-gold" />
              <span className="font-crest text-[10px] uppercase tracking-[0.32em] text-royal-deepGold">
                {h.eyebrow}
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-6 font-display text-[52px] font-medium leading-[0.98] text-maroon-950 sm:text-7xl lg:text-8xl xl:text-[96px]">
              {h.title1}
              <br />
              <span className="italic shine-text">{h.title2}</span>
              <br />
              {h.title3}
            </h1>

            <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-maroon-700 sm:text-2xl">
              {h.subtitle}
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#shop"
                className="btn-luxury group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gold-gradient px-8 py-4 font-crest text-sm font-bold uppercase tracking-[0.24em] text-maroon-950 shadow-royal transition hover:shadow-glow"
              >
                {h.shopBtn}
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href="#editorial"
                className="inline-flex items-center gap-3 rounded-full border border-maroon-700/50 bg-maroon-950/5 px-8 py-4 font-crest text-sm font-bold uppercase tracking-[0.24em] text-maroon-800 transition hover:border-royal-gold hover:bg-royal-gold/10 hover:text-maroon-950"
              >
                {h.lookbookBtn}
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-royal-gold/20 pt-8">
              {[h.stat1, h.stat2, h.stat3].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-royal-deepGold">{num}</p>
                  <p className="mt-1 font-crest text-[9px] uppercase tracking-[0.24em] text-maroon-600">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side - layered images */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative h-[480px] lg:h-[600px]"
          >
            {/* Main image */}
            <div className="absolute right-0 top-0 h-[88%] w-[68%] overflow-hidden rounded-[2px] border border-royal-gold/40 shadow-deep">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85"
                alt="Bridal lehenga"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-maroon-950/70 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-crest text-[9px] uppercase tracking-[0.32em] text-royal-gold">
                  {h.badge1}
                </p>
                <p className="mt-1 font-display text-xl text-royal-ivory">{h.badge2}</p>
              </div>
            </div>

            {/* Secondary image */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute bottom-0 left-0 h-[55%] w-[52%] overflow-hidden rounded-[2px] border border-royal-gold/40 shadow-deep"
            >
              <img
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85"
                alt="Wedding sherwani"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-maroon-950/70 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="font-crest text-[9px] uppercase tracking-[0.32em] text-royal-gold">
                  {h.badge3}
                </p>
                <p className="mt-1 font-display text-xl text-royal-ivory">{h.badge4}</p>
              </div>
            </motion.div>

            {/* Floating rating badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute right-6 top-6 z-10 rounded-full border border-royal-gold bg-[#f5ede0]/95 px-4 py-3 shadow-velvet backdrop-blur"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11} fill="#c59a45" className="text-royal-gold" />
                  ))}
                </div>
                <span className="font-crest text-xs font-bold text-royal-deepGold">4.9</span>
              </div>
              <p className="mt-1 font-crest text-[8px] uppercase tracking-[0.2em] text-maroon-600">
                {h.reviews}
              </p>
            </motion.div>

            {/* Decorative corner */}
            <div className="absolute -right-4 -top-4 h-12 w-12 border-r-2 border-t-2 border-royal-gold opacity-60" />
            <div className="absolute -bottom-4 -left-4 h-12 w-12 border-b-2 border-l-2 border-royal-gold opacity-60" />
          </motion.div>
        </div>

        <OrnamentDivider className="mt-16" />
      </div>
    </section>
  );
}
