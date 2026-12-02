"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Dish } from '@/lib/data';

interface SavedContextType {
  savedDishes: Dish[];
  toggleSaved: (dish: Dish) => void;
  isSaved: (id: string) => boolean;
}

const SavedContext = createContext<SavedContextType | undefined>(undefined);

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const [savedDishes, setSavedDishes] = useState<Dish[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('savedDishes');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (stored) setSavedDishes(JSON.parse(stored));
    } catch {
      localStorage.removeItem('savedDishes');
    }
  }, []);

  const toggleSaved = (dish: Dish) => {
    setSavedDishes(prev => {
      const exists = prev.find(d => d.id === dish.id);
      const newSaved = exists ? prev.filter(d => d.id !== dish.id) : [...prev, dish];
      localStorage.setItem('savedDishes', JSON.stringify(newSaved));
      return newSaved;
    });
  };

  const isSaved = (id: string) => savedDishes.some(d => d.id === id);

  return (
    <SavedContext.Provider value={{ savedDishes, toggleSaved, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const context = useContext(SavedContext);
  if (context === undefined) throw new Error('useSaved must be used within a SavedProvider');
  return context;
}