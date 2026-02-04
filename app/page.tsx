"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Search,
  ShoppingBag,
  Menu,
  Heart,
  Plus,
  Home,
  Compass,
  User,
  ChevronLeft,
  X,
  CheckCircle2,
  Gift,
  Watch,
  Gem,
  Shirt,
  Footprints,
  Glasses,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";

// Mock Data Produk
const PRODUCTS = [
  {
    id: 1,
    name: "Aura Minimalist Watch",
    category: "Essential Series",
    price: 1250000,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    name: "Sonic Pure ANC",
    category: "Audio Series",
    price: 3499000,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 3,
    name: "Urban Vibe Sneaker",
    category: "Footwear",
    price: 899000,
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 4,
    name: "Linen Breeze Shirt",
    category: "Apparel",
    price: 450000,
    img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=400",
  },
];

const CATEGORIES = [
  { id: "watch", name: "Jam Tangan", icon: Watch },
  { id: "gem", name: "Aksesoris", icon: Gem },
  { id: "shirt", name: "Pakaian", icon: Shirt },
  { id: "footprints", name: "Sepatu", icon: Footprints },
  { id: "glasses", name: "Kacamata", icon: Glasses },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [searchQuery, setSearchQuery] = useState("");

  // Toast Function
  const showNotification = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  // Cart Functions
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    showNotification(`${product.name} masuk keranjang!`);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // Favorite Functions
  const toggleFavorite = (product: never) => {
    if (favorites.find((f) => f.id === product.id)) {
      setFavorites((prev) => prev.filter((f) => f.id !== product.id));
      showNotification("Dihapus dari favorit");
    } else {
      setFavorites((prev) => [...prev, product]);
      showNotification("Ditambahkan ke favorit!");
    }
  };

  const totalPrice = cart.reduce((acc, curr) => acc + curr.price, 0);

  // Components for Pages
  const HomePage = () => (
    <div className="animate-in fade-in duration-500">
      {/* Hero */}
      <section className="px-6 mb-10">
        <div className="bg-gradient-to-br from-[#fdfcfb] to-[#e2d1c3] rounded-[2.5rem] p-8 relative overflow-hidden min-h-[220px] flex items-center shadow-sm">
          <div className="z-10 max-w-[60%]">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-2 block">
              Koleksi Baru 2026
            </span>
            <h1 className="text-3xl font-serif text-slate-800 mb-4 leading-tight">
              Keanggunan Dalam Kesederhanaan
            </h1>
            <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all active:scale-95">
              Jelajahi
            </button>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-100 rounded-full opacity-40 blur-3xl"></div>
          <Sparkles className="absolute right-6 top-1/2 -translate-y-1/2 w-24 h-24 text-slate-400/20" />
        </div>
      </section>

      {/* Categories */}
      <section className="mb-10">
        <div className="flex justify-between items-center px-6 mb-4">
          <h2 className="text-lg font-semibold text-slate-800 font-serif">
            Kategori Utama
          </h2>
          <button className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Lihat Semua
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto px-6 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col items-center gap-2 min-w-[70px]"
            >
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-slate-50 active:scale-90 transition-transform">
                <cat.icon className="text-slate-600 w-6 h-6" />
              </div>
              <span className="text-[11px] font-medium text-slate-600">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6 pb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-slate-800 font-serif">
            Produk Terlaris
          </h2>
          <button className="p-2 rounded-full bg-white border border-slate-100">
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="flex flex-col">
              <div className="bg-white rounded-[2rem] p-3 mb-3 relative aspect-[4/5] flex items-center justify-center overflow-hidden border border-slate-50 shadow-sm group">
                <div className="absolute top-3 right-3 z-10">
                  <button
                    onClick={() => toggleFavorite(product)}
                    className={`p-2 bg-white/90 backdrop-blur rounded-full transition-all ${favorites.find((f) => f.id === product.id) ? "text-rose-500 scale-110" : "text-slate-400"}`}
                  >
                    <Heart
                      className={`w-4 h-4 ${favorites.find((f) => f.id === product.id) ? "fill-current" : ""}`}
                    />
                  </button>
                </div>
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <h3 className="text-[13px] font-semibold text-slate-800 mb-0.5">
                {product.name}
              </h3>
              <p className="text-[11px] text-slate-400 mb-2">
                {product.category}
              </p>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-[13px] font-bold text-slate-900">
                  Rp {product.price.toLocaleString("id-ID")}
                </span>
                <button
                  onClick={() => addToCart(product)}
                  className="p-2 bg-slate-900 text-white rounded-xl active:scale-90 transition-all shadow-md"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const ExplorePage = () => (
    <div className="px-6 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-serif font-bold mb-6 pt-4">
        Jelajahi Koleksi
      </h2>
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Cari gaya Anda..."
          className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none text-sm"
        />
      </div>
      <div className="grid grid-cols-1 gap-4">
        <div className="h-40 bg-indigo-50 rounded-3xl p-6 flex flex-col justify-end relative overflow-hidden">
          <div className="z-10">
            <h3 className="text-lg font-bold text-indigo-900">
              Edisi Musim Panas
            </h3>
            <p className="text-xs text-indigo-700">Diskon hingga 40%</p>
          </div>
          <Shirt className="absolute -right-4 -top-4 w-32 h-32 text-indigo-200/50 rotate-12" />
        </div>
        <div className="h-40 bg-rose-50 rounded-3xl p-6 flex flex-col justify-end relative overflow-hidden">
          <div className="z-10">
            <h3 className="text-lg font-bold text-rose-900">
              Aksesoris Premium
            </h3>
            <p className="text-xs text-rose-700">Koleksi Terbatas</p>
          </div>
          <Gem className="absolute -right-4 -top-4 w-32 h-32 text-rose-200/50 rotate-12" />
        </div>
      </div>
    </div>
  );

  const FavoritesPage = () => (
    <div className="px-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-serif font-bold mb-6 pt-4">Favorit Saya</h2>
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-slate-300" />
          </div>
          <p className="text-slate-500 text-sm">Belum ada item favorit.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {favorites.map((product) => (
            <div key={product.id} className="flex flex-col">
              <div className="bg-white rounded-3xl p-2 relative border border-slate-50 shadow-sm">
                <img
                  src={product.img}
                  className="w-full aspect-square object-cover rounded-2xl mb-2"
                  alt={product.name}
                />
                <h3 className="text-[11px] font-bold px-1 truncate">
                  {product.name}
                </h3>
                <button
                  onClick={() => toggleFavorite(product)}
                  className="absolute top-4 right-4 text-rose-500 bg-white/80 p-1.5 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const CartPage = () => (
    <div className="px-6 animate-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-serif font-bold mb-6 pt-4">Keranjang</h2>
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ShoppingBag className="w-16 h-16 text-slate-200 mb-4" />
          <p className="text-slate-500">Keranjang Anda kosong.</p>
          <button
            onClick={() => setActiveTab("home")}
            className="mt-4 text-blue-500 font-semibold text-sm"
          >
            Mulai Belanja
          </button>
        </div>
      ) : (
        <div className="space-y-4 pb-32">
          {cart.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-4 bg-white p-3 rounded-2xl border border-slate-50 shadow-sm items-center"
            >
              <img
                src={item.img}
                className="w-20 h-20 object-cover rounded-xl"
                alt={item.name}
              />
              <div className="flex-1">
                <h4 className="text-sm font-bold text-slate-800">
                  {item.name}
                </h4>
                <p className="text-[10px] text-slate-400 mb-1">
                  {item.category}
                </p>
                <p className="text-sm font-bold text-slate-900">
                  Rp {item.price.toLocaleString("id-ID")}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(idx)}
                className="p-2 text-slate-300 hover:text-rose-500"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}

          <div className="fixed bottom-24 left-6 right-6 bg-slate-900 rounded-[2rem] p-6 text-white shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-400 text-sm">Total Pembayaran</span>
              <span className="text-xl font-bold">
                Rp {totalPrice.toLocaleString("id-ID")}
              </span>
            </div>
            <button
              onClick={() =>
                showNotification("Integrasi Midtrans akan segera hadir!")
              }
              className="w-full bg-blue-500 py-4 rounded-2xl font-bold text-sm active:scale-95 transition-transform"
            >
              Checkout Sekarang
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const ProfilePage = () => (
    <div className="px-6 animate-in fade-in duration-500">
      <div className="flex flex-col items-center pt-10 pb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 border-4 border-white shadow-md mb-4 flex items-center justify-center">
          <User className="w-12 h-12 text-slate-400" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Gifar ganteng</h2>
        <p className="text-sm text-slate-400">bapak.gifar@email.com</p>
      </div>
      <div className="space-y-3">
        {[
          "Pesanan Saya",
          "Alamat Pengiriman",
          "Metode Pembayaran",
          "Pengaturan Akun",
          "Pusat Bantuan",
        ].map((item) => (
          <div
            key={item}
            className="bg-white p-4 rounded-2xl flex justify-between items-center shadow-sm border border-slate-50"
          >
            <span className="text-sm font-medium text-slate-700">{item}</span>
            <ChevronLeft className="w-4 h-4 text-slate-300 rotate-180" />
          </div>
        ))}
        <button className="w-full py-4 text-rose-500 font-bold text-sm mt-4">
          Keluar Akun
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#f8fafc] pb-24 relative overflow-x-hidden font-sans">
      {/* Toast Notification */}
      <div
        className={`fixed top-10 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-out ${toast.show ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"}`}
      >
        <div className="bg-slate-900 text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl border border-white/10 backdrop-blur-md bg-opacity-90">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold">{toast.message}</span>
        </div>
      </div>

      {/* Header Nav */}
      <nav className="fixed top-0 w-full max-w-md z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          {/* <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
            <Sparkles className="text-white w-4 h-4" />
          </div> */}
          <span className="text-lg font-bold tracking-tight text-slate-900 font-serif">
            Twinnies Market
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-slate-500">
            <Search className="w-5 h-5" />
          </button>
          <div
            className="relative cursor-pointer"
            onClick={() => setActiveTab("cart")}
          >
            <ShoppingBag className="w-5 h-5 text-slate-500" />
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-pulse">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-24 min-h-screen">
        {activeTab === "home" && <HomePage />}
        {activeTab === "explore" && <ExplorePage />}
        {activeTab === "favorites" && <FavoritesPage />}
        {activeTab === "cart" && <CartPage />}
        {activeTab === "profile" && <ProfilePage />}
      </main>

      {activeTab === "home" && (
        <section className="px-6 mb-8">
          <div className="bg-blue-50 border border-blue-100 rounded-[2.5rem] p-8 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm text-blue-500">
              <Gift className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">
              Promo Pengguna Baru
            </h2>
            <p className="text-xs text-slate-500 mb-6 px-4">
              Klaim voucher 20% Anda sekarang.
            </p>
            <button className="w-full bg-white text-slate-800 border border-slate-200 py-3.5 rounded-2xl font-bold text-sm shadow-sm active:scale-95 transition-all">
              Klaim Voucher
            </button>
          </div>
        </section>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white/80 backdrop-blur-2xl border-t border-slate-100 px-8 py-3 flex justify-between items-center z-50">
        {[
          { id: "home", icon: Home, label: "Beranda" },
          { id: "explore", icon: Compass, label: "Eksplor" },
          { id: "favorites", icon: Heart, label: "Favorit" },
          { id: "profile", icon: User, label: "Profil" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === item.id ? "text-slate-900 scale-110" : "text-slate-400 hover:text-slate-600"}`}
          >
            <item.icon
              className={`w-6 h-6 ${activeTab === item.id ? "fill-slate-900/5" : ""}`}
            />
            <span
              className={`text-[10px] font-bold ${activeTab === item.id ? "opacity-100" : "opacity-0"}`}
            >
              {item.label}
            </span>
            {activeTab === item.id && (
              <div className="w-1 h-1 bg-slate-900 rounded-full"></div>
            )}
          </button>
        ))}
      </nav>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap");

        body {
          font-family: "Inter", sans-serif;
          -webkit-tap-highlight-color: transparent;
        }

        .font-serif {
          font-family: "Playfair Display", serif;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-in {
          animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
