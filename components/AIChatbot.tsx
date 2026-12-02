"use client";
import { useState } from "react";
import { MessageSquare, X, Send, Sparkles, Plus } from "lucide-react";
import { menuData, Dish } from "@/lib/data";
import { useBookings } from "@/context/BookingContext";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Message {
  sender: "bot" | "user";
  text: string;
  recommendations?: Dish[];
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { addToCart } = useBookings();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Welcome to Gourmet Haven't Lounge. 🍸 What's the mood today? Tell me what you're craving or how you're feeling, and I'll curate your plate.",
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newMessages = [...messages, { sender: "user", text: userText } as Message];
    setMessages(newMessages);
    setInput("");

    setTimeout(() => {
      const lowerText = userText.toLowerCase();
      let matchedDishes: Dish[] = [];
      let replyText = "";

      if (lowerText.includes("spicy") || lowerText.includes("fiery") || lowerText.includes("party")) {
        matchedDishes = menuData.filter(d => d.name.includes("Chili") || d.name.includes("Sushi") || d.name.includes("Amritsari"));
        replyText = "Spicy and high energy? Say less. Here's what matches that fire energy:";
      } else if (lowerText.includes("sweet") || lowerText.includes("dessert") || lowerText.includes("sad") || lowerText.includes("cheat")) {
        matchedDishes = menuData.filter(d => d.cuisine === "Desserts");
        replyText = "Need a premium sweet escape? Treat yourself to these immaculate desserts:";
      } else if (lowerText.includes("comfort") || lowerText.includes("heavy") || lowerText.includes("indian")) {
        matchedDishes = menuData.filter(d => d.name.includes("Dal") || d.name.includes("Chicken"));
        replyText = "Craving pure richness and comfort? These slow-cooked North Indian staples are unparalleled elite tiers:";
      } else if (lowerText.includes("light") || lowerText.includes("healthy") || lowerText.includes("diet")) {
        matchedDishes = menuData.filter(d => d.name.includes("Dosa") || d.name.includes("Mushroom") || d.name.includes("Veggie"));
        replyText = "Keeping it clean and sophisticated? Check out these highly curated, crisp selections:";
      } else {
        matchedDishes = menuData.filter(d => d.isRecommended);
        replyText = "Immaculate vibes. Here are our top trending master chef selections right now:";
      }

      setMessages([
        ...newMessages,
        { sender: "bot", text: replyText, recommendations: matchedDishes.slice(0, 2) },
      ]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Premium Brass-Accent Floating Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-[#e5cf92] to-[#c5a85c] text-[#0d1612] p-4 rounded-full shadow-[0_4px_20px_rgba(197,168,92,0.3)] flex items-center justify-center relative group"
      >
        <Sparkles size={20} className="absolute text-[#fff3d1] -top-1 -left-1 animate-pulse" />
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>

      {/* Luxury Frosted Glass Chat Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[90vw] sm:w-[380px] h-[500px] luxury-panel rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Elegant Emerald & Gold Header */}
            <div className="bg-[#12201a] px-5 py-4 border-b border-[#c5a85c]/10 flex items-center gap-3">
              <div className="bg-[#c5a85c]/10 p-2 rounded-xl text-[#e5cf92] border border-[#c5a85c]/20">
                <Sparkles size={16} />
              </div>
              <div>
                <h4 className="text-white font-serif font-bold text-sm tracking-wide">Vibe Concierge AI</h4>
                <p className="text-[10px] text-[#e5cf92] font-semibold tracking-wider uppercase flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a85c] animate-pulse"></span> Ambient Concierge
                </p>
              </div>
            </div>

            {/* Conversational Layout Area */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 scrollbar-none bg-[#0d1612]/40">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm font-medium leading-relaxed shadow-sm ${msg.sender === "user"
                      ? "bg-gradient-to-r from-[#e5cf92] to-[#c5a85c] text-[#0d1612] rounded-tr-none font-bold"
                      : "bg-[#12201a]/90 text-[#f4f1ea] rounded-tl-none border border-[#c5a85c]/10"
                    }`}>
                    {msg.text}
                  </div>

                  {/* High-Ambience In-chat Pre-Order Item Cards */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="grid grid-cols-1 gap-2 mt-3 w-full pl-2">
                      {msg.recommendations.map(dish => (
                        <div key={dish.id} className="bg-[#12201a] border border-[#c5a85c]/15 rounded-xl p-3 flex items-center justify-between gap-3 shadow-md animate-fadeIn">
                          <div className="flex items-center gap-3 max-w-[70%]">
                            <Image src={dish.image} alt={dish.name} width={40} height={40} className="object-cover rounded-lg border border-[#c5a85c]/10 shrink-0" />
                            <div className="truncate">
                              <h5 className="text-white font-serif text-xs font-bold truncate">{dish.name}</h5>
                              <p className="text-[#e5cf92] text-[11px] font-bold mt-0.5">₹{dish.price}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => addToCart(dish)}
                            className="bg-[#0d1612] hover:bg-gradient-to-r hover:from-[#e5cf92] hover:to-[#c5a85c] text-[#e5cf92] hover:text-[#0d1612] p-2 rounded-xl border border-[#c5a85c]/20 hover:border-transparent transition-all shrink-0"
                            title="Add course recommendation"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Submission Footer Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-[#c5a85c]/10 bg-[#12201a]/90 flex gap-2 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., 'feeling cozy, surprise me with North Indian'..."
                className="flex-grow bg-[#0d1612] border border-[#c5a85c]/15 text-white rounded-xl px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-[#c5a85c] font-medium placeholder-zinc-500"
              />
              <button type="submit" className="bg-[#0d1612] text-[#c5a85c] hover:bg-gradient-to-r hover:from-[#e5cf92] hover:to-[#c5a85c] hover:text-[#0d1612] p-3 rounded-xl border border-[#c5a85c]/10 hover:border-transparent transition-all shrink-0">
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}