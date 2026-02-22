import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  StarHalf,
  Globe,
  Mail,
  Share2
} from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';

async function getCategories() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/categories`, {
      cache: 'no-store'
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.categories || [];
  } catch {
    return [];
  }
}

async function getProducts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/products?limit=12`, {
      cache: 'no-store'
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch {
    return [];
  }
}

export default async function BrowserPage() {
  const categories = await getCategories();
  const products = await getProducts();
  return (
    <div className="bg-[#f7f8f6] text-slate-900 transition-colors duration-300 min-h-screen font-['Inter']">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#f8f6f6]/80 border-b border-slate-200 px-4 md:px-10 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="bg-[#285207] p-1.5 rounded-lg text-white">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-tight hidden sm:block">Visualboard</h2>
          </div>
          {/* Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block">
            <SearchBar />
          </div>
          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a className="hover:text-[#285207] transition-colors" href="#">Shop</a>
            <a className="hover:text-[#285207] transition-colors" href="#">Categories</a>
            <a className="hover:text-[#285207] transition-colors" href="#">Deals</a>
            <a className="hover:text-[#285207] transition-colors" href="#">What's New</a>
          </div>
          {/* Action Buttons */}
          <Header />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-6">
        <div className="relative rounded-xl md:rounded-3xl overflow-hidden bg-slate-900 aspect-[16/9] md:aspect-[21/9]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDqe_y6ewqPVed_XGVlzZo3io0PU6aCUTK9w86ViWo1hrsGiVQAFMyoFA9k2D65qgz0ZnX64Z6FI2uMi3yZHQTdJPeuSRiQ6C3y1CU7uTwvnNM6sSMJ-ZuJ9DejbSCvFmFMbRCDDkC8fbDlSRp6u1Lblc3D693jm3eLwCLCpVK-Q-HaiK06e6TJaJUYrLclQL9J5CDQyQ5i72NLLncGTxaOaEw05iI6L1hhMc7MeW4dHbMIMx_OaQn6fj46aww7yshX3aISeiuhk54')" }}
          />
          <div className="relative h-full flex flex-col justify-center px-8 md:px-16 max-w-2xl gap-4">
            <div className="self-start">
              <span className="inline-block bg-[#285207]/20 text-white bg-[rgba(255,255,255,0.2)] md:text-[#285207] md:bg-[#285207]/20 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase backdrop-blur-sm">Summer Collection 2024</span>
            </div>
            <h1 className="text-white text-3xl md:text-6xl font-black leading-tight tracking-tight">
              Elevate Your Space <br /><span className="text-[#a8e63b] md:text-[#285207]">- Up to 40% Off</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-lg max-w-md font-light leading-relaxed">
              Discover our curated collection of modern essentials designed for your lifestyle. From artisan furniture to sleek electronics.
            </p>
            <div className="flex gap-4 mt-2">
              <button className="bg-[#285207] hover:bg-[#285207]/90 text-white px-8 py-3 rounded-xl font-bold transition-all transform hover:scale-105">Shop Now</button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-3 rounded-xl font-bold transition-all">View Lookbook</button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Carousel */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Shop by Category</h2>
            <p className="text-slate-500 text-sm">Find exactly what you're looking for</p>
          </div>
          <Link className="text-[#285207] text-sm font-semibold hover:underline flex items-center gap-1" href="/categories">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
          {categories.length > 0 ? categories.map((category: any) => (
            <Link
              key={category.id}
              href={`/search?category=${encodeURIComponent(category.name)}`}
              className="group relative h-64 min-w-[280px] md:min-w-[320px] rounded-2xl overflow-hidden cursor-pointer snap-start shrink-0 block"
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
          )) : (
            <>
            </>
          )}
        </div>
      </section>

      {/* New Arrivals Product Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">New Arrivals</h2>
            <p className="text-slate-500 text-sm">Be the first to get the latest drops</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.length > 0 ? products.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          )) : null}
        </div>
      </section>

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
            <p className="text-[10px] text-slate-400 mt-4 text-center sm:text-left">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-16 px-4 md:px-10 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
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
            <div className="flex gap-4">
              <a className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#285207] hover:border-[#285207] transition-all" href="#">
                <Globe className="w-5 h-5" />
              </a>
              <a className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#285207] hover:border-[#285207] transition-all" href="#">
                <Mail className="w-5 h-5" />
              </a>
              <a className="h-10 w-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#285207] hover:border-[#285207] transition-all" href="#">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>
          {/* Links Column 1 */}
          <div>
            <h4 className="font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-[#285207] transition-colors" href="#">Men's Fashion</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Women's Fashion</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Smart Home</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Limited Drops</a></li>
            </ul>
          </div>
          {/* Links Column 2 */}
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-[#285207] transition-colors" href="#">Shipping Info</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Returns &amp; Exchanges</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Track Order</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Contact Us</a></li>
            </ul>
          </div>
          {/* Links Column 3 */}
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-[#285207] transition-colors" href="#">Our Story</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Careers</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Sustainability</a></li>
              <li><a className="hover:text-[#285207] transition-colors" href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 uppercase tracking-widest font-bold">
          <p>© 2024 Visualboard. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="flex items-center gap-1 hover:text-slate-600 cursor-pointer">Terms of Use</span>
            <span className="flex items-center gap-1 hover:text-slate-600 cursor-pointer">Cookies Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
