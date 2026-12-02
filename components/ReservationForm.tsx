"use client";
import { useState } from "react";
import { useBookings } from "@/context/BookingContext";
import { Calendar, Clock, Users, ShieldCheck, Layers, Landmark, Flame } from "lucide-react";
import Link from "next/link";

export default function ReservationForm() {
  const { addBooking, cart, getCartTotal } = useBookings();
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [tableZone, setTableZone] = useState<'Lounge' | 'Rooftop' | 'Counter'>("Lounge");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBooking({ 
      reservation_date: reservationDate, 
      reservation_time: reservationTime, 
      guest_count: Number(guestCount), 
      table_zone: tableZone,
      customer_name: customerName, 
      customer_email: customerEmail,
      special_requests: specialRequests
    });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-zinc-900 border-2 border-amber-500/40 text-white p-10 rounded-3xl text-center max-w-2xl mx-auto shadow-2xl">
        <div className="text-amber-500 flex justify-center mb-4"><ShieldCheck size={56} /></div>
        <h3 className="text-3xl font-black mb-3">Reservation Locked</h3>
        <p className="mb-8 text-zinc-400 max-w-md mx-auto">Your table is secure. Check your dynamic dashboard to review pre-ordered dishes and experience stats.</p>
        <Link href="/bookings"><button className="bg-amber-500 text-black px-8 py-3 rounded-xl font-black hover:bg-amber-400 transition">Go to Dashboard</button></Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-950 p-8 md:p-10 rounded-3xl border border-zinc-800 max-w-2xl mx-auto">
      <h2 className="text-2xl font-black text-white mb-8 border-b border-zinc-800 pb-4">1. Select Experience Vibe</h2>
      
      {/* 3D Smart Zone Selection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { id: 'Lounge', title: 'Obsidian Lounge', desc: 'Indoors, premium audio space', icon: <Landmark size={20} />, alert: 'Selling fast' },
          { id: 'Rooftop', title: 'Al-Fresco Deck', desc: 'Sky views, ambient lights', icon: <Layers size={20} />, alert: 'Only 2 left!' },
          { id: 'Counter', title: "Chef's Counter", desc: 'Front-row live kitchen views', icon: <Flame size={20} />, alert: 'High demand' }
        ].map(zone => (
          <div 
            key={zone.id}
            onClick={() => setTableZone(zone.id as 'Lounge' | 'Rooftop' | 'Counter')}
            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all relative ${tableZone === zone.id ? "border-amber-500 bg-zinc-900/50" : "border-zinc-800 bg-zinc-900/20 hover:border-zinc-700"}`}
          >
            <div className="absolute top-3 right-3 text-[9px] font-black uppercase text-amber-500 tracking-wider">{zone.alert}</div>
            <div className="text-amber-500 mb-3">{zone.icon}</div>
            <h4 className="text-white font-bold text-sm mb-1">{zone.title}</h4>
            <p className="text-zinc-400 text-xs leading-normal">{zone.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-black text-white mb-6 border-b border-zinc-800 pb-4">2. Schedule Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-bold text-zinc-200 mb-2 flex items-center gap-2"><Calendar size={16} className="text-amber-500"/> Date</label>
          <input type="date" required value={reservationDate} onChange={(e) => setReservationDate(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 outline-none font-bold text-base"/>
        </div>
        <div>
          <label className="block text-sm font-bold text-zinc-200 mb-2 flex items-center gap-2"><Clock size={16} className="text-amber-500"/> Time</label>
          <select required value={reservationTime} onChange={(e) => setReservationTime(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 outline-none font-bold text-base cursor-pointer">
            <option value="" className="bg-zinc-900">Select sitting...</option>
            <option value="19:00" className="bg-zinc-900">7:00 PM</option>
            <option value="20:00" className="bg-zinc-900">8:00 PM</option>
            <option value="21:00" className="bg-zinc-900">9:00 PM</option>
            <option value="22:00" className="bg-zinc-900">10:00 PM</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-zinc-200 mb-2 flex items-center gap-2"><Users size={16} className="text-amber-500"/> Number of Guests</label>
          <select required value={guestCount} onChange={(e) => setGuestCount(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 outline-none font-bold text-base cursor-pointer">
            <option value="" className="bg-zinc-900">Select guest count...</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (<option key={num} value={num} className="bg-zinc-900">{num} {num === 1 ? 'Guest' : 'Guests'}</option>))}
          </select>
        </div>
      </div>

      {cart.length > 0 && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 my-6">
          <h4 className="text-sm font-black text-amber-500 uppercase tracking-widest mb-3">Pre-Ordered Course Additions</h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {cart.map(item => (
              <div key={item.dish.id} className="flex justify-between text-sm text-zinc-300 font-medium">
                <span>{item.dish.name} × {item.quantity}</span>
                <span>Sub: ₹{item.dish.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-800 mt-4 pt-3 flex justify-between text-white font-bold text-sm">
            <span>Pre-order Menu Total:</span>
            <span>₹{getCartTotal()}</span>
          </div>
        </div>
      )}

      <h2 className="text-2xl font-black text-white mb-6 mt-10 border-b border-zinc-800 pb-4">3. Contact Summary</h2>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-zinc-200 mb-2">Full Name</label>
            <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Full Name" className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 text-base outline-none font-bold"/>
          </div>
          <div>
            <label className="block text-sm font-bold text-zinc-200 mb-2">Email Address</label>
            <input type="email" required value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="you@email.com" className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 text-base outline-none font-bold"/>
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-zinc-200 mb-2">Requests / Accommodations</label>
          <textarea rows={2} value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} placeholder="Allergies, seating preferences, etc..." className="w-full bg-zinc-900 border border-zinc-700 text-white rounded-xl p-4 text-base outline-none font-bold resize-none"></textarea>
        </div>
      </div>

      <button type="submit" className="mt-10 w-full bg-amber-500 hover:bg-amber-400 text-black font-black py-4 rounded-xl text-lg tracking-wide shadow-xl">
        Finalize Reservation & Checkout
      </button>
    </form>
  );
}