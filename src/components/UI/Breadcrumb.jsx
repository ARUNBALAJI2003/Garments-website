import React from "react";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-maroon-600">
      <a href="#" className="flex items-center gap-1 transition hover:text-royal-gold">
        <Home size={12} /> Home
      </a>
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          <ChevronRight size={12} className="text-royal-gold/50" />
          <a
            href={item.href || "#"}
            className={`transition hover:text-royal-gold ${
              idx === items.length - 1 ? "text-royal-gold" : ""
            }`}
          >
            {item.label}
          </a>
        </React.Fragment>
      ))}
    </nav>
  );
}
