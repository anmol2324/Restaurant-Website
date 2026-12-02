"use client";
import Link from "next/link";

export default function SavedPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#050505] text-white p-4">
      <h1 className="text-2xl font-black mb-2">Saved Collection</h1>
      <p className="text-zinc-400 text-sm mb-6">Pre-orders are now managed inside your live profile manifest.</p>
      <Link href="/">
        <button className="bg-amber-500 text-black px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider">
          Explore Main Menu
        </button>
      </Link>
    </div>
  );
}