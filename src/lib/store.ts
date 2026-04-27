"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  venueId: string;
  venueName: string;
  sportId: string;
  sportName: string;
  date: string;
  startTime: string;
  endTime: string;
  price: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (venueId: string, sportId: string, date: string, startTime: string) => void;
  clearCart: () => void;
  isItemSelected: (venueId: string, sportId: string, date: string, startTime: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setItems(prev => [...prev, item]);
  };

  const removeFromCart = (venueId: string, sportId: string, date: string, startTime: string) => {
    setItems(prev => prev.filter(i => 
      !(i.venueId === venueId && i.sportId === sportId && i.date === date && i.startTime === startTime)
    ));
  };

  const clearCart = () => setItems([]);

  const isItemSelected = (venueId: string, sportId: string, date: string, startTime: string) => {
    return items.some(i => 
      i.venueId === venueId && i.sportId === sportId && i.date === date && i.startTime === startTime
    );
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, isItemSelected }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
