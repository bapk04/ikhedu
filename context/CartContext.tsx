'use client';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Course } from '../types/course';

type CartContextType = {
  cart: Course[];
  addToCart: (course: Course) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);
const CART_KEY = 'cart_items';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Course[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) setCart(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (course: Course) => {
    setCart(prev => {
      if (prev.find(c => c.id === course.id)) return prev;
      return [...prev, course];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(c => c.id !== id));
  };

  const clearCart = () => setCart([]);

  const totalPrice = useMemo(() => cart.reduce((s, c) => s + c.price, 0), [cart]);

  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalPrice }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
