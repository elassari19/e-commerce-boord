"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  Truck,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
  Star,
  StarHalf,
  Share2,
  Loader2
} from 'lucide-react';
import { useCart, Product } from '@/context/CartContext';

function ProductDetailsContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { addToCart, addToWishlist, isInWishlist, toggleCart } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [addingToCart, setAddingToCart] = useState(false);

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;

      setLoading(true);
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (data.product) {
          setProduct(data.product);
          setRelatedProducts(data.relatedProducts || []);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="bg-[#f7f8f6] min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#285207] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#f7f8f6] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/" className="text-[#285207] hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f7f8f6] text-slate-900 transition-colors duration-300 min-h-screen font-['Inter']">
      {/* Top Navigation Bar */}
      {/* <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#f8f6f6]/80 border-b border-slate-200 px-4 md:px-10 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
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
          <div className="flex-1 max-w-xl hidden md:block">
            <SearchBar />
          </div>
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-[#285207] transition-colors">Shop</Link>
            <Link href="/categories" className="hover:text-[#285207] transition-colors">Categories</Link>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button className="md:hidden p-2">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav> */}

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-[#285207]">Home</Link>
          <span>/</span>
          <Link href={`/search?category=${encodeURIComponent(product.category)}`} className="hover:text-[#285207]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-slate-900">{product.name}</span>
        </div>
      </div>

      {/* Product Details Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100">
              <img
                alt={product.name}
                className="w-full h-full object-cover"
                src={product.image || "https://placehold.co/600x750?text=No+Image"}
              />
              <button className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:text-[#285207] transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-2">{product.category}</p>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex text-[#285207]">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <StarHalf className="w-5 h-5" />
              </div>
              <span className="text-sm text-slate-500">({product.stock || 0} in stock)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black">${product.price?.toFixed(2)}</span>
            </div>

            <p className="text-slate-600 leading-relaxed">
              {product.description || 'No description available.'}
            </p>

            {/* Stock Status */}
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${product.stockStatus === 'In Stock'
                  ? 'bg-green-100 text-green-700'
                  : product.stockStatus === 'Low Stock'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                {product.stockStatus}
              </span>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-bold mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border font-medium transition-all ${selectedSize === size
                        ? 'bg-[#285207] text-white border-[#285207]'
                        : 'border-slate-200 hover:border-[#285207]'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-bold mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-slate-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-slate-100 transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-slate-100 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <span className="text-sm text-slate-500">{product.stock} available</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => {
                  setAddingToCart(true);
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    category: product.category
                  });
                  setTimeout(() => {
                    setAddingToCart(false);
                    toggleCart();
                  }, 500);
                }}
                disabled={addingToCart}
                className="flex-1 bg-[#285207] hover:bg-[#285207]/90 disabled:opacity-50 text-white py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                {addingToCart ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShoppingBag className="w-5 h-5" />}
                Add to Cart
              </button>
              <button className="px-4 py-4 border border-slate-200 rounded-xl hover:border-[#285207] transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-2 text-[#285207]" />
                <p className="text-xs font-medium">Free Shipping</p>
              </div>
              <div className="text-center">
                <RotateCcw className="w-6 h-6 mx-auto mb-2 text-[#285207]" />
                <p className="text-xs font-medium">30-Day Returns</p>
              </div>
              <div className="text-center">
                <ShieldCheck className="w-6 h-6 mx-auto mb-2 text-[#285207]" />
                <p className="text-xs font-medium">2-Year Warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-10 py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">You May Also Like</h2>
              <p className="text-slate-500 text-sm">Products similar to this one</p>
            </div>
            <Link className="text-[#285207] text-sm font-semibold hover:underline flex items-center gap-1" href={`/search?category=${encodeURIComponent(product.category)}`}>
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {relatedProducts.map((related) => (
              <Link key={related.id} href={`/product-details?id=${related.id}`} className="group block">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    alt={related.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={related.image || "https://placehold.co/400x500?text=No+Image"}
                  />
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addToWishlist({
                        id: related.id,
                        name: related.name,
                        price: related.price,
                        image: related.image,
                        category: related.category
                      });
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-[#285207] transition-colors"
                  >
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart({
                          id: related.id,
                          name: related.name,
                          price: related.price,
                          image: related.image,
                          category: related.category
                        });
                      }}
                      className="w-full bg-[#285207] text-white py-3 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{related.category}</p>
                  <h3 className="font-bold text-base truncate">{related.name}</h3>
                  <p className="font-bold text-lg">${related.price?.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-20">
        <div className="bg-[#285207]/5 rounded-3xl p-8 md:p-16 border border-[#285207]/10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-lg">
            <h2 className="text-3xl font-black mb-4 tracking-tight">Stay in the loop.</h2>
            <p className="text-slate-600">Join our newsletter to get updates on new drops, styling tips, and exclusive early-access offers.</p>
          </div>
          <div className="w-full max-w-md">
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                className="flex-1 rounded-xl bg-white border border-slate-200 px-6 py-4 focus:ring-2 focus:ring-[#285207] focus:border-[#285207] outline-none"
                placeholder="Enter your email address"
                type="email"
              />
              <button
                className="bg-[#285207] hover:bg-[#285207]/90 text-white px-8 py-4 rounded-xl font-bold transition-all whitespace-nowrap outline-none"
                type="submit"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-16 px-4 md:px-10 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-[#285207] p-1.5 rounded-lg text-white">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold tracking-tight">Visualboard</h2>
            </div>
            <p className="text-slate-500 max-w-xs mb-8 leading-relaxed">
              Redefining modern living through curated design and high-performance essentials since 2024.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link href="/search?category=Electronics" className="hover:text-[#285207] transition-colors">Electronics</Link></li>
              <li><Link href="/search?category=Fashion" className="hover:text-[#285207] transition-colors">Fashion</Link></li>
              <li><Link href="/search?category=Furniture" className="hover:text-[#285207] transition-colors">Furniture</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-[#285207] transition-colors" href="#">Shipping Info</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Returns</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-[#285207] transition-colors" href="#">Our Story</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Careers</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 uppercase tracking-widest font-bold">
          <p>© 2024 Visualboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense fallback={
      <div className="bg-[#f7f8f6] min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#285207] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ProductDetailsContent />
    </Suspense>
  );
}
