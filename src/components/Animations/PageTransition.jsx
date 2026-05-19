import React from "react";
import { motion } from "framer-motion";

/**
 * Subtle ease-in entrance for full pages or hero-level sections.
 * Use for primary mount-time transitions (not scroll-triggered).
 */
export default function PageTransition({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
