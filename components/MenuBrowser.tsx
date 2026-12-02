"use client";
import { useState, useMemo } from "react";
import { menuData, cuisines } from "@/lib/data";
import DishCard from "./DishCard";
import { Search } from "lucide-react";

export default function MenuBrowser() {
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
    <div className="w-full space-y-10">
      {/* Search & Custom Controls Section */}
      <div className="max-w-md mx-auto relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-400">
          <Search size={20} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search items (e.g. Butter Chicken, Dosa...)"
          className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-amber-500 font-medium transition-all shadow-inner"
        />
      </div>

      {/* Luxury Minimalist Horizontal Tabs */}
      <div className="flex flex-wrap justify-center gap-3">
        {cuisines.map(c => (
          <button
            key={c}
            onClick={() => setActiveCuisine(c)}
            className={`px-6 py-2.5 rounded-full font-bold text-sm tracking-wide transition-all duration-200 ${activeCuisine === c
              ? "bg-amber-500 text-black shadow-lg"
              : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Dish Grid Display */}
      {filteredDishes.length === 0 ? (
        <div className="text-center py-16 text-zinc-500 font-medium">
          No premium culinary items matched your current search criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDishes.map(dish => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      )}
    </div>
  );
}