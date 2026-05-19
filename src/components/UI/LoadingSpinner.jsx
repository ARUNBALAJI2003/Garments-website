import React from "react";

export default function LoadingSpinner({ size = "md", label }) {
  const dim = { sm: 24, md: 40, lg: 64 }[size];
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <div
        className="rounded-full border-[3px] border-royal-gold/20 border-t-royal-gold"
        style={{ width: dim, height: dim, animation: "spin 0.9s linear infinite" }}
      />
      {label && <p className="font-crest text-xs uppercase tracking-[0.24em] text-royal-gold">{label}</p>}
    </div>
  );
}
