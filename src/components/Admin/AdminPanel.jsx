import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, Search, Plus, Edit2, Trash2, TrendingUp, Package,
  AlertCircle, IndianRupee, ShoppingBag, Save, XCircle,
  Star, ChevronDown, Image as ImageIcon, Tag, Layers,
  BarChart2, Eye, Check,
} from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { products as initialProducts } from "../../data/products";
import { formatINR } from "../../utils/format";

const CATEGORIES = ["Women", "Men", "Festive", "Kids"];
const OCCASIONS  = ["Wedding", "Reception", "Sangeet", "Mehendi", "Festive"];
const TYPES      = ["Lehenga", "Saree", "Sherwani", "Suit", "Gown", "Kurti", "Anarkali", "Sharara"];
const BADGES     = ["Bestseller", "Atelier", "Runway", "New", "Limited"];
const SIZES      = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];
const COLORS     = ["Crimson", "Maroon", "Ivory", "Gold", "Champagne", "Emerald", "Rose", "Lavender", "Navy", "Black", "Wine", "Peach", "Mint", "Pink", "Yellow"];

const SAMPLE_IMAGES = [
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1622122201714-77da0ca8e5d2?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1606293926249-ed22a335a8b6?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1596435779494-93e6d1c91d57?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1610030181087-540017dc9d61?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
];

const EMPTY_FORM = {
  name: "", category: "Bridal", type: "Lehenga", occasion: "Wedding",
  badge: "New", price: "", originalPrice: "", stock: "",
  rating: "4.5", reviews: "0", description: "",
  colors: [], sizes: [], image: SAMPLE_IMAGES[0],
};

