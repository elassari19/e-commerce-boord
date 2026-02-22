"use client";

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Menu } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import { useCart } from '@/context/CartContext';
import WishlistSlide from '@/components/WishlistSlide';
import CartSlide from '@/components/CartSlide';

export default function BrowserNav() {
  const { toggleWishlist, toggleCart, wishlist, cart } = useCart();

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#f8f6f6]/80 border-b border-slate-200 px-4 md:px-10 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-[#285207] p-1.5 rounded-lg text-white">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-tight hidden sm:block">Visualboard</h2>
          </Link>
          {/* Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block">
            <SearchBar />
          </div>
          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <Link className="hover:text-[#285207] transition-colors" href="/">Shop</Link>
            <Link className="hover:text-[#285207] transition-colors" href="/categories">Categories</Link>
            <a className="hover:text-[#285207] transition-colors" href="#">Deals</a>
            <a className="hover:text-[#285207] transition-colors" href="#">What's New</a>
          </div>
          {/* Action Buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={toggleWishlist}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors relative"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button 
              onClick={toggleCart}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#285207] text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </button>
            <div className="h-8 w-8 rounded-full bg-[#285207]/20 flex items-center justify-center cursor-pointer overflow-hidden border border-[#285207]/30">
              <img
                alt="Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA79RumlrxprfrP6jjwWvTOgue3QtHQaQ7o9N0iDKi1QgGEqPoh027K-OcmCJV4IQdXKQokkL5D2beqBSsu0TVx8lqHE6NMi5kt2pbzpPwWqX2hgA6JlPZFaDKXB_eyUvlRjZcj9_NPYoahZ8TPU3lHuyHoe4FgjNE2HGB09TAaJDQJYo3m6mqGhhspsbeBp8T-2j1qZFPFqiR6I-XfB78S-iOT_de10GsOGetUsJBU-Bi4T6-9DIx3gFIi3GHuqUH-2lTA2J_YaYY"
              />
            </div>
            <button className="md:hidden p-2">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>
      <WishlistSlide />
      <CartSlide />
    </>
  );
}
