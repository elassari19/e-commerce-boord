'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { Heart, ShoppingBag, Search, Star, StarHalf, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (query) params.set('search', query);
        if (category) params.set('category', category);
        params.set('limit', '20');
        
        const res = await fetch(`/api/products?${params.toString()}`);
        const data = await res.json();
        setProducts(data.products || []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [query, category]);

  const title = category ? `${category}` : query ? `Results for "${query}"` : 'All Products';

  return (
    <div className="bg-[#f7f8f6] min-h-screen">
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#f8f6f6]/80 border-b border-slate-200 px-4 md:px-10 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-[#285207] hover:opacity-80">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl font-bold">{title}</h1>
          </div>
          <button className="p-2 hover:bg-slate-100 rounded-full">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-full relative">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-10 py-8">
        {loading ? (
          <div className="text-center py-20 text-slate-500">Searching...</div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={product.image || "https://placehold.co/400x500?text=No+Image"}
                  />
                  <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-[#285207]">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-[#285207] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{product.category}</p>
                  <h3 className="font-bold text-base truncate">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#285207]">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <StarHalf className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="font-bold text-lg">${product.price?.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No products found for "{query}"</p>
            <Link href="/" className="mt-4 inline-block text-[#285207] hover:underline">
              Browse all products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
