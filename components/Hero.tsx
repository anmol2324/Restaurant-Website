"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16">
      {/* Immersive, Highly Realistic Fine Dining Backdrop */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000"
          alt="Luxury Restaurant Ambience"
          fill
          priority
          sizes="100vw"
          className="object-cover brightness-[0.35]"
        />
        {/* Warm Candlelit Ambient Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1612] via-transparent to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1612]/80 via-transparent to-[#0d1612]/20" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center md:text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-8 lg:col-span-7"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#12201a] border border-[#c5a85c]/30 text-[#c5a85c] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            ✨ Pure Gastronomy & Elegance
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-white mb-6 tracking-tight leading-[1.1]">
            Savor the Art of <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#e5cf92] to-[#c5a85c]">
              Fine Dining
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#f4f1ea]/80 mb-10 max-w-lg mx-auto md:mx-0 font-medium leading-relaxed">
            Welcome to a culinary sanctuary where heritage recipes meet contemporary culinary artistry, wrapped in a warm, sophisticated wooden and candle-lit lounge environment.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 px-4 sm:px-0">
            <Link href="/book" className="w-full sm:w-auto">
              <button className="w-full bg-gradient-to-r from-[#e5cf92] to-[#c5a85c] hover:from-[#c5a85c] hover:to-[#b39549] text-[#0d1612] px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all shadow-xl">
                Reserve A Table
              </button>
            </Link>
            <Link href="/queue" className="w-full sm:w-auto">
              <button className="w-full bg-[#12201a] border border-[#c5a85c]/40 text-[#f4f1ea] hover:bg-[#12201a]/80 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all">
                Join Virtual Queue
              </button>
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}