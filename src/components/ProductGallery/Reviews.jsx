import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ThumbsUp, Quote, BadgeCheck, ChevronDown } from "lucide-react";
import SectionIntro from "../UI/SectionIntro";
import { reviews } from "../../data/products";

export default function Reviews() {
  const [expanded, setExpanded] = useState(false);

  // Compute distribution
  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
    return {
      stars,
      count,
      percent: Math.round((count / reviews.length) * 100),
    };
  });
  const avg = (
    reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
  ).toFixed(1);

  const visible = expanded ? reviews : reviews.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-[#f5ede0] dark:bg-maroon-950 py-24 md:py-28">
      <div className="absolute inset-0 bg-ornate-pattern opacity-[0.04] dark:opacity-[0.06]" />

      <div className="container relative mx-auto max-w-7xl px-6">
        <SectionIntro
          eyebrow="From the Patrons"
          title={
            <>
              Reviews,{" "}
              <span className="italic text-royal-gold">written warmly</span>
            </>
          }
          copy="A small selection of notes our patrons have sent after living with their pieces."
          center
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Rating summary card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 overflow-hidden rounded-2xl border border-royal-gold/25 bg-ivory p-8 shadow-velvet dark:bg-maroon-900/60">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-royal-gold/10 blur-3xl" />

              <div className="relative">
                <p className="font-crest text-[10px] uppercase tracking-[0.3em] text-royal-gold">
                  Average rating
                </p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-6xl text-maroon-950 dark:text-ivory">
                    {avg}
                  </span>
                  <span className="font-serif text-base text-maroon-900/60 dark:text-ivory/60">
                    / 5
                  </span>
                </div>
                <div className="mt-2 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.round(avg)
                          ? "fill-royal-gold text-royal-gold"
                          : "text-royal-gold/20"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-2 font-serif text-sm text-maroon-900/60 dark:text-ivory/60">
                  Based on {reviews.length} verified reviews
                </p>

                {/* Distribution bars */}
                <div className="mt-7 space-y-2.5">
                  {distribution.map((d) => (
                    <div key={d.stars} className="flex items-center gap-3">
                      <span className="w-4 font-crest text-xs text-maroon-900/70 dark:text-ivory/70">
                        {d.stars}
                      </span>
                      <Star className="h-3.5 w-3.5 fill-royal-gold text-royal-gold" />
                      <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-maroon-200 dark:bg-maroon-950/60">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${d.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-deepGold to-royal-gold"
                        />
                      </div>
                      <span className="w-10 text-right font-serif text-xs text-maroon-900/60 dark:text-ivory/60">
                        {d.count}
                      </span>
                    </div>
                  ))}
                </div>

                <button className="btn-luxury mt-7 w-full rounded-full bg-gradient-to-r from-royal-gold to-deepGold py-3 font-crest text-[11px] uppercase tracking-[0.25em] text-maroon-950">
                  Write a review
                </button>
              </div>
            </div>
          </div>

          {/* Review cards */}
          <div className="space-y-5 lg:col-span-8">
            <AnimatePresence initial={false}>
              {visible.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: Math.min(i * 0.07, 0.4) }}
                  className="relative overflow-hidden rounded-2xl border border-royal-gold/20 bg-ivory p-6 shadow-velvet transition-all hover:border-royal-gold/50 hover:shadow-royal dark:border-royal-gold/15 dark:bg-maroon-900/60 md:p-8"
                >
                  <Quote className="absolute right-6 top-6 h-12 w-12 text-royal-gold/15" />

                  {/* Header */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal-gold to-deepGold font-display text-lg text-maroon-950 shadow-glow">
                      {r.author.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display text-lg text-maroon-950 dark:text-ivory">
                          {r.author}
                        </p>
                        {r.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-royal-gold/15 px-2.5 py-0.5 font-crest text-[9px] uppercase tracking-[0.25em] text-royal-gold">
                            <BadgeCheck className="h-3 w-3" /> Verified
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-3">
                        <div className="flex">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-3.5 w-3.5 ${
                                idx < r.rating
                                  ? "fill-royal-gold text-royal-gold"
                                  : "text-royal-gold/20"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-serif text-xs italic text-maroon-900/55 dark:text-ivory/55">
                          {r.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Title + body */}
                  <h4 className="mt-5 font-display text-xl text-maroon-950 dark:text-ivory">
                    {r.title}
                  </h4>
                  <p className="mt-2 font-serif text-base leading-relaxed text-maroon-900/75 dark:text-ivory/75">
                    {r.body}
                  </p>

                  {/* Footer */}
                  <div className="mt-5 flex items-center justify-between border-t border-royal-gold/10 pt-4">
                    <span className="font-crest text-[9px] uppercase tracking-[0.3em] text-royal-gold/70">
                      For: {r.product}
                    </span>
                    <button className="group/btn flex items-center gap-2 font-crest text-[10px] uppercase tracking-[0.25em] text-maroon-900/60 transition-colors hover:text-royal-gold dark:text-ivory/60">
                      <ThumbsUp className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5" />
                      Helpful · {r.helpful}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {reviews.length > 4 && (
              <div className="pt-2 text-center">
                <button
                  onClick={() => setExpanded((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-royal-gold/40 px-7 py-3 font-crest text-[10px] uppercase tracking-[0.3em] text-royal-gold transition-all hover:bg-royal-gold/10 hover:shadow-glow"
                >
                  {expanded ? "Show less" : `Show all ${reviews.length} reviews`}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
