"use client";
import { Dish } from "@/lib/data";
import { useBookings } from "@/context/BookingContext";
import { Star, Clock, PlusCircle } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function DishCard({ dish }: { dish: Dish }) {
  const { addToCart, cart } = useBookings();
  const cartCount = cart.find(item => item.dish.id === dish.id)?.quantity || 0;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="luxury-panel rounded-2xl overflow-hidden flex flex-col h-full group transition-all duration-300 shadow-xl"
    >
      <div className="relative h-56 w-full">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12201a] via-transparent to-transparent" />

        {/* Pure Veg / Non-Veg Indicators */}
        <div className="absolute top-4 left-4 bg-[#0d1612]/90 backdrop-blur-md px-3 py-1 rounded-md text-[11px] font-bold tracking-wider flex items-center gap-2 border border-[#c5a85c]/20">
          <span className={`w-2 h-2 rounded-full ${dish.isVeg ? "bg-green-500" : "bg-red-500"}`}></span>
          <span className="text-[#f4f1ea] font-serif">{dish.cuisine}</span>
        </div>

        <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-zinc-300 flex items-center gap-1 border border-white/5">
          <Clock size={12} className="text-[#e5cf92]" />
          <span>{dish.prepTime}</span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-transparent to-[#0d1612]/40">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="text-xl font-serif font-bold text-white tracking-tight">{dish.name}</h3>
          <div className="flex items-center gap-1 bg-[#0d1612] px-2 py-0.5 rounded border border-[#c5a85c]/30 text-xs font-bold text-[#e5cf92] shrink-0">
            <Star size={12} fill="currentColor" />
            <span>{dish.rating}</span>
          </div>
        </div>

        <p className="text-[#f4f1ea]/70 text-xs font-medium leading-relaxed mb-6 flex-grow">{dish.description}</p>

        <div className="mt-auto pt-4 border-t border-[#c5a85c]/10 flex justify-between items-center gap-4">
          <div className="text-2xl font-serif font-bold text-[#e5cf92]">₹{dish.price}</div>

          <button
            onClick={() => addToCart(dish)}
            className="bg-gradient-to-r from-[#e5cf92] to-[#c5a85c] text-[#0d1612] font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md active:scale-95"
          >
            <PlusCircle size={14} />
            <span>Add {cartCount > 0 && `(${cartCount})`}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}