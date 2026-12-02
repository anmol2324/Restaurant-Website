"use client";
import { useState } from "react";
import Link from "next/link";
import { ChefHat, User, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/#about" },
    { name: "Service", path: "/#service" },
    { name: "Menu", path: "/#menu" },
    { name: "Virtual Queue", path: "/queue" },
    { name: "Contact", path: "/#contact" },
  ];

  return (
    <>
      <nav className="bg-zinc-950/95 border-b border-zinc-900 sticky top-0 z-50 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tighter text-white">
            <ChefHat size={24} className="text-amber-500" />
            <span>GOURMET<span className="text-amber-500">HAVEN</span></span>
          </Link>

          {/* Desktop Links (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.path} className="font-bold text-sm tracking-wide text-zinc-400 hover:text-white transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Action Buttons (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/bookings" className="flex items-center gap-2 text-zinc-400 hover:text-white font-bold text-sm transition-colors">
              <User size={18} />
              <span>My Bookings</span>
            </Link>
            <Link href="/book">
              <button className="bg-amber-500 hover:bg-amber-400 text-black font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all">
                Book a Table
              </button>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-amber-500 transition-colors p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Fullscreen Overlay Drawer (Outside <nav> so fixed works properly) */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[61px] bottom-0 bg-zinc-950 z-50 flex flex-col p-6 space-y-6 border-t border-zinc-900 overflow-y-auto">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="font-bold text-lg text-zinc-300 hover:text-amber-500 transition-colors py-2 border-b border-zinc-900"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-4 flex flex-col gap-4 mt-auto">
            <Link href="/bookings" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 text-zinc-300 bg-zinc-900 p-4 rounded-xl font-bold text-sm">
              <User size={18} className="text-amber-500" />
              <span>My Bookings Dashboard</span>
            </Link>
            <Link href="/book" onClick={() => setIsOpen(false)}>
              <button className="w-full bg-amber-500 text-black font-black p-4 rounded-xl text-sm uppercase tracking-wider">
                Book a Table
              </button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}