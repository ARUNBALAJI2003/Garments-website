import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, AlertCircle, Info } from "lucide-react";
import { useStore } from "../../context/StoreContext";

export default function Toast() {
  const { toast } = useStore();

  const icons = {
    success: <Check size={18} />,
    error: <AlertCircle size={18} />,
    info: <Info size={18} />
  };

  const colors = {
    success: "border-emerald-400/60 bg-emerald-500/15 text-emerald-200",
    error: "border-rose-400/60 bg-rose-500/15 text-rose-200",
    info: "border-royal-gold/60 bg-royal-gold/15 text-royal-gold"
  };

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 60, scale: 0.9 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-xl shadow-velvet ${
            colors[toast.kind] || colors.success
          }`}
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10">
            {icons[toast.kind] || icons.success}
          </span>
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
