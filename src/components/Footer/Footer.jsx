import React from "react";
import { motion } from "framer-motion";
import {
  Crown,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Heart,
  CreditCard,
  Shield,
  Truck,
  RotateCcw,
} from "lucide-react";
import { OrnamentDivider } from "../UI/Ornament";
import { useLanguage } from "../../context/LanguageContext";

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "Youtube", href: "#" },
  { icon: Linkedin, label: "Linkedin", href: "#" },
];

const trustIcons = [Truck, RotateCcw, Shield, CreditCard];

const instaImages = [
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80",
  "/images/insta-lehenga.png",
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&q=80",
  "/images/insta-saree.png",
  "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80",
  "https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?w=400&q=80",
];

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;

  const trustBadges = f.trust.map((b, i) => ({ ...b, icon: trustIcons[i] }));

  return (
    <footer className="relative overflow-hidden bg-cream-100 text-maroon-900">
      {/* Trust strip */}
      <div className="border-b border-royal-gold/20 bg-cream-200">
        <div className="container mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {trustBadges.map((b) => (
            <div key={b.title} className="group flex items-start gap-3 text-left">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-royal-gold/40 bg-cream-100 text-royal-gold transition-all group-hover:border-royal-gold group-hover:bg-royal-gold/10">
                <b.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-crest text-sm uppercase tracking-[0.25em] text-maroon-950 font-bold">
                  {b.title}
                </p>
                <p className="mt-1 font-serif text-base text-maroon-900">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram strip */}
      <div className="border-b border-royal-gold/20 bg-cream-50">
        <div className="container mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8 flex flex-col items-center gap-4 text-center">
            <span className="font-crest text-sm uppercase tracking-[0.4em] text-royal-deepGold font-bold">
              @rajvansh_atelier
            </span>
            <h3 className="font-display text-3xl text-maroon-950 md:text-4xl font-bold">
              {f.instaTitle1}{" "}
              <span className="italic text-royal-gold">{f.instaTitle2}</span>
            </h3>
            <OrnamentDivider />
          </div>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
            {instaImages.map((src, i) => (
              <a
                key={i}
                href="#"
                className="group relative aspect-square overflow-hidden rounded-lg border border-royal-gold/20"
              >
                <img
                  src={src}
                  alt="Atelier moment"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-transparent transition-all duration-300 group-hover:bg-maroon-900/50">
                  <Instagram className="h-6 w-6 scale-0 text-white transition-transform duration-300 group-hover:scale-100" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div id="about" className="relative bg-cream-200">
        <div className="container relative mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand column */}
            <div id="contact" className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-royal-gold/50 bg-cream-100">
                  <Crown className="h-6 w-6 text-royal-gold" />
                </span>
                <div>
                  <p className="font-crest text-sm uppercase tracking-[0.4em] text-royal-deepGold font-bold">
                    Rajvansh
                  </p>
                  <p className="font-display text-3xl italic text-maroon-950">Atelier</p>
                </div>
              </div>

              <p className="mt-6 max-w-md font-serif text-base leading-relaxed text-maroon-900">
                {f.tagline}
              </p>

              <div className="mt-7 space-y-3 font-serif text-base text-maroon-900">
                <p className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-royal-gold" /> {f.address}
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-royal-gold" /> +91 22 4000 1996
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-royal-gold" /> atelier@rajvansh.in
                </p>
              </div>

              {/* Social */}
              <div className="mt-7 flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-royal-gold/40 text-royal-deepGold transition-all hover:-translate-y-1 hover:border-royal-gold hover:bg-royal-gold/10 hover:text-royal-gold"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 gap-8 lg:col-span-8 lg:grid-cols-4">
              {f.columns.map((col) => (
                <div key={col.title}>
                  <p className="font-crest text-sm uppercase tracking-[0.3em] text-maroon-950 font-bold">
                    {col.title}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a
                          href="#"
                          className="font-serif text-base text-maroon-900 transition-colors hover:text-royal-gold font-medium"
                        >
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-royal-gold/20 bg-cream-300">
        <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
          <p className="font-serif text-sm text-maroon-900 font-medium">
            © {new Date().getFullYear()} {f.copyright}{" "}
            <Heart className="inline h-3 w-3 fill-royal-gold text-royal-gold" />{" "}
            {f.rights}
          </p>

          <div className="flex items-center gap-2">
            {["VISA", "MC", "AMEX", "UPI", "RUPAY"].map((p) => (
              <span
                key={p}
                className="rounded border border-royal-gold/30 bg-cream-100 px-2.5 py-1 font-crest text-xs tracking-widest text-maroon-950 font-bold"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
