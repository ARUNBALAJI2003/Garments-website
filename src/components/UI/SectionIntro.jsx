import React from "react";

export default function SectionIntro({ eyebrow, title, copy, center = false, dark = false }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-10 bg-royal-deepGold" />
          <p className="font-crest text-xs uppercase tracking-[0.32em] text-royal-deepGold font-bold">
            {eyebrow}
          </p>
          <span className="h-px w-10 bg-royal-deepGold" />
        </div>
      )}
      <h2 className="mt-4 font-display text-5xl font-semibold leading-[1.1] text-maroon-950 sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      {copy && (
        <p className="mt-5 font-serif text-xl leading-relaxed text-maroon-800">
          {copy}
        </p>
      )}
    </div>
  );
}