export default function AdminPanel() {
  const { adminOpen, setAdminOpen, showToast } = useStore();
  const [items, setItems]         = useState(initialProducts);
  const [search, setSearch]       = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm]     = useState(EMPTY_FORM);
  const [activeTab, setActiveTab] = useState("inventory"); // inventory | analytics
  const [confirmDelete, setConfirmDelete] = useState(null);

  /* ── filtered list ── */
  const filtered = useMemo(
    () => items.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()) ||
        p.type?.toLowerCase().includes(search.toLowerCase())
    ),
    [items, search]
  );

  /* ── stats ── */
  const stats = useMemo(() => ({
    total:    items.length,
    lowStock: items.filter((p) => p.stock < 10).length,
    value:    items.reduce((s, p) => s + p.price * p.stock, 0),
    topRated: items.filter((p) => p.rating >= 4.8).length,
  }), [items]);

  /* ── inline edit ── */
  const startEdit = (p) => {
    setEditingId(p.id);
    setEditValues({ name: p.name, price: p.price, stock: p.stock, badge: p.badge });
  };

  const saveEdit = (id) => {
    setItems((prev) => prev.map((p) =>
      p.id === id
        ? { ...p,
            name:  editValues.name  || p.name,
            price: Number(editValues.price) || p.price,
            stock: Number(editValues.stock) || p.stock,
            badge: editValues.badge || p.badge }
        : p
    ));
    setEditingId(null);
    showToast("Inventory updated");
  };

  /* ── delete ── */
  const confirmRemove = (id) => setConfirmDelete(id);
  const doRemove = () => {
    setItems((prev) => prev.filter((p) => p.id !== confirmDelete));
    showToast("Item removed from inventory", "info");
    setConfirmDelete(null);
  };

  /* ── add new product ── */
  const handleAddToggle = (key, val, arr) => {
    setAddForm((f) => ({
      ...f,
      [arr]: f[arr].includes(val)
        ? f[arr].filter((v) => v !== val)
        : [...f[arr], val],
    }));
  };

  const handleAddSubmit = () => {
    if (!addForm.name || !addForm.price || !addForm.stock) {
      showToast("Please fill in name, price, and stock", "error");
      return;
    }
    const newItem = {
      ...addForm,
      id:            Date.now(),
      price:         Number(addForm.price),
      originalPrice: Number(addForm.originalPrice) || Number(addForm.price),
      stock:         Number(addForm.stock),
      rating:        Number(addForm.rating) || 4.5,
      reviews:       Number(addForm.reviews) || 0,
      colors:        addForm.colors.length ? addForm.colors : ["Maroon"],
      sizes:         addForm.sizes.length  ? addForm.sizes  : ["M"],
      color:         addForm.colors[0] || "Maroon",
      images:        [addForm.image],
    };
    setItems((prev) => [newItem, ...prev]);
    setAddForm(EMPTY_FORM);
    setShowAddModal(false);
    showToast(`"${newItem.name}" added to inventory`);
  };

  /* ── export CSV ── */
  const exportCSV = () => {
    const header = "ID,Name,Category,Type,Price,Stock,Rating,Badge";
    const rows   = items.map((p) =>
      `${p.id},"${p.name}",${p.category},${p.type},${p.price},${p.stock},${p.rating},${p.badge}`
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = "rajvansh-inventory.csv"; a.click();
    URL.revokeObjectURL(url);
    showToast("Inventory exported as CSV");
  };

  if (!adminOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-maroon-950/60 p-3 sm:p-4 backdrop-blur-sm"
        onClick={() => setAdminOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 24 }}
          transition={{ type: "spring", damping: 26 }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex h-[94vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-royal-gold/30 bg-[#f5ede0] shadow-royal"
        >
          {/* ── Header ── */}
          <header className="flex shrink-0 items-center justify-between border-b border-royal-gold/20 bg-cream-200 px-6 py-4 sm:px-8">
            <div>
              <p className="font-crest text-[10px] uppercase tracking-[0.3em] text-royal-deepGold">
                Atelier Office
              </p>
              <h2 className="font-display text-xl text-maroon-900 sm:text-2xl">
                Inventory <span className="italic text-royal-gold">Management</span>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {/* Tab switcher */}
              <div className="hidden items-center gap-1 rounded-full border border-royal-gold/30 bg-cream-300 p-1 sm:flex">
                {[
                  { id: "inventory", icon: Package, label: "Inventory" },
                  { id: "analytics", icon: BarChart2, label: "Analytics" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-crest text-[10px] uppercase tracking-[0.2em] transition-all ${
                      activeTab === tab.id
                        ? "bg-royal-gold text-maroon-950"
                        : "text-maroon-700 hover:text-royal-gold"
                    }`}
                  >
                    <tab.icon className="h-3 w-3" /> {tab.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setAdminOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-royal-gold/30 text-maroon-700 transition hover:bg-royal-gold/10 hover:text-royal-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* ── Stats strip ── */}
          <div className="shrink-0 grid grid-cols-2 gap-3 border-b border-royal-gold/15 bg-cream-200/60 px-6 py-4 sm:grid-cols-4">
            <StatCard icon={Package}      label="Total SKUs"           value={stats.total}            accent="gold" />
            <StatCard icon={AlertCircle}  label="Low Stock Alerts"     value={stats.lowStock}         accent="warn" />
            <StatCard icon={IndianRupee}  label="Inventory Value"      value={formatINR(stats.value)} accent="gold" />
            <StatCard icon={TrendingUp}   label="Top Rated (≥ 4.8★)"  value={stats.topRated}         accent="green" />
          </div>

          {activeTab === "inventory" ? (
            <>
              {/* ── Toolbar ── */}
              <div className="shrink-0 flex flex-col gap-3 border-b border-royal-gold/15 bg-[#f5ede0] px-6 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-royal-gold/70" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, category, type…"
                    className="h-10 w-full rounded-full border border-royal-gold/30 bg-white/70 pl-11 pr-4 font-serif text-sm text-maroon-950 outline-none transition focus:border-royal-gold focus:ring-2 focus:ring-royal-gold/20 placeholder:text-maroon-600/50"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={exportCSV}
                    className="inline-flex items-center gap-1.5 rounded-full border border-royal-gold/40 bg-white/70 px-4 py-2 font-crest text-[10px] uppercase tracking-[0.22em] text-maroon-700 transition hover:border-royal-gold hover:text-royal-deepGold"
                  >
                    <BarChart2 className="h-3.5 w-3.5" /> Export CSV
                  </button>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-luxury inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-royal-deepGold via-royal-gold to-royal-deepGold px-5 py-2 font-crest text-[10px] uppercase tracking-[0.22em] text-maroon-950 shadow-sm transition hover:shadow-glow"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add New Piece
                  </button>
                </div>
              </div>

              {/* ── Table ── */}
              <div className="flex-1 overflow-auto">
                <table className="w-full min-w-[700px]">
                  <thead className="sticky top-0 z-10 bg-[#ede3d3]/95 backdrop-blur">
                    <tr className="border-b border-royal-gold/20">
                      {["Piece", "Category", "Price (₹)", "Stock", "Rating", "Status", "Actions"].map((h) => (
                        <th key={h} className="px-5 py-3 text-left font-crest text-[9px] uppercase tracking-[0.3em] text-royal-deepGold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => {
                      const editing  = editingId === p.id;
                      const lowStock = p.stock < 10;
                      return (
                        <tr key={p.id} className="border-b border-royal-gold/10 transition-colors hover:bg-cream-200/50">
                          {/* Piece */}
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <div className="h-14 w-11 shrink-0 overflow-hidden rounded-md border border-royal-gold/20 bg-maroon-200/30">
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="h-full w-full object-cover"
                                  onError={(e) => {
                                    e.target.src = SAMPLE_IMAGES[p.id % SAMPLE_IMAGES.length];
                                  }}
                                />
                              </div>
                              <div className="min-w-0">
                                {editing ? (
                                  <input
                                    value={editValues.name}
                                    onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                                    className="h-8 w-40 rounded border border-royal-gold/40 bg-white px-2 font-serif text-sm text-maroon-950 outline-none focus:border-royal-gold"
                                  />
                                ) : (
                                  <p className="font-display text-sm text-maroon-950 leading-tight truncate max-w-[160px]">{p.name}</p>
                                )}
                                <p className="mt-0.5 font-crest text-[9px] uppercase tracking-[0.22em] text-royal-gold/70">
                                  #{String(p.id).padStart(4, "0")}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="px-5 py-3">
                            <span className="rounded-full bg-royal-gold/15 px-2.5 py-1 font-crest text-[9px] uppercase tracking-[0.2em] text-royal-deepGold">
                              {p.category}
                            </span>
                            <p className="mt-1 font-serif text-[10px] text-maroon-600">{p.type}</p>
                          </td>

                          {/* Price */}
                          <td className="px-5 py-3">
                            {editing ? (
                              <input
                                type="number"
                                value={editValues.price}
                                onChange={(e) => setEditValues({ ...editValues, price: e.target.value })}
                                className="h-8 w-28 rounded border border-royal-gold/40 bg-white px-2 font-display text-sm text-maroon-950 outline-none focus:border-royal-gold"
                              />
                            ) : (
                              <div>
                                <p className="font-display text-sm font-semibold text-maroon-950">{formatINR(p.price)}</p>
                                {p.originalPrice > p.price && (
                                  <p className="font-serif text-[10px] text-maroon-600 line-through">{formatINR(p.originalPrice)}</p>
                                )}
                              </div>
                            )}
                          </td>

                          {/* Stock */}
                          <td className="px-5 py-3">
                            {editing ? (
                              <input
                                type="number"
                                value={editValues.stock}
                                onChange={(e) => setEditValues({ ...editValues, stock: e.target.value })}
                                className="h-8 w-20 rounded border border-royal-gold/40 bg-white px-2 font-display text-sm text-maroon-950 outline-none focus:border-royal-gold"
                              />
                            ) : (
                              <span className={`font-display text-sm font-semibold ${lowStock ? "text-amber-600" : "text-maroon-950"}`}>
                                {p.stock}
                              </span>
                            )}
                          </td>

                          {/* Rating */}
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-1">
                              <Star className="h-3.5 w-3.5 fill-royal-gold text-royal-gold" />
                              <span className="font-display text-sm text-maroon-950">{p.rating}</span>
                            </div>
                            <p className="mt-0.5 font-serif text-[10px] text-maroon-600">({p.reviews} reviews)</p>
                          </td>

                          {/* Status */}
                          <td className="px-5 py-3">
                            {editing ? (
                              <select
                                value={editValues.badge}
                                onChange={(e) => setEditValues({ ...editValues, badge: e.target.value })}
                                className="h-8 rounded border border-royal-gold/40 bg-white px-2 font-crest text-[10px] text-maroon-950 outline-none focus:border-royal-gold"
                              >
                                {BADGES.map((b) => <option key={b}>{b}</option>)}
                              </select>
                            ) : lowStock ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 font-crest text-[9px] uppercase tracking-[0.2em] text-amber-700 border border-amber-200">
                                <AlertCircle className="h-3 w-3" /> Low Stock
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 font-crest text-[9px] uppercase tracking-[0.2em] text-emerald-700 border border-emerald-200">
                                <Check className="h-3 w-3" /> In Stock
                              </span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="px-5 py-3">
                            <div className="flex items-center justify-end gap-1.5">
                              {editing ? (
                                <>
                                  <button
                                    onClick={() => saveEdit(p.id)}
                                    className="flex items-center gap-1 rounded-full bg-royal-gold px-3 py-1.5 font-crest text-[9px] uppercase tracking-[0.2em] text-maroon-950 hover:shadow-glow transition"
                                  >
                                    <Save className="h-3 w-3" /> Save
                                  </button>
                                  <button
                                    onClick={() => setEditingId(null)}
                                    className="rounded-full border border-maroon-300/60 px-3 py-1.5 font-crest text-[9px] uppercase tracking-[0.2em] text-maroon-600 transition hover:border-maroon-500"
                                  >
                                    Cancel
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => startEdit(p)}
                                    title="Edit"
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-royal-gold/40 text-royal-deepGold transition hover:bg-royal-gold/15 hover:border-royal-gold"
                                  >
                                    <Edit2 className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    onClick={() => confirmRemove(p.id)}
                                    title="Delete"
                                    className="flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-400 transition hover:bg-red-50 hover:border-red-400 hover:text-red-600"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {!filtered.length && (
                      <tr>
                        <td colSpan={7} className="px-6 py-20 text-center">
                          <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-royal-gold/30" />
                          <p className="font-serif italic text-maroon-600">No pieces match your search.</p>
                          <button
                            onClick={() => setSearch("")}
                            className="mt-3 font-crest text-[10px] uppercase tracking-[0.2em] text-royal-deepGold underline underline-offset-2"
                          >
                            Clear search
                          </button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Row count */}
              <div className="shrink-0 border-t border-royal-gold/15 bg-cream-200/40 px-6 py-2.5">
                <p className="font-crest text-[9px] uppercase tracking-[0.25em] text-maroon-600">
                  Showing {filtered.length} of {items.length} pieces
                </p>
              </div>
            </>
          ) : (
            /* ── Analytics tab ── */
            <div className="flex-1 overflow-auto p-6">
              <AnalyticsView items={items} />
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* ── Add Product Modal ── */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-maroon-950/70 p-4 backdrop-blur"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-royal-gold/30 bg-[#f5ede0] shadow-royal"
            >
              {/* Modal header */}
              <div className="flex shrink-0 items-center justify-between border-b border-royal-gold/20 bg-cream-200 px-6 py-4">
                <div>
                  <p className="font-crest text-[9px] uppercase tracking-[0.3em] text-royal-deepGold">New Product</p>
                  <h3 className="font-display text-lg text-maroon-900">Add Atelier Piece</h3>
                </div>
                <button onClick={() => setShowAddModal(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-royal-gold/30 text-maroon-700 hover:bg-royal-gold/10 hover:text-royal-gold">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {/* Image picker */}
                <div>
                  <label className="mb-2 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">
                    <ImageIcon className="inline h-3.5 w-3.5 mr-1" />Select Image
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {SAMPLE_IMAGES.map((src, i) => (
                      <button
                        key={i}
                        onClick={() => setAddForm((f) => ({ ...f, image: src }))}
                        className={`relative aspect-[3/4] overflow-hidden rounded-lg border-2 transition ${
                          addForm.image === src ? "border-royal-gold shadow-glow" : "border-transparent opacity-60 hover:opacity-90"
                        }`}
                      >
                        <img src={src} alt="" className="h-full w-full object-cover" />
                        {addForm.image === src && (
                          <div className="absolute inset-0 flex items-center justify-center bg-royal-gold/20">
                            <Check className="h-5 w-5 text-royal-gold" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Description */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">
                      Product Name *
                    </label>
                    <input
                      value={addForm.name}
                      onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="e.g. Rani Pink Sharara Set"
                      className="h-10 w-full rounded-lg border border-royal-gold/30 bg-white/80 px-3 font-serif text-sm text-maroon-950 outline-none focus:border-royal-gold focus:ring-1 focus:ring-royal-gold/30 placeholder:text-maroon-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">
                      Badge
                    </label>
                    <select
                      value={addForm.badge}
                      onChange={(e) => setAddForm((f) => ({ ...f, badge: e.target.value }))}
                      className="h-10 w-full rounded-lg border border-royal-gold/30 bg-white/80 px-3 font-serif text-sm text-maroon-950 outline-none focus:border-royal-gold"
                    >
                      {BADGES.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">
                    Description
                  </label>
                  <textarea
                    value={addForm.description}
                    onChange={(e) => setAddForm((f) => ({ ...f, description: e.target.value }))}
                    rows={2}
                    placeholder="Describe the craftsmanship and heritage…"
                    className="w-full rounded-lg border border-royal-gold/30 bg-white/80 px-3 py-2 font-serif text-sm text-maroon-950 outline-none focus:border-royal-gold focus:ring-1 focus:ring-royal-gold/30 placeholder:text-maroon-400 resize-none"
                  />
                </div>

                {/* Category / Type / Occasion */}
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Category *", key: "category", options: CATEGORIES },
                    { label: "Type",       key: "type",     options: TYPES },
                    { label: "Occasion",   key: "occasion", options: OCCASIONS },
                  ].map(({ label, key, options }) => (
                    <div key={key}>
                      <label className="mb-1.5 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">{label}</label>
                      <select
                        value={addForm[key]}
                        onChange={(e) => setAddForm((f) => ({ ...f, [key]: e.target.value }))}
                        className="h-10 w-full rounded-lg border border-royal-gold/30 bg-white/80 px-3 font-serif text-sm text-maroon-950 outline-none focus:border-royal-gold"
                      >
                        {options.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>

                {/* Pricing & Stock */}
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Price (₹) *",     key: "price" },
                    { label: "Original (₹)",    key: "originalPrice" },
                    { label: "Stock (units) *",  key: "stock" },
                  ].map(({ label, key }) => (
                    <div key={key}>
                      <label className="mb-1.5 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">{label}</label>
                      <input
                        type="number"
                        value={addForm[key]}
                        onChange={(e) => setAddForm((f) => ({ ...f, [key]: e.target.value }))}
                        placeholder="0"
                        className="h-10 w-full rounded-lg border border-royal-gold/30 bg-white/80 px-3 font-serif text-sm text-maroon-950 outline-none focus:border-royal-gold placeholder:text-maroon-400"
                      />
                    </div>
                  ))}
                </div>

                {/* Sizes */}
                <div>
                  <label className="mb-2 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">
                    <Layers className="inline h-3.5 w-3.5 mr-1" />Sizes Available
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleAddToggle("sizes", s, "sizes")}
                        className={`rounded-full px-3 py-1 font-crest text-[10px] uppercase tracking-[0.2em] border transition ${
                          addForm.sizes.includes(s)
                            ? "bg-royal-gold border-royal-gold text-maroon-950"
                            : "border-royal-gold/30 bg-white/60 text-maroon-700 hover:border-royal-gold"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <label className="mb-2 block font-crest text-[10px] uppercase tracking-[0.25em] text-royal-deepGold">
                    <Tag className="inline h-3.5 w-3.5 mr-1" />Available Colors
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {COLORS.map((c) => (
                      <button
                        key={c}
                        onClick={() => handleAddToggle("colors", c, "colors")}
                        className={`rounded-full px-3 py-1 font-crest text-[10px] uppercase tracking-[0.2em] border transition ${
                          addForm.colors.includes(c)
                            ? "bg-royal-gold border-royal-gold text-maroon-950"
                            : "border-royal-gold/30 bg-white/60 text-maroon-700 hover:border-royal-gold"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal footer */}
              <div className="shrink-0 flex justify-end gap-3 border-t border-royal-gold/20 bg-cream-200/50 px-6 py-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="rounded-full border border-maroon-300/60 px-6 py-2.5 font-crest text-[10px] uppercase tracking-[0.22em] text-maroon-700 transition hover:border-maroon-500"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSubmit}
                  className="btn-luxury rounded-full bg-gradient-to-r from-royal-deepGold via-royal-gold to-royal-deepGold px-6 py-2.5 font-crest text-[10px] uppercase tracking-[0.22em] text-maroon-950 shadow-sm hover:shadow-glow transition"
                >
                  Add to Inventory
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Confirm Delete Dialog ── */}
      <AnimatePresence>
        {confirmDelete !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-maroon-950/70 p-4 backdrop-blur"
            onClick={() => setConfirmDelete(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-royal-gold/25 bg-[#f5ede0] p-8 text-center shadow-royal"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 border border-red-200">
                <Trash2 className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="font-display text-xl text-maroon-950">Remove this piece?</h3>
              <p className="mt-2 font-serif text-sm text-maroon-600">
                This action will permanently remove the item from your inventory.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="flex-1 rounded-full border border-royal-gold/30 py-2.5 font-crest text-[10px] uppercase tracking-[0.22em] text-maroon-700 transition hover:border-royal-gold"
                >
                  Keep it
                </button>
                <button
                  onClick={doRemove}
                  className="flex-1 rounded-full bg-red-500 py-2.5 font-crest text-[10px] uppercase tracking-[0.22em] text-white transition hover:bg-red-600"
                >
                  Yes, Remove
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
}

/* ── Stat Card ── */
function StatCard({ icon: Icon, label, value, accent }) {
  const styles = {
    gold:  { wrap: "border-royal-gold/30 bg-white/70",       icon: "bg-royal-gold/15 border-royal-gold/40 text-royal-deepGold" },
    warn:  { wrap: "border-amber-200 bg-amber-50/70",         icon: "bg-amber-100 border-amber-200 text-amber-600" },
    green: { wrap: "border-emerald-200 bg-emerald-50/60",     icon: "bg-emerald-100 border-emerald-200 text-emerald-600" },
  };
  const s = styles[accent] || styles.gold;
  return (
    <div className={`flex items-center gap-3 rounded-xl border p-4 transition hover:-translate-y-0.5 hover:shadow-velvet ${s.wrap}`}>
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${s.icon}`}>
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-crest text-[9px] uppercase tracking-[0.28em] text-maroon-600">{label}</p>
        <p className="font-display text-lg text-maroon-950 leading-tight">{value}</p>
      </div>
    </div>
  );
}

/* ── Analytics Tab ── */
function AnalyticsView({ items }) {
  const byCategory = items.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  const topProducts = [...items].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const lowStock    = items.filter((p) => p.stock < 10).sort((a, b) => a.stock - b.stock);
  const totalValue  = items.reduce((s, p) => s + p.price * p.stock, 0);
  const avgRating   = (items.reduce((s, p) => s + p.rating, 0) / items.length).toFixed(2);
  const maxCount    = Math.max(...Object.values(byCategory));

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Inventory Value", value: formatINR(totalValue), sub: "across all products" },
          { label: "Average Rating",        value: `${avgRating} ★`,      sub: "customer satisfaction" },
          { label: "Avg Price",             value: formatINR(Math.round(items.reduce((s,p)=>s+p.price,0)/items.length)), sub: "per piece" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-royal-gold/25 bg-white/70 p-5">
            <p className="font-crest text-[9px] uppercase tracking-[0.28em] text-royal-deepGold">{s.label}</p>
            <p className="mt-1 font-display text-2xl text-maroon-950">{s.value}</p>
            <p className="mt-1 font-serif text-xs text-maroon-600">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Category breakdown */}
        <div className="rounded-xl border border-royal-gold/25 bg-white/70 p-6">
          <h4 className="mb-4 font-crest text-[10px] uppercase tracking-[0.28em] text-royal-deepGold">Products by Category</h4>
          <div className="space-y-3">
            {Object.entries(byCategory).map(([cat, count]) => (
              <div key={cat}>
                <div className="mb-1 flex justify-between">
                  <span className="font-crest text-[10px] uppercase tracking-[0.2em] text-maroon-800">{cat}</span>
                  <span className="font-display text-sm text-maroon-950">{count}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / maxCount) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-royal-deepGold to-royal-gold"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top rated */}
        <div className="rounded-xl border border-royal-gold/25 bg-white/70 p-6">
          <h4 className="mb-4 font-crest text-[10px] uppercase tracking-[0.28em] text-royal-deepGold">Top Rated Pieces</h4>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="font-crest text-xs text-maroon-400 w-4">{i + 1}</span>
                <img src={p.image} alt={p.name} className="h-10 w-8 rounded object-cover border border-royal-gold/20"
                  onError={(e) => { e.target.src = SAMPLE_IMAGES[i % SAMPLE_IMAGES.length]; }} />
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm text-maroon-950 truncate">{p.name}</p>
                  <p className="font-crest text-[9px] text-maroon-600">{p.category}</p>
                </div>
                <span className="flex items-center gap-1 font-display text-sm text-royal-deepGold shrink-0">
                  <Star className="h-3 w-3 fill-royal-gold text-royal-gold" />{p.rating}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Low stock alert */}
        {lowStock.length > 0 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-6 lg:col-span-2">
            <h4 className="mb-4 font-crest text-[10px] uppercase tracking-[0.28em] text-amber-700 flex items-center gap-1.5">
              <AlertCircle className="h-3.5 w-3.5" /> Low Stock Alerts ({lowStock.length} items)
            </h4>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lowStock.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-lg border border-amber-200 bg-white/70 p-3">
                  <img src={p.image} alt={p.name} className="h-12 w-10 rounded object-cover"
                    onError={(e) => { e.target.src = SAMPLE_IMAGES[p.id % SAMPLE_IMAGES.length]; }} />
                  <div className="min-w-0">
                    <p className="font-serif text-sm text-maroon-950 truncate">{p.name}</p>
                    <p className="font-crest text-[9px] text-amber-600">{p.stock} left in stock</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
