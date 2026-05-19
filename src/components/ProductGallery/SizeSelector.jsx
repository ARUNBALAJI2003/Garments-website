import React from "react";

export default function SizeSelector({ sizes, value, onChange, dark = false }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p
          className={`font-crest text-[10px] font-bold uppercase tracking-[0.24em] ${
            dark ? "text-royal-gold" : "text-royal-deepGold"
          }`}
        >
          Select Size
        </p>
        <button
          className={`text-xs underline-offset-2 hover:underline ${
            dark ? "text-royal-pearl/70" : "text-maroon-700"
          }`}
        >
          Size guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button
            key={s}
            onClick={() => onChange(s)}
            className={`min-w-[3rem] rounded-sm border px-3 py-2 text-sm font-bold transition ${
              value === s
                ? "border-royal-gold bg-royal-gold text-maroon-950"
                : dark
                ? "border-royal-gold/30 bg-white/5 text-maroon-700 hover:border-royal-gold"
                : "border-maroon-950/20 bg-white text-maroon-950 hover:border-royal-gold"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
