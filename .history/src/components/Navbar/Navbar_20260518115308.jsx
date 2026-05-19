import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Crown, Globe, Heart, Menu, Search, ShoppingBag, User, X, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { collections } from "../../data/products";
import { useStore } from "../../context/StoreContext";
import { useLanguage } from "../../context/LanguageContext";
import MegaMenu from "./MegaMenu";
import OfferBanner from "./OfferBanner";

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
];

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const current = LANGUAGES.find((l) => l.code === language);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Switch Language"
        className="flex items-center gap-1.5 h-10 rounded-full border border-royal-gold/30 px-3 text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold hover:border-royal-gold"
      >
        <Globe size={15} className="text-royal-gold" />
        <span className="hidden sm:inline font-crest text-[10px] uppercase tracking-[0.2em]">{current.flag} {current.label}</span>
        <span className="sm:hidden font-crest text-[10px]">{current.flag}</span>
        <ChevronDown size={11} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full mt-2 w-40 overflow-hidden rounded-2xl border border-royal-gold/25 bg-[#f5ede0]/97 shadow-velvet backdrop-blur-xl z-50"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => { setLanguage(lang.code); setOpen(false); }}
                className={`flex w-full items-center gap-2.5 px-4 py-3 font-crest text-xs uppercase tracking-[0.18em] transition hover:bg-royal-gold/10 hover:text-royal-gold ${
                  language === lang.code
                    ? "bg-royal-gold/15 text-royal-deepGold font-bold"
                    : "text-maroon-700"
                }`}
              >
                <span className="text-base">{lang.flag}</span>
                {lang.label}
                {language === lang.code && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-royal-gold" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileLangButtons() {
  const { language, setLanguage } = useLanguage();
  return (
    <>
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 font-crest text-xs uppercase tracking-[0.15em] transition ${
            language === lang.code
              ? "bg-royal-gold/20 text-royal-deepGold font-bold border border-royal-gold/40"
              : "text-maroon-700 hover:bg-royal-gold/10"
          }`}
        >
          <span>{lang.flag}</span> {lang.label}
        </button>
      ))}
    </>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredCollection, setHoveredCollection] = useState(null);
  const { t } = useLanguage();
  const {
    cartCount,
    wishlist,
    setCartOpen,
    setSearchOpen,
    setAuthOpen,
    setAdminOpen,
  } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "translate-y-0" : ""}`}>
        <OfferBanner />
        <header className={`px-3 transition-all duration-500 sm:px-6 ${scrolled ? "py-2" : "py-3"}`}>
          <nav
            className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border border-royal-deepGold/25 px-4 text-maroon-900 transition-all duration-500 sm:px-6 ${
              scrolled
                ? "bg-[#f5ede0]/95 py-2 shadow-velvet backdrop-blur-2xl"
                : "bg-[#f5ede0]/60 py-3 shadow-glow backdrop-blur-xl"
            }`}
          >
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center rounded-full border border-royal-gold/60 bg-gradient-to-br from-royal-gold/30 to-royal-gold/5">
                <Crown size={20} className="text-royal-gold" />
                <span className="absolute -inset-px rounded-full border border-royal-gold/30 animate-pulse-slow" />
              </span>
              <span>
                <span className="block font-crest text-sm font-semibold tracking-[0.28em] text-royal-gold">
                  RAJVANSH
                </span>
                <span className="block font-serif text-[10px] uppercase tracking-[0.4em] text-maroon-600 italic">
                  · Atelier ·
                </span>
              </span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden items-center gap-8 lg:flex">
              {collections.map((collection) => (
                <div
                  key={collection.name}
                  className="relative py-3"
                  onMouseEnter={() => setHoveredCollection(collection.name)}
                  onMouseLeave={() => setHoveredCollection(null)}
                >
                  <button className="flex items-center gap-1 font-crest text-sm font-bold uppercase tracking-[0.2em] text-maroon-900 transition hover:text-royal-gold">
                    {collection.name}
                    <ChevronDown
                      size={13}
                      className={`transition ${hoveredCollection === collection.name ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {hoveredCollection === collection.name && <MegaMenu collection={collection} />}
                  </AnimatePresence>
                </div>
              ))}
              <a
                href="#about"
                className="font-crest text-sm font-bold uppercase tracking-[0.2em] text-maroon-900 transition hover:text-royal-gold"
              >
                {t.nav.about}
              </a>
              <a
                href="#contact"
                className="font-crest text-sm font-bold uppercase tracking-[0.2em] text-maroon-900 transition hover:text-royal-gold"
              >
                {t.nav.contact}
              </a>
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <LanguageSwitcher />

              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="grid h-10 w-10 place-items-center rounded-full text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
              >
                <Search size={18} />
              </button>

              <button
                onClick={() => setAuthOpen(true)}
                aria-label="Account"
                className="hidden h-10 w-10 place-items-center rounded-full text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold sm:grid"
              >
                <User size={18} />
              </button>

              <button
                onClick={() => setAdminOpen(true)}
                aria-label="Atelier office"
                title="Atelier office"
                className="hidden h-10 w-10 place-items-center rounded-full text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold lg:grid"
              >
                <LayoutDashboard size={18} />
              </button>

              <a
                href="#wishlist"
                aria-label="Wishlist"
                className="relative grid h-10 w-10 place-items-center rounded-full text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
              >
                <Heart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-royal-gold text-[9px] font-bold text-maroon-950">
                    {wishlist.length}
                  </span>
                )}
              </a>

              <button
                onClick={() => setCartOpen(true)}
                aria-label="Cart"
                className="relative grid h-10 w-10 place-items-center rounded-full text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-royal-gold text-[9px] font-bold text-maroon-950">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Menu"
                className="grid h-10 w-10 place-items-center rounded-full text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold lg:hidden"
              >
                <Menu size={18} />
              </button>
            </div>
          </nav>
        </header>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-maroon-950/85 backdrop-blur-md lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-[88%] max-w-sm overflow-y-auto border-l border-royal-gold/30 bg-[#f5ede0]"
            >
              <div className="flex items-center justify-between border-b border-royal-gold/20 p-5">
                <span className="font-crest text-sm tracking-[0.24em] text-royal-gold">RAJVANSH</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-royal-gold/30 text-maroon-700"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-1 p-5">
                {/* Mobile language switcher */}
                <div className="rounded-xl border border-royal-gold/20 bg-white/5 p-3 mb-3">
                  <p className="font-crest text-[9px] uppercase tracking-[0.24em] text-royal-deepGold mb-2 flex items-center gap-1.5">
                    <Globe size={10} /> {t.nav.language}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <MobileLangButtons />
                  </div>
                </div>

                {collections.map((c) => (
                  <details key={c.name} className="group rounded-xl border border-royal-gold/20 bg-white/5 p-1">
                    <summary className="flex cursor-pointer items-center justify-between p-3 font-crest text-sm uppercase tracking-[0.2em] text-maroon-700">
                      {c.name}
                      <ChevronDown size={14} className="transition group-open:rotate-180" />
                    </summary>
                    <div className="grid grid-cols-2 gap-1 p-2">
                      {c.links.map((link) => (
                        <a
                          key={link}
                          href="#shop"
                          className="rounded-lg px-3 py-2 text-xs text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  </details>
                ))}

                {[
                  [t.nav.about, "#about"],
                  [t.nav.contact, "#contact"],
                  [t.nav.faq, "#faq"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl border border-royal-gold/20 bg-white/5 p-3 font-crest text-sm uppercase tracking-[0.2em] text-maroon-700 transition hover:border-royal-gold hover:text-royal-gold"
                  >
                    {label}
                  </a>
                ))}

                <button
                  onClick={() => {
                    setAuthOpen(true);
                    setMenuOpen(false);
                  }}
                  className="mt-4 w-full rounded-full bg-gold-gradient py-3 font-crest text-sm font-bold uppercase tracking-[0.24em] text-maroon-950"
                >
                  {t.nav.signIn}
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
