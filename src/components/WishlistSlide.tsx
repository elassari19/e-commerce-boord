"use client";

import React from 'react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useCart, Product } from '@/context/CartContext';

export default function WishlistSlide() {
  const { wishlist, isWishlistOpen, closeWishlist, removeFromWishlist, addToCart } = useCart();

  if (!isWishlistOpen) return null;

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={closeWishlist}
      />
      <div className="fixed right-0 top-0 h-screen w-full max-w-md bg-white z-50 flex flex-col">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-[#285207]" />
            <h2 className="text-xl font-bold">Wishlist</h2>
            <span className="bg-[#285207]/10 text-[#285207] text-sm font-semibold px-2 py-0.5 rounded-full">
              {wishlist.length}
            </span>
          </div>
          <button 
            onClick={closeWishlist}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {wishlist.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <Heart className="w-10 h-10 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">Your wishlist is empty</p>
              <p className="text-slate-400 text-sm mt-1">Save items you love by clicking the heart icon</p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlist.map((product) => (
                <div key={product.id} className="flex gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                    <img 
                      src={product.image || "https://placehold.co/80x80?text=No+Image"} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{product.name}</h3>
                    <p className="text-[#285207] font-bold mt-1">${product.price?.toFixed(2)}</p>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="mt-2 text-xs font-semibold text-[#285207] hover:underline flex items-center gap-1"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      Move to Cart
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 transition-colors self-start"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {wishlist.length > 0 && (
          <div className="p-6">
            <button 
              onClick={closeWishlist}
              className="w-full bg-[#285207] hover:bg-[#285207]/90 text-white py-3 rounded-xl font-bold transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
