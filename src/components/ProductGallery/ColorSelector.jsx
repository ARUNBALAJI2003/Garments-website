import React from "react";

const COLOR_MAP = {
  Maroon: "#741b28",
  Ivory: "#fff8e9",
  Cream: "#f5e6c4",
  Crimson: "#9a2638",
  Gold: "#c59a45",
  Champagne: "#f7e7c4",
  Wine: "#722f37",
  Rose: "#e8a4b6",
  Emerald: "#1f5f3f",
  Black: "#0a0a0a",
  Navy: "#1e3a5f",
  "Royal Blue": "#1e3a5f",
  Pink: "#e91e63",
  Sky: "#87ceeb",
  Mint: "#98ff98",
  Peach: "#ffcba4",
  Lavender: "#b497d6",
  Yellow: "#f4c542",
  Red: "#c1272d",
  Green: "#2d5e3e"
};

export default function ColorSelector({ colors, value, onChange, dark = false }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p
          className={`font-crest text-[10px] font-bold uppercase tracking-[0.24em] ${
            dark ? "text-royal-gold" : "text-royal-deepGold"
          }`}
        >
          Color: <span className={dark ? "text-royal-pearl" : "text-maroon-950"}>{value}</span>
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            title={c}
            className={`relative h-10 w-10 rounded-full border-2 transition ${
              value === c
                ? "border-royal-gold scale-110"
                : dark
                ? "border-royal-gold/30 hover:border-royal-gold/70"
                : "border-maroon-950/20 hover:border-royal-gold"
            }`}
            style={{ background: COLOR_MAP[c] || "#999" }}
          >
            {value === c && (
              <span className="absolute -inset-1 rounded-full border border-royal-gold animate-pulse-slow" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
