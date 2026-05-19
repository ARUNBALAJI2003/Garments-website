import React, { createContext, useContext, useState, useCallback, useRef } from "react";

const StoreContext = createContext(null);

const COUPONS = {
  ROYAL15: { code: "ROYAL15", discount: 0.15 },
  ATELIER10: { code: "ATELIER10", discount: 0.10 },
  WEDDING20: { code: "WEDDING20", discount: 0.20 }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const showToast = useCallback((message, kind = "success") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, kind, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  const addToCart = useCallback((product, options = {}) => {
    const { size = product.sizes?.[0], color = product.colors?.[0], quantity = 1 } = options;
    const key = `${product.id}-${size}-${color}`;
    setCart(prev => {
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { ...product, key, size, color, quantity }];
    });
    showToast(`${product.name} added to cart`);
  }, [showToast]);

  const removeFromCart = useCallback((key) => {
    setCart(prev => prev.filter(i => i.key !== key));
  }, []);

  const updateQuantity = useCallback((key, qty) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(i => i.key !== key));
    } else {
      setCart(prev => prev.map(i => i.key === key ? { ...i, quantity: qty } : i));
    }
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist(prev => {
      if (prev.includes(product.id)) {
        showToast("Removed from wishlist", "info");
        return prev.filter(id => id !== product.id);
      } else {
        showToast("Added to wishlist");
        return [...prev, product.id];
      }
    });
  }, [showToast]);

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist]);

  const applyCoupon = useCallback((code) => {
    const coupon = COUPONS[code.toUpperCase()];
    if (coupon) {
      setAppliedCoupon(coupon);
      showToast(`Coupon ${coupon.code} applied!`);
      return true;
    } else {
      showToast("Invalid coupon code", "error");
      return false;
    }
  }, [showToast]);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast("Coupon removed", "info");
  }, [showToast]);

  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const cartDiscount = appliedCoupon ? Math.round(cartSubtotal * appliedCoupon.discount) : 0;
  const cartTotal = cartSubtotal - cartDiscount;
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <StoreContext.Provider value={{
      cart, cartOpen, setCartOpen,
      cartCount, cartSubtotal, cartDiscount, cartTotal,
      addToCart, removeFromCart, updateQuantity,
      wishlist, toggleWishlist, isWishlisted,
      searchOpen, setSearchOpen,
      authOpen, setAuthOpen,
      checkoutOpen, setCheckoutOpen,
      adminOpen, setAdminOpen,
      quickViewProduct, setQuickViewProduct,
      appliedCoupon, applyCoupon, removeCoupon,
      toast, showToast,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
