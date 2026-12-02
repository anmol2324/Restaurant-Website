"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Dish } from '@/lib/data';

export interface PreOrderItem {
  dish: Dish;
  quantity: number;
}

export interface Booking {
  id: string;
  created_at: string;
  reservation_date: string;
  reservation_time: string;
  guest_count: number;
  table_zone: 'Lounge' | 'Rooftop' | 'Counter';
  customer_name: string;
  customer_email: string;
  special_requests: string;
  pre_order_items: PreOrderItem[];
  total_bill: number;
  status: 'confirmed' | 'completed' | 'cancelled';
}

export interface QueueCustomer {
  tokenNumber: number;
  name: string;
  phone: string;
  size: number;
  joinedAt: string;
}

interface BookingContextType {
  bookings: Booking[];
  cart: PreOrderItem[];
  queue: QueueCustomer[];
  userQueueToken: QueueCustomer | null;
  addToCart: (dish: Dish) => void;
  removeFromCart: (dishId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  addBooking: (bookingData: Omit<Booking, 'id' | 'created_at' | 'status' | 'pre_order_items' | 'total_bill'>) => void;
  joinVirtualQueue: (name: string, phone: string, size: number) => void;
  leaveVirtualQueue: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cart, setCart] = useState<PreOrderItem[]>([]);
  const [isMounted, setIsMounted] = useState(false); // STOPS MOBILE HYDRATION CRASHES

  const [queue, setQueue] = useState<QueueCustomer[]>([
    { tokenNumber: 101, name: "Aarav Mehta", phone: "98765XXXXX", size: 4, joinedAt: "07:30 PM" },
    { tokenNumber: 102, name: "Riya Sharma", phone: "91234XXXXX", size: 2, joinedAt: "07:45 PM" }
  ]);
  const [userQueueToken, setUserQueueToken] = useState<QueueCustomer | null>(null);

  // Run strictly on client mount to safeguard mobile browsers
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    try {
      const storedBookings = localStorage.getItem('gourmet_haven_bookings');
      if (storedBookings) setBookings(JSON.parse(storedBookings));
    } catch {
      localStorage.removeItem('gourmet_haven_bookings');
    }

    try {
      const storedToken = localStorage.getItem('gourmet_user_queue');
      if (storedToken) setUserQueueToken(JSON.parse(storedToken));
    } catch {
      localStorage.removeItem('gourmet_user_queue');
    }
  }, []);

  const addToCart = (dish: Dish) => {
    setCart(prev => {
      const existing = prev.find(item => item.dish.id === dish.id);
      if (existing) {
        return prev.map(item => item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { dish, quantity: 1 }];
    });
  };

  const removeFromCart = (dishId: string) => {
    setCart(prev => prev.filter(item => item.dish.id !== dishId));
  };

  const clearCart = () => setCart([]);
  const getCartTotal = () => cart.reduce((sum, item) => sum + (item.dish.price * item.quantity), 0);

  const addBooking = (bookingData: Omit<Booking, 'id' | 'created_at' | 'status' | 'pre_order_items' | 'total_bill'>) => {
    const basePrice = 2000;
    const newBooking: Booking = {
      ...bookingData,
      id: Math.random().toString(36).substring(2, 10),
      created_at: new Date().toISOString(),
      pre_order_items: [...cart],
      total_bill: basePrice + getCartTotal(),
      status: 'confirmed'
    };

    setBookings(prev => {
      const updated = [newBooking, ...prev];
      localStorage.setItem('gourmet_haven_bookings', JSON.stringify(updated));
      return updated;
    });
    clearCart();
  };

  const joinVirtualQueue = (name: string, phone: string, size: number) => {
    const nextToken = queue.length > 0 ? queue[queue.length - 1].tokenNumber + 1 : 101;
    const newEntry: QueueCustomer = {
      tokenNumber: nextToken,
      name,
      phone,
      size,
      joinedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setQueue(prev => [...prev, newEntry]);
    setUserQueueToken(newEntry);
    localStorage.setItem('gourmet_user_queue', JSON.stringify(newEntry));
  };

  const leaveVirtualQueue = () => {
    if (userQueueToken) {
      setQueue(prev => prev.filter(item => item.tokenNumber !== userQueueToken.tokenNumber));
      setUserQueueToken(null);
      localStorage.removeItem('gourmet_user_queue');
    }
  };

  // If mobile rendering engine hasn't fully mounted, bypass temporary layout mismatches safely
  if (!isMounted) {
    return null;
  }

  return (
    <BookingContext.Provider value={{ bookings, cart, queue, userQueueToken, addToCart, removeFromCart, clearCart, getCartTotal, addBooking, joinVirtualQueue, leaveVirtualQueue }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (context === undefined) throw new Error('useBookings must be used within a BookingProvider');
  return context;
}