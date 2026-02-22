"use client";

import React from 'react';
import Link from 'next/link';
import { Heart, Star, StarHalf, ShoppingBag } from 'lucide-react';
import { useCart, Product } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToWishlist, removeFromWishlist, isInWishlist, addToCart } = useCart();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link href={`/product-details?id=${product.id}`} className="group block">
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
        <img
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={product.image || "https://placehold.co/400x500?text=No+Image"}
        />
        <button 
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2 backdrop-blur-md rounded-full shadow-sm transition-all ${
            isWishlisted 
              ? 'bg-red-500 text-white' 
              : 'bg-white/80 text-slate-600 hover:text-[#285207]'
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        <button 
          onClick={handleAddToCart}
          className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md text-[#285207] py-2 px-4 rounded-lg font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          Add to Bag
        </button>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{product.category || 'Uncategorized'}</p>
        <h3 className="font-bold text-base truncate">{product.name}</h3>
        <div className="flex items-center gap-2">
          <div className="flex text-[#285207]">
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <StarHalf className="w-4 h-4" />
          </div>
          <span className="text-xs text-slate-400">({product.stock || 0})</span>
        </div>
        <p className="font-bold text-lg">${product.price?.toFixed(2) || '0.00'}</p>
      </div>
    </Link>
  );
}
