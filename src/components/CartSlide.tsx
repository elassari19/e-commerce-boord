"use client";

import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Loader2 } from 'lucide-react';
import { useCart, Product } from '@/context/CartContext';

export default function CartSlide() {
  const { cart, isCartOpen, closeCart, removeFromCart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    
    setLoading(true);
    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      });
      
      const data = await res.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Failed to create checkout session');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={closeCart}
      />
      <div className="fixed right-0 top-0 h-screen w-full max-w-md bg-white z-50 flex flex-col">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-[#285207]" />
            <h2 className="text-xl font-bold">Your Bag</h2>
            <span className="bg-[#285207]/10 text-[#285207] text-sm font-semibold px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          </div>
          <button 
            onClick={closeCart}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">Your bag is empty</p>
              <p className="text-slate-400 text-sm mt-1">Add items to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((product) => (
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
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 transition-colors self-start"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-bold text-lg">${total.toFixed(2)}</span>
            </div>
            <p className="text-xs text-slate-400">Shipping and taxes calculated at checkout</p>
            <button 
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-[#285207] hover:bg-[#285207]/90 disabled:opacity-50 text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
              Checkout
            </button>
            <button 
              onClick={closeCart}
              className="w-full border border-slate-200 hover:bg-slate-50 text-slate-600 py-3 rounded-xl font-semibold transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
