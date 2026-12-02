"use client";
import { useBookings } from "@/context/BookingContext";
import { Calendar, Clock, Users, Shield, Award, IndianRupee, MapPin } from "lucide-react";
import Link from "next/link";

export default function MyBookingsPage() {
    const { bookings } = useBookings();

    // Dynamic Metrics Analytics Calculations
    const totalVisits = bookings.length;
    const totalInvested = bookings.reduce((sum, b) => sum + b.total_bill, 0);

    // Calculate Loyalty Rank
    let loyaltyRank = "Bronze Enthusiast";
    let tierColor = "text-orange-400 bg-orange-950/40 border-orange-900";
    if (totalVisits >= 5) {
        loyaltyRank = "Royal Platinum Sovereign";
        tierColor = "text-purple-400 bg-purple-950/40 border-purple-900";
    } else if (totalVisits >= 2) {
        loyaltyRank = "Gold Elite Connoisseur";
        tierColor = "text-amber-400 bg-amber-950/40 border-amber-900";
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white py-16">
            <div className="container mx-auto px-4 max-w-4xl">

                {/* Profile Loyalty Analytics Panel */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 mb-10 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-[60px] pointer-events-none"></div>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border mb-3 ${tierColor}`}>
                                <Award size={14} /> {loyaltyRank}
                            </div>
                            <h1 className="text-3xl font-black tracking-tight text-white">Guest Membership Hub</h1>
                            <p className="text-zinc-400 text-sm font-medium mt-1">Your real-time automated luxury club loyalty profile analytics.</p>
                        </div>

                        {/* Stat Cards Grid Layout */}
                        <div className="grid grid-cols-2 gap-4 w-full md:w-auto shrink-0">
                            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl min-w-[130px]">
                                <div className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><Shield size={12} className="text-amber-500" /> Visits</div>
                                <div className="text-2xl font-black text-white">{totalVisits}</div>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl min-w-[130px]">
                                <div className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><IndianRupee size={12} className="text-amber-500" /> Paid Tab</div>
                                <div className="text-2xl font-black text-white">₹{totalInvested}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dynamic Reservations List Breakdown */}
                <h2 className="text-xl font-black uppercase tracking-widest text-zinc-400 mb-6">Upcoming Tables Secured</h2>

                {bookings.length === 0 ? (
                    <div className="bg-zinc-950 p-12 rounded-3xl text-center border border-zinc-900">
                        <h2 className="text-2xl font-bold text-zinc-300 mb-2">No Scheduled Bookings</h2>
                        <p className="text-zinc-500 mb-8 max-w-sm mx-auto font-medium text-sm">You haven&apos;t reserved an upscale space experience yet.</p>
                        <Link href="/book">
                            <button className="bg-amber-500 text-black px-8 py-3.5 rounded-xl font-black text-sm uppercase tracking-wider hover:bg-amber-400 transition">
                                Secure a Table
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 flex flex-col gap-6 shadow-xl">
                                <div className="flex flex-wrap justify-between items-start gap-4 border-b border-zinc-900 pb-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs uppercase font-black tracking-widest text-black bg-emerald-400 px-2.5 py-0.5 rounded-md">
                                                {booking.status}
                                            </span>
                                            <span className="text-xs font-mono text-zinc-500">REF_{booking.id.toUpperCase()}</span>
                                        </div>
                                        <h3 className="text-xl font-black text-white tracking-tight">{booking.customer_name}</h3>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-zinc-400 text-xs font-bold">Total Ledger Bill</div>
                                        <div className="text-xl font-black text-amber-500">₹{booking.total_bill}</div>
                                    </div>
                                </div>

                                {/* Logistics Badges Area */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <div className="bg-zinc-900 border border-zinc-800/60 p-3 rounded-xl flex items-center gap-3">
                                        <Calendar size={18} className="text-amber-500 shrink-0" />
                                        <div>
                                            <div className="text-[10px] uppercase font-bold text-zinc-500">Date</div>
                                            <div className="text-xs font-bold text-white">{booking.reservation_date}</div>
                                        </div>
                                    </div>
                                    <div className="bg-zinc-900 border border-zinc-800/60 p-3 rounded-xl flex items-center gap-3">
                                        <Clock size={18} className="text-amber-500 shrink-0" />
                                        <div>
                                            <div className="text-[10px] uppercase font-bold text-zinc-500">Time Window</div>
                                            <div className="text-xs font-bold text-white">{booking.reservation_time}</div>
                                        </div>
                                    </div>
                                    <div className="bg-zinc-900 border border-zinc-800/60 p-3 rounded-xl flex items-center gap-3">
                                        <Users size={18} className="text-amber-500 shrink-0" />
                                        <div>
                                            <div className="text-[10px] uppercase font-bold text-zinc-500">Table Count</div>
                                            <div className="text-xs font-bold text-white">{booking.guest_count} Persons</div>
                                        </div>
                                    </div>
                                    <div className="bg-zinc-900 border border-zinc-800/60 p-3 rounded-xl flex items-center gap-3">
                                        <MapPin size={18} className="text-amber-500 shrink-0" />
                                        <div>
                                            <div className="text-[10px] uppercase font-bold text-zinc-500">Selected Zone</div>
                                            <div className="text-xs font-bold text-white">{booking.table_zone} Deck</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Embedded Manifest Item Summaries */}
                                {booking.pre_order_items.length > 0 && (
                                    <div className="bg-zinc-900/60 border border-zinc-900 rounded-xl p-4">
                                        <div className="text-xs font-black uppercase tracking-widest text-zinc-500 mb-2">Pre-Ordered Culinary Course Additions</div>
                                        <div className="grid gap-1">
                                            {booking.pre_order_items.map((item, index) => (
                                                <div key={index} className="flex justify-between text-xs text-zinc-400 font-medium">
                                                    <span>• {item.dish.name} <span className="text-zinc-600">({item.dish.cuisine})</span> × {item.quantity}</span>
                                                    <span className="font-bold text-zinc-300">₹{item.dish.price * item.quantity}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}