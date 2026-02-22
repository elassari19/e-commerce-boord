'use client';

import { useEffect, useState } from 'react';
import { Search, Heart, ShoppingBag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch('/api/categories');
        const data = await res.json();
        setCategories(data.categories || []);
      } catch {
        setCategories([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  return (
    <div className="bg-[#f7f8f6] min-h-screen">
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#f8f6f6]/80 border-b border-slate-200 px-4 md:px-10 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-[#285207] hover:opacity-80">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl font-bold">All Categories</h1>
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
          <div className="text-center py-20 text-slate-500">Loading categories...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/search?category=${encodeURIComponent(category.name)}`}
                className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer block"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: category.image ? `url('${category.image}')` : undefined }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold">{category.name}</h3>
                  <p className="text-white/70 text-sm">{category.description || 'Shop now'}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
