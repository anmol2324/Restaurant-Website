"use client";
import { useState } from "react";
import { useBookings } from "@/context/BookingContext";
import { Users, Clock, Loader2, LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function QueuePage() {
    const { queue, userQueueToken, joinVirtualQueue, leaveVirtualQueue } = useBookings();

    // Explicitly using clear string initializations to prevent mobile browser memory drops
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [size, setSize] = useState("2");

    // Calculate queue spacing metrics safely
    const peopleAhead = userQueueToken
        ? queue.findIndex(q => q.tokenNumber === userQueueToken.tokenNumber)
        : queue.length;
    const estimatedWait = peopleAhead * 12;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !phone.trim()) return;
        joinVirtualQueue(name, phone, Number(size));
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white py-12 px-4 flex items-center justify-center">
            <div className="w-full max-w-md">

                {/* STATE A: Mobile-Optimized Active Token Display */}
                {userQueueToken ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 text-center shadow-2xl relative"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-amber-600"></div>

                        <p className="text-amber-500 font-mono text-xs uppercase tracking-widest mb-2">Live Waitlist Status</p>
                        <h1 className="text-2xl sm:text-3xl font-black mb-6">Your Spot Is Locked</h1>

                        <div className="bg-zinc-900 border border-zinc-800 w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center mx-auto mb-6 shadow-inner ring-4 ring-amber-500/10">
                            <span className="text-zinc-500 text-[10px] uppercase font-black tracking-wider">Token</span>
                            <span className="text-3xl sm:text-4xl font-black text-amber-500">{userQueueToken.tokenNumber}</span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-1">{userQueueToken.name}</h3>
                        <p className="text-zinc-500 text-xs font-medium mb-6">Party size: {userQueueToken.size} guests</p>

                        {/* Metrics Layout: Adapts cleanly to low-width phone displays */}
                        <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-900 py-4 mb-8">
                            <div className="text-left pl-2">
                                <div className="text-zinc-500 text-[10px] font-black uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <Loader2 size={12} className="animate-spin text-amber-500" /> Position
                                </div>
                                <div className="text-base sm:text-lg font-black text-white">
                                    {peopleAhead === 0 ? "Next Up!" : `${peopleAhead} ahead`}
                                </div>
                            </div>
                            <div className="text-left pl-2 border-l border-zinc-900">
                                <div className="text-zinc-500 text-[10px] font-black uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <Clock size={12} className="text-amber-500" /> Est. Wait
                                </div>
                                <div className="text-base sm:text-lg font-black text-white">
                                    {peopleAhead === 0 ? "~ 2-5 mins" : `~ ${estimatedWait} mins`}
                                </div>
                            </div>
                        </div>

                        <p className="text-zinc-400 text-xs mb-8 leading-relaxed font-medium">
                            You are free to wait in your car or step away. We will track your status automatically.
                        </p>

                        <button
                            onClick={leaveVirtualQueue}
                            className="w-full bg-zinc-900 border border-zinc-800 hover:border-red-900 text-zinc-400 hover:text-red-500 py-3.5 rounded-xl text-xs uppercase font-black tracking-widest flex items-center justify-center gap-2 transition-all"
                        >
                            <LogOut size={14} />
                            <span>Leave Queue</span>
                        </button>
                    </motion.div>
                ) : (

                    /* STATE B: Mobile-Optimized Input Entry Form */
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-zinc-950 p-6 sm:p-8 rounded-3xl border border-zinc-800 shadow-2xl"
                    >
                        <div className="text-center mb-8">
                            <div className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 font-mono text-[10px] uppercase tracking-wider mb-3">
                                📍 Live Queue Entrance
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">Virtual Check-In</h1>
                            <p className="text-zinc-400 text-xs sm:text-sm mt-1 font-medium">Skip the physical crowd outside. Join the digital waitlist.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">Full Name</label>
                                <input
                                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 outline-none text-base focus:ring-2 focus:ring-amber-500 font-bold placeholder-zinc-600 transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">Mobile Number</label>
                                <input
                                    type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
                                    placeholder="Enter 10-digit mobile number"
                                    className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 outline-none text-base focus:ring-2 focus:ring-amber-500 font-bold placeholder-zinc-600 transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                                    <Users size={14} className="text-amber-500" /> Number of Diners
                                </label>
                                {/* Fixed explicitly for robust mobile phone form event handlers */}
                                <select
                                    value={size} onChange={(e) => setSize(e.target.value)}
                                    className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 outline-none text-base focus:ring-2 focus:ring-amber-500 font-bold cursor-pointer transition-all"
                                >
                                    {["1", "2", "3", "4", "5", "6", "7", "8"].map(n => (
                                        <option key={n} value={n} className="bg-zinc-900">{n} {n === "1" ? 'Person' : 'People'}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="bg-zinc-900/50 border border-zinc-800/60 p-4 rounded-xl text-[11px] sm:text-xs text-zinc-400 leading-relaxed font-medium">
                                ⚡ Current Crowd Status: There are **{queue.length} groups** currently waiting. Estimated wait time is approx. **{queue.length * 12} mins**.
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-black py-4 rounded-xl text-sm sm:text-base uppercase tracking-wider shadow-xl transition-all"
                            >
                                Generate Digital Token
                            </button>
                        </form>
                    </motion.div>
                )}

            </div>
        </div>
    );
}