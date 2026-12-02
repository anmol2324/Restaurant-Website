"use client";
import { useState, useMemo } from "react";
import { menuData, cuisines } from "@/lib/data";
import { useBookings } from "@/context/BookingContext";
import DishCard from "./DishCard";
import { Search, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function MenuSectionWrapper() {
  const { cart, removeFromCart, getCartTotal } = useBookings();
  const [activeCuisine, setActiveCuisine] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDishes = useMemo(() => {
    return menuData.filter(dish => {
      const matchesCuisine = activeCuisine === "All" || dish.cuisine === activeCuisine;
      const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCuisine && matchesSearch;
    });
  }, [activeCuisine, searchQuery]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

      {/* LEFT COLUMN: Clean Responsive Grid */}
      <div className={cart.length > 0 ? "lg:col-span-8 space-y-8" : "lg:col-span-12 space-y-8"}>
        {/* Keyword Search */}
        <div className="max-w-md mx-auto relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500">
            <Search size={18} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items (e.g. Butter Chicken, Dosa...)"
            className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-2xl pl-12 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-amber-500 font-medium transition-all text-sm"
          />
        </div>

        {/* Swipeable Horizon Cuisine Selection Tabs for Mobile Screen Widths */}
        <div className="flex gap-2 overflow-x-auto pb-3 mx-2 scrollbar-none justify-start md:justify-center">
          {cuisines.map(c => (
            <button
              key={c}
              onClick={() => setActiveCuisine(c)}
              className={`px-5 py-2 rounded-full font-bold text-xs whitespace-nowrap tracking-wide shrink-0 transition-all ${activeCuisine === c
                  ? "bg-amber-500 text-black shadow-lg"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800"
                }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Core Card Layout Grid */}
        {filteredDishes.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 text-sm font-medium">No luxury items found matching criteria.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDishes.map(dish => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: Fully Mobile-Adapted Sticky Cancellation Cart Dashboard */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="lg:col-span-4 bg-zinc-950 border border-zinc-800 rounded-3xl p-5 lg:sticky lg:top-24 shadow-2xl mt-4 lg:mt-0"
          >
            <div className="flex items-center gap-2 text-white font-black text-base mb-4 border-b border-zinc-900 pb-3">
              <ShoppingBag className="text-amber-500" size={18} />
              <h3>Your Pre-Order Manifest</h3>
            </div>

            {/* Scroll Container of Cart Items */}
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1 mb-4">
              {cart.map((item) => (
                <div key={item.dish.id} className="flex justify-between items-center bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/80">
                  <div className="max-w-[65%]">
                    <h4 className="text-white font-bold text-xs truncate">{item.dish.name}</h4>
                    <p className="text-zinc-500 text-[11px] font-semibold mt-0.5">₹{item.dish.price} × {item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black text-white">₹{item.dish.price * item.quantity}</span>
                    {/* ACCIDENTAL ADDITION CANCELLATION BUTTON CONTROL */}
                    <button
                      onClick={() => removeFromCart(item.dish.id)}
                      className="text-zinc-500 hover:text-red-400 p-1 rounded-md hover:bg-zinc-900 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-900 pt-4 space-y-4">
              <div className="flex justify-between items-center text-zinc-400 font-bold text-xs">
                <span>Pre-Order Subtotal:</span>
                <span className="text-amber-500 text-lg font-black">₹{getCartTotal()}</span>
              </div>
              <Link href="/book" className="block">
                <button className="w-full bg-amber-500 hover:bg-amber-400 text-black font-black py-3.5 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                  <span>Proceed to Book Table</span>
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}