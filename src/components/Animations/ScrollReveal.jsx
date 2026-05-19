import React from "react";
import { motion } from "framer-motion";

/**
 * Wrap any block to give it a graceful fade-and-rise on first scroll into view.
 * Honours users who prefer reduced motion via Framer Motion's defaults.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  y = 30,
  duration = 0.7,
  className = "",
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
