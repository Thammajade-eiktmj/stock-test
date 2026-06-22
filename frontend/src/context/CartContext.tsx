'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CartItem, Product } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => 'added' | 'incremented' | 'max_stock' | 'out_of_stock';
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, delta: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('eik_cart');
      if (stored) setItems(JSON.parse(stored));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('eik_cart', JSON.stringify(items));
    }
  }, [items, hydrated]);

  const addToCart = useCallback(
    (product: Product): 'added' | 'incremented' | 'max_stock' | 'out_of_stock' => {
      if (product.quantity <= 0) return 'out_of_stock';

      let result: 'added' | 'incremented' | 'max_stock' | 'out_of_stock' = 'added';

      setItems(prev => {
        const existing = prev.find(i => i.productId === product.id);
        if (existing) {
          if (existing.quantity >= product.quantity) {
            result = 'max_stock';
            return prev;
          }
          result = 'incremented';
          return prev.map(i =>
            i.productId === product.id
              ? { ...i, quantity: i.quantity + 1, maxStock: product.quantity }
              : i
          );
        }
        result = 'added';
        return [
          ...prev,
          {
            productId: product.id,
            code: product.code,
            name: product.name,
            price: product.price,
            quantity: 1,
            maxStock: product.quantity,
          },
        ];
      });

      return result;
    },
    []
  );

  const removeFromCart = useCallback((productId: number) => {
    setItems(prev => prev.filter(i => i.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, delta: number) => {
    setItems(prev =>
      prev
        .map(i => {
          if (i.productId !== productId) return i;
          const next = i.quantity + delta;
          if (next <= 0) return null;
          return { ...i, quantity: Math.min(next, i.maxStock) };
        })
        .filter(Boolean) as CartItem[]
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
