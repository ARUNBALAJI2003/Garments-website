import React from "react";
import { Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function OfferBanner() {
  const { t } = useLanguage();
  const offers = t.offers;

  return (
    <div className="relative z-50 overflow-hidden border-b border-royal-gold/25 bg-cream-200 py-2">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...offers, ...offers, ...offers].map((offer, idx) => (
          <span
            key={idx}
            className="mx-8 flex items-center gap-2 font-crest text-[11px] uppercase tracking-[0.28em] text-royal-deepGold"
          >
            <Sparkles size={11} className="text-royal-gold" /> {offer}
          </span>
        ))}
      </div>
    </div>
  );
}
