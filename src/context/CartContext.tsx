"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export interface Product {
  id: string | number;
  name: string;
  price: number;
  image?: string;
  category?: string;
  stock?: number;
}

interface CartContextType {
  wishlist: Product[];
  cart: Product[];
  isWishlistOpen: boolean;
  isCartOpen: boolean;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string | number) => void;
  isInWishlist: (productId: string | number) => boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string | number) => void;
  clearCart: () => void;
  toggleWishlist: () => void;
  toggleCart: () => void;
  closeWishlist: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToWishlist = useCallback((product: Product) => {
    setWishlist(prev => {
      if (prev.some(p => p.id === product.id)) return prev;
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string | number) => {
    setWishlist(prev => prev.filter(p => p.id !== productId));
  }, []);

  const isInWishlist = useCallback((productId: string | number) => {
    return wishlist.some(p => p.id === productId);
  }, [wishlist]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) return prev;
      return [...prev, product];
    });
  }, []);

  const removeFromCart = useCallback((productId: string | number) => {
    setCart(prev => prev.filter(p => p.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(() => {
    setIsWishlistOpen(prev => !prev);
    setIsCartOpen(false);
  }, []);

  const toggleCart = useCallback(() => {
    setIsCartOpen(prev => !prev);
    setIsWishlistOpen(false);
  }, []);

  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  return (
    <CartContext.Provider value={{
      wishlist,
      cart,
      isWishlistOpen,
      isCartOpen,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      addToCart,
      removeFromCart,
      clearCart,
      toggleWishlist,
      toggleCart,
      closeWishlist,
      closeCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
