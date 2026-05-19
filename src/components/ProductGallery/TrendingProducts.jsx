import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import SectionIntro from "../UI/SectionIntro";
import { useLanguage } from "../../context/LanguageContext";

export default function TrendingProducts() {
  const { t } = useLanguage();
  const trending = products.filter((p) => ["Bestseller", "Atelier", "Runway", "Limited"].includes(p.badge)).slice(0, 4);

  return (
    <section className="relative bg-royal-pearl px-5 py-24 sm:px-8 sm:py-28">
      <div className="absolute inset-0 bg-ornate-pattern opacity-50" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionIntro
            eyebrow={t.trending.eyebrow}
            title={t.trending.title}
            copy={t.trending.copy}
          />
          <a
            href="#shop"
            className="inline-flex items-center gap-2 self-start rounded-full border-2 border-maroon-950 px-6 py-3 font-crest text-xs font-bold uppercase tracking-[0.24em] text-maroon-950 transition hover:bg-maroon-950 hover:text-royal-ivory"
          >
            {t.trending.viewAll} <ArrowRight size={14} />
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
