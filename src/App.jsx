import React from "react";
import { StoreProvider } from "./context/StoreContext";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar/Navbar";
import OfferBanner from "./components/Navbar/OfferBanner";
import Hero from "./components/Hero/Hero";
import TrendingProducts from "./components/ProductGallery/TrendingProducts";
import ProductGallery from "./components/ProductGallery/ProductGallery";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import CartDrawer from "./components/Cart/CartDrawer";
import SearchBar from "./components/Navbar/SearchBar";
import QuickView from "./components/ProductGallery/QuickView";
import Checkout from "./components/Checkout/Checkout";
import AuthModal from "./components/Checkout/AuthModal";
import AdminPanel from "./components/Admin/AdminPanel";
import Toast from "./components/UI/Toast";
import Newsletter from "./components/Newsletter/Newsletter";
import PageTransition from "./components/Animations/PageTransition";

export default function App() {
  return (
    <LanguageProvider>
    <StoreProvider>
      <PageTransition>
        <div className="min-h-screen bg-[#f5ede0] text-maroon-950">
          <Navbar />
          <main>
            <Hero />
            <TrendingProducts />
            <ProductGallery />
            <Testimonials />
            <Newsletter />
          </main>
          <Footer />

          {/* Overlays & Drawers */}
          <CartDrawer />
          <SearchBar />
          <QuickView />
          <Checkout />
          <AuthModal />
          <AdminPanel />
          <Toast />
        </div>
      </PageTransition>
    </StoreProvider>
    </LanguageProvider>
  );
}
