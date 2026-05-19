import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Headphones, Sparkles } from "lucide-react";

export default function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setShowTip(true), 4000);
    const t2 = setTimeout(() => setShowTip(false), 11000);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  const handleSend = () => {
    if (!message.trim()) return;
    const phone = "919820011996"; // demo
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setMessage("");
    setOpen(false);
  };

  const quickReplies = [
    "Hello, I'd like a private appointment",
    "Is this piece available in my size?",
    "Help me choose a wedding sherwani",
    "I'd like to track my order",
  ];

  return (
    <>
      {/* Tooltip */}
      <AnimatePresence>
        {showTip && !open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-[60] max-w-[240px] rounded-2xl border border-royal-gold/30 bg-ivory p-4 shadow-royal dark:bg-maroon-900"
          >
            <button
              onClick={() => setShowTip(false)}
              className="absolute right-2 top-2 text-maroon-900/40 hover:text-maroon-950 dark:text-ivory/40 dark:hover:text-ivory"
            >
              <X className="h-3 w-3" />
            </button>
            <div className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-royal-gold" />
              <p className="font-serif text-sm leading-snug text-maroon-950 dark:text-ivory">
                Need a hand? Our concierge is on WhatsApp now.
              </p>
            </div>
            <span className="absolute -bottom-2 right-8 h-3 w-3 rotate-45 border-b border-r border-royal-gold/30 bg-ivory dark:bg-maroon-900" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 22 }}
            className="fixed bottom-24 right-6 z-[60] flex h-[480px] w-[360px] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-royal-gold/30 bg-ivory shadow-royal dark:bg-maroon-950"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-emerald-700 to-emerald-800 px-5 py-4 text-ivory">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shadow-lg">
                    <Headphones className="h-5 w-5" />
                  </div>
                  <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-300" />
                  </span>
                </div>
                <div>
                  <p className="font-display text-base">Atelier Concierge</p>
                  <p className="font-serif text-xs italic opacity-80">
                    Online · usually replies instantly
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900/30 transition-colors hover:bg-emerald-900/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-pearl/40 p-4 dark:bg-maroon-900/40">
              {/* Welcome msg */}
              <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-ivory px-4 py-3 shadow-sm dark:bg-maroon-950">
                <p className="font-serif text-sm leading-relaxed text-maroon-950 dark:text-ivory">
                  Namaste 🙏 Welcome to Rajvansh Atelier. How may we assist with
                  your wardrobe today?
                </p>
                <p className="mt-1 font-crest text-[8px] uppercase tracking-widest text-maroon-900/40 dark:text-ivory/40">
                  Just now
                </p>
              </div>

              {/* Quick replies */}
              <div className="space-y-2 pt-1">
                <p className="font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold">
                  Or pick a quick reply
                </p>
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    onClick={() => setMessage(q)}
                    className="block w-full rounded-xl border border-royal-gold/25 bg-ivory px-4 py-2.5 text-left font-serif text-sm text-maroon-950 transition-all hover:border-royal-gold hover:bg-royal-gold/5 dark:bg-maroon-950 dark:text-ivory dark:hover:bg-maroon-900"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Composer */}
            <div className="flex items-center gap-2 border-t border-royal-gold/15 bg-ivory p-3 dark:bg-maroon-950">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message…"
                className="h-11 flex-1 rounded-full border border-royal-gold/25 bg-pearl/50 px-4 font-serif text-sm text-maroon-950 outline-none transition-all focus:border-royal-gold dark:bg-maroon-900/40 dark:text-ivory"
              />
              <button
                onClick={handleSend}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-700 text-ivory transition-all hover:bg-emerald-800 hover:shadow-lg"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => {
          setOpen((v) => !v);
          setShowTip(false);
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 text-ivory shadow-royal transition-all hover:shadow-glow"
        aria-label="Chat with concierge"
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-30" />
        <span className="absolute inset-0 rounded-full bg-emerald-500/30 blur-xl" />
        {open ? (
          <X className="relative h-6 w-6" />
        ) : (
          <MessageCircle className="relative h-6 w-6" />
        )}
      </motion.button>
    </>
  );
}
