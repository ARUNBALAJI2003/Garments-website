import React from "react";

export function OrnamentDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-royal-gold" />
      <svg width="40" height="14" viewBox="0 0 40 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M20 1L23 7L20 13L17 7L20 1Z"
          stroke="#c59a45"
          strokeWidth="1"
          fill="rgba(197,154,69,0.2)"
        />
        <circle cx="6" cy="7" r="2" fill="#c59a45" />
        <circle cx="34" cy="7" r="2" fill="#c59a45" />
        <line x1="9" y1="7" x2="16" y2="7" stroke="#c59a45" strokeWidth="0.5" />
        <line x1="24" y1="7" x2="31" y2="7" stroke="#c59a45" strokeWidth="0.5" />
      </svg>
      <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-royal-gold" />
    </div>
  );
}

export function OrnamentCorner({ className = "" }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 2L46 2M2 2L2 46M2 14L14 14L14 2M8 8L40 8M8 8L8 40"
        stroke="#c59a45"
        strokeWidth="1"
        opacity="0.6"
      />
      <circle cx="14" cy="14" r="2" fill="#c59a45" />
    </svg>
  );
}
