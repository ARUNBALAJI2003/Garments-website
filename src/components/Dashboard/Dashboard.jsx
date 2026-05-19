import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  LogOut,
  Crown,
  ChevronRight,
  Calendar,
  Truck,
} from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { products, orderHistory } from "../../data/products";
import { formatINR } from "../../utils/format";

const tabs = [
  { id: "overview", label: "Overview", icon: User },
  { id: "orders", label: "My Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Dashboard() {
  const {
    dashboardOpen,
    setDashboardOpen,
    wishlist,
    setQuickViewProduct,
    setTrackingOpen,
  } = useStore();
  const [active, setActive] = useState("overview");

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {dashboardOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 dark:bg-maroon-950/85 p-4 backdrop-blur-sm"
          onClick={() => setDashboardOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-royal-gold/25 bg-ivory shadow-royal dark:bg-maroon-950"
          >
            {/* Sidebar */}
            <aside className="flex w-72 shrink-0 flex-col border-r border-royal-gold/15 bg-pearl dark:bg-maroon-900/60">
              {/* Profile header */}
              <div className="border-b border-royal-gold/15 p-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-royal-gold to-deepGold text-maroon-950 shadow-glow">
                      <span className="font-display text-xl">A</span>
                    </div>
                    <Crown className="absolute -right-1 -top-1 h-5 w-5 text-royal-gold drop-shadow" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-maroon-950 dark:text-ivory">
                      Aditi Rao
                    </p>
                    <p className="font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold">
                      Patron · Tier I
                    </p>
                  </div>
                </div>
              </div>

              {/* Nav */}
              <nav className="flex-1 overflow-y-auto p-4">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActive(t.id)}
                    className={`mb-1 flex w-full items-center justify-between rounded-xl px-4 py-3 font-crest text-[11px] uppercase tracking-[0.2em] transition-all ${
                      active === t.id
                        ? "bg-gradient-to-r from-maroon-800 to-maroon-700 text-ivory shadow-velvet dark:from-royal-gold dark:to-deepGold dark:text-maroon-950"
                        : "text-maroon-900/70 hover:bg-pearl/80 dark:text-ivory/70 dark:hover:bg-maroon-800/40"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <t.icon className="h-4 w-4" />
                      {t.label}
                    </span>
                    <ChevronRight className="h-3 w-3 opacity-50" />
                  </button>
                ))}
              </nav>

              <button className="m-4 flex items-center justify-center gap-2 rounded-xl border border-maroon-300 px-4 py-3 font-crest text-[11px] uppercase tracking-[0.2em] text-maroon-700 transition-all hover:bg-maroon-50 dark:border-royal-gold/30 dark:text-ivory/70 dark:hover:bg-maroon-900/40">
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </aside>

            {/* Content */}
            <main className="flex-1 overflow-y-auto bg-ivory dark:bg-maroon-950">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-royal-gold/15 bg-ivory/90 px-8 py-5 backdrop-blur dark:bg-maroon-950/90">
                <div>
                  <p className="font-crest text-[10px] uppercase tracking-[0.3em] text-royal-gold">
                    My Atelier
                  </p>
                  <h2 className="font-display text-2xl text-maroon-950 dark:text-ivory">
                    {tabs.find((t) => t.id === active)?.label}
                  </h2>
                </div>
                <button
                  onClick={() => setDashboardOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-royal-gold/30 text-maroon-900 transition-colors hover:bg-pearl dark:text-ivory dark:hover:bg-maroon-900/50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-8">
                {active === "overview" && (
                  <OverviewTab
                    wishlistCount={wishlistProducts.length}
                    onSeeOrders={() => setActive("orders")}
                    onTrack={() => setTrackingOpen(true)}
                  />
                )}
                {active === "orders" && (
                  <OrdersTab onTrack={() => setTrackingOpen(true)} />
                )}
                {active === "wishlist" && (
                  <WishlistTab
                    items={wishlistProducts}
                    onQuickView={(p) => {
                      setQuickViewProduct(p);
                      setDashboardOpen(false);
                    }}
                  />
                )}
                {active === "addresses" && <AddressesTab />}
                {active === "payment" && <PaymentTab />}
                {active === "settings" && <SettingsTab />}
              </div>
            </main>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Overview ────────────────────────────────────────
function OverviewTab({ wishlistCount, onSeeOrders, onTrack }) {
  const cards = [
    { label: "Active Orders", value: "2", icon: Package, accent: true },
    { label: "Lifetime Orders", value: orderHistory.length, icon: Truck },
    { label: "Wishlist", value: wishlistCount, icon: Heart },
    { label: "Patron Since", value: "2021", icon: Calendar },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-maroon-800 via-maroon-700 to-maroon-900 p-8 text-ivory shadow-velvet">
        <p className="font-crest text-[10px] uppercase tracking-[0.3em] text-royal-gold">
          Namaste, Aditi
        </p>
        <h3 className="mt-3 font-display text-3xl">
          Welcome back to the{" "}
          <span className="italic text-royal-gold">Atelier</span>
        </h3>
        <p className="mt-3 max-w-xl font-serif text-ivory/70">
          Two pieces are presently being hand-finished for you. Our concierge
          will reach out the moment they are ready to leave the workshop.
        </p>
        <button
          onClick={onTrack}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-royal-gold px-6 py-3 font-crest text-[11px] uppercase tracking-[0.25em] text-maroon-950 transition-all hover:shadow-glow"
        >
          Track in workshop →
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`relative overflow-hidden rounded-xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-velvet ${
              c.accent
                ? "border-royal-gold bg-royal-gold/10 dark:bg-royal-gold/5"
                : "border-royal-gold/20 bg-pearl/60 dark:border-royal-gold/15 dark:bg-maroon-900/40"
            }`}
          >
            <c.icon className="h-5 w-5 text-royal-gold" />
            <p className="mt-4 font-display text-3xl text-maroon-950 dark:text-ivory">
              {c.value}
            </p>
            <p className="mt-1 font-crest text-[10px] uppercase tracking-[0.25em] text-maroon-900/60 dark:text-ivory/60">
              {c.label}
            </p>
          </div>
        ))}
      </div>

      {/* Recent orders preview */}
      <div className="rounded-2xl border border-royal-gold/20 bg-pearl/40 p-6 dark:border-royal-gold/15 dark:bg-maroon-900/40">
        <div className="mb-5 flex items-center justify-between">
          <h4 className="font-display text-xl text-maroon-950 dark:text-ivory">
            Recent commissions
          </h4>
          <button
            onClick={onSeeOrders}
            className="font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold hover:underline"
          >
            See all →
          </button>
        </div>
        <div className="space-y-3">
          {orderHistory.slice(0, 3).map((o) => (
            <div
              key={o.id}
              className="flex items-center justify-between rounded-xl border border-royal-gold/15 bg-ivory/60 px-5 py-4 dark:bg-maroon-950/40"
            >
              <div>
                <p className="font-display text-base text-maroon-950 dark:text-ivory">
                  {o.id}
                </p>
                <p className="font-serif text-xs text-maroon-900/60 dark:text-ivory/60">
                  {o.date} · {o.items} pieces
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-sm text-maroon-950 dark:text-ivory">
                  {formatINR(o.total)}
                </p>
                <p className="font-crest text-[9px] uppercase tracking-[0.3em] text-royal-gold">
                  {o.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Orders ──────────────────────────────────────────
function OrdersTab({ onTrack }) {
  return (
    <div className="space-y-3">
      {orderHistory.map((o) => (
        <div
          key={o.id}
          className="flex flex-col gap-4 rounded-xl border border-royal-gold/20 bg-pearl/40 p-6 transition-all hover:border-royal-gold/50 hover:shadow-velvet dark:border-royal-gold/15 dark:bg-maroon-900/40 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <div className="mb-2 flex items-center gap-3">
              <p className="font-display text-lg text-maroon-950 dark:text-ivory">
                {o.id}
              </p>
              <span className="rounded-full bg-royal-gold/15 px-3 py-1 font-crest text-[9px] uppercase tracking-[0.3em] text-royal-gold">
                {o.status}
              </span>
            </div>
            <p className="font-serif text-sm text-maroon-900/60 dark:text-ivory/60">
              {o.date} · {o.items} {o.items === 1 ? "piece" : "pieces"}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-display text-xl text-maroon-950 dark:text-ivory">
              {formatINR(o.total)}
            </p>
            <button
              onClick={onTrack}
              className="rounded-full border border-royal-gold/40 px-5 py-2 font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold transition-all hover:bg-royal-gold hover:text-maroon-950"
            >
              Track
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Wishlist ────────────────────────────────────────
function WishlistTab({ items, onQuickView }) {
  if (!items.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Heart className="mb-4 h-12 w-12 text-royal-gold/40" />
        <p className="font-display text-xl text-maroon-950 dark:text-ivory">
          Your wishlist is currently empty
        </p>
        <p className="mt-2 font-serif text-sm text-maroon-900/60 dark:text-ivory/60">
          Add pieces you love and they will rest here, quietly waiting.
        </p>
      </div>
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <button
          key={p.id}
          onClick={() => onQuickView(p)}
          className="group overflow-hidden rounded-xl border border-royal-gold/20 bg-pearl/40 text-left transition-all hover:border-royal-gold/60 hover:shadow-velvet dark:border-royal-gold/15 dark:bg-maroon-900/40"
        >
          <div className="aspect-[4/5] overflow-hidden">
            <img
              src={p.image}
              alt={p.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <p className="font-crest text-[9px] uppercase tracking-[0.3em] text-royal-gold">
              {p.category}
            </p>
            <p className="mt-1 truncate font-display text-base text-maroon-950 dark:text-ivory">
              {p.name}
            </p>
            <p className="mt-1 font-display text-sm text-royal-gold">
              {formatINR(p.price)}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}

// ── Addresses ───────────────────────────────────────
function AddressesTab() {
  const addresses = [
    {
      tag: "Home",
      name: "Aditi Rao",
      line1: "302, Sea Crest, Carter Road",
      line2: "Bandra West, Mumbai 400050",
      phone: "+91 98203 11122",
      primary: true,
    },
    {
      tag: "Office",
      name: "Aditi Rao",
      line1: "14th Floor, Maker Maxity",
      line2: "Bandra Kurla Complex, Mumbai 400051",
      phone: "+91 98203 11122",
    },
  ];
  return (
    <div className="space-y-4">
      {addresses.map((a) => (
        <div
          key={a.tag}
          className="flex items-start justify-between rounded-xl border border-royal-gold/20 bg-pearl/40 p-6 dark:border-royal-gold/15 dark:bg-maroon-900/40"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-royal-gold/15 px-2 py-1 font-crest text-[9px] uppercase tracking-[0.25em] text-royal-gold">
                {a.tag}
              </span>
              {a.primary && (
                <span className="rounded bg-maroon-700/15 px-2 py-1 font-crest text-[9px] uppercase tracking-[0.25em] text-maroon-700 dark:bg-ivory/10 dark:text-ivory">
                  Primary
                </span>
              )}
            </div>
            <p className="mt-3 font-display text-base text-maroon-950 dark:text-ivory">
              {a.name}
            </p>
            <p className="font-serif text-sm text-maroon-900/70 dark:text-ivory/70">
              {a.line1}
            </p>
            <p className="font-serif text-sm text-maroon-900/70 dark:text-ivory/70">
              {a.line2}
            </p>
            <p className="mt-1 font-serif text-sm text-maroon-900/60 dark:text-ivory/60">
              {a.phone}
            </p>
          </div>
          <button className="font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold hover:underline">
            Edit
          </button>
        </div>
      ))}
      <button className="w-full rounded-xl border border-dashed border-royal-gold/40 py-4 font-crest text-[10px] uppercase tracking-[0.3em] text-royal-gold transition-all hover:bg-royal-gold/5">
        + Add new address
      </button>
    </div>
  );
}

// ── Payment ─────────────────────────────────────────
function PaymentTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-royal-gold/20 bg-pearl/40 p-6 dark:border-royal-gold/15 dark:bg-maroon-900/40">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-maroon-800 to-maroon-950 text-ivory shadow-velvet">
            <span className="font-crest text-[10px] tracking-widest">VISA</span>
          </div>
          <div>
            <p className="font-display text-base text-maroon-950 dark:text-ivory">
              •••• •••• •••• 4421
            </p>
            <p className="font-serif text-xs text-maroon-900/60 dark:text-ivory/60">
              Expires 09 / 28
            </p>
          </div>
        </div>
        <button className="font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold hover:underline">
          Manage
        </button>
      </div>
      <button className="w-full rounded-xl border border-dashed border-royal-gold/40 py-4 font-crest text-[10px] uppercase tracking-[0.3em] text-royal-gold transition-all hover:bg-royal-gold/5">
        + Add payment method
      </button>
    </div>
  );
}

// ── Settings ────────────────────────────────────────
function SettingsTab() {
  return (
    <div className="space-y-4">
      {[
        { label: "Email notifications", value: "Weekly digest" },
        { label: "Marketing", value: "Subscribed" },
        { label: "Language", value: "English" },
        { label: "Currency", value: "INR · ₹" },
      ].map((s) => (
        <div
          key={s.label}
          className="flex items-center justify-between rounded-xl border border-royal-gold/20 bg-pearl/40 px-6 py-5 dark:border-royal-gold/15 dark:bg-maroon-900/40"
        >
          <div>
            <p className="font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold">
              {s.label}
            </p>
            <p className="mt-2 font-display text-base text-maroon-950 dark:text-ivory">
              {s.value}
            </p>
          </div>
          <button className="font-crest text-[10px] uppercase tracking-[0.25em] text-royal-gold hover:underline">
            Change
          </button>
        </div>
      ))}
    </div>
  );
}
