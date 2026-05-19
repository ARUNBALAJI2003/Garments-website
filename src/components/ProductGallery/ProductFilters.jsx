import React from "react";

export default function ProductFilters({ filters, active, onChange }) {
  return (
    <div className="space-y-4">
      {Object.entries(filters).map(([key, values]) => (
        <FilterRow
          key={key}
          label={key === "categories" ? "Collection" : key === "occasions" ? "Occasion" : "Silhouette"}
          values={values}
          value={active[key]}
          onChange={(v) => onChange(key, v)}
        />
      ))}
    </div>
  );
}

function FilterRow({ label, values, value, onChange }) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <span className="w-32 font-crest text-xs font-bold uppercase tracking-[0.28em] text-maroon-800">
        {label}
      </span>
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {values.map((item) => (
          <button
            key={item}
            onClick={() => onChange(item)}
            className={`whitespace-nowrap rounded-full border px-4 py-2 font-crest text-xs font-semibold uppercase tracking-[0.16em] transition ${
              value === item
                ? "border-royal-gold bg-gold-gradient text-maroon-950 shadow-glow"
                : "border-maroon-700/40 bg-white/60 text-maroon-800 hover:border-royal-gold hover:text-royal-gold"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
