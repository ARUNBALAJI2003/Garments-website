import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../../data/products";
import SectionIntro from "../UI/SectionIntro";
import { useLanguage } from "../../context/LanguageContext";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const testimony = testimonials[active];

  return (
    <section className="relative overflow-hidden bg-[#ede3d3] px-5 py-24 text-maroon-950 sm:px-8 sm:py-28">
      <div className="absolute inset-0 bg-ornate-pattern opacity-25" />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal-gold/8 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <SectionIntro
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          copy={t.testimonials.copy}
          center
        />

        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl rounded-sm border border-royal-deepGold/30 bg-white/80 p-8 backdrop-blur-xl sm:p-12"
            >
              <Quote size={40} className="text-royal-gold opacity-50" />

              <div className="mt-3 flex justify-center">
                {[...Array(testimony.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#c59a45" className="text-royal-gold" />
                ))}
              </div>

              <p className="mt-5 text-center font-display text-2xl leading-relaxed text-maroon-950 sm:text-3xl">
                "{testimony.quote}"
              </p>

              <div className="mt-8 flex flex-col items-center gap-3">
                <img
                  src={testimony.image}
                  alt={testimony.name}
                  className="h-16 w-16 rounded-full border-2 border-royal-gold object-cover"
                />
                <div className="text-center">
                  <p className="font-display text-lg text-maroon-950">{testimony.name}</p>
                  <p className="font-crest text-[10px] uppercase tracking-[0.28em] text-royal-deepGold">
                    {testimony.role} · {testimony.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={() => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-royal-gold/40 text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === active ? "w-8 bg-royal-gold" : "w-2 bg-royal-gold/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setActive((a) => (a + 1) % testimonials.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-royal-gold/40 text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
