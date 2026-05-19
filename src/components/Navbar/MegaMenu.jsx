import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function MegaMenu({ collection }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3"
    >
      <div className="overflow-hidden rounded-2xl border border-royal-gold/30 bg-cream-50 shadow-glow backdrop-blur-2xl">
        <div className="grid grid-cols-[220px_1fr]">
          {/* Image side */}
          <div className="relative h-full overflow-hidden">
            <img src={collection.image} alt={collection.name} className="h-full w-full object-cover"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80"; }} />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/80 via-maroon-900/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="font-crest text-[10px] uppercase tracking-[0.32em] text-royal-gold">
                {collection.name} Edit
              </p>
              <p className="mt-1 font-display text-2xl text-royal-ivory">SS '26</p>
            </div>
          </div>

          {/* Links side */}
          <div className="p-6">
            <div className="mb-4">
              <p className="font-display text-2xl text-maroon-900">{collection.name} Collection</p>
              <p className="mt-1 text-sm leading-6 text-maroon-600">{collection.tagline}</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {collection.links.map((link) => (
                <a
                  key={link}
                  href="#shop"
                  className="group flex items-center justify-between rounded-lg border border-transparent px-3 py-2 text-sm text-maroon-700 transition hover:border-royal-gold/30 hover:bg-royal-gold/10 hover:text-royal-gold"
                >
                  <span>{link}</span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>

            <div className="mt-5 border-t border-royal-gold/20 pt-4">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 font-crest text-xs uppercase tracking-[0.24em] text-royal-deepGold transition hover:text-royal-gold"
              >
                Explore full {collection.name.toLowerCase()} edit
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
