import React from 'react';
import Link from 'next/link';
import {
  Heart,
  ShoppingBag,
  Menu,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  StarHalf,
  Plus,
  Globe,
  Mail,
  Share2
} from 'lucide-react';
import SearchBar from '@/components/SearchBar';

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
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-1 right-1 bg-[#285207] text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">3</span>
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
            <div key={product.id} className="group">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                <img
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={product.image || "https://lh3.googleusercontent.com/aida-public/AB6AXuDX3i4QjzNMaJ2wTC_xbk8kAjh3u-GibdpYUgxMtsBaxwMxf2qP8JtA9yp_3PxhZ6PxnyryeSA_MCffTWPmUTiYpPNX59Q4ttr7vBE3VP4xCJP87rZNosVBBlYH-1h-VmaWY1mQMLwLb9zFRmxp92UNk1EUO4r5lsZuXzO-p0tEtQZI2KA2CdZAobgz8XVV9gyHV82hJPjLk4tgSUSgs8KwopT3H42MTn7H0keawVRMjasrzWh4Q8Ld3ivIRjFARKJJYhmoazaaqkU"}
                />
                <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-[#285207] transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-[#285207] text-white py-3 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" />
                    Quick Add
                  </button>
                </div>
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
            </div>
          )) : (
            <>
              <div className="group">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    alt="Product"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX3i4QjzNMaJ2wTC_xbk8kAjh3u-GibdpYUgxMtsBaxwMxf2qP8JtA9yp_3PxhZ6PxnyryeSA_MCffTWPmUTiYpPNX59Q4ttr7vBE3VP4xCJP87rZNosVBBlYH-1h-VmaWY1mQMLwLb9zFRmxp92UNk1EUO4r5lsZuXzO-p0tEtQZI2KA2CdZAobgz8XVV9gyHV82hJPjLk4tgSUSgs8KwopT3H42MTn7H0keawVRMjasrzWh4Q8Ld3ivIRjFARKJJYhmoazaaqkU"
                  />
                  <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-[#285207] transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-[#285207] text-white py-3 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Electronics</p>
                  <h3 className="font-bold text-base truncate">Sonic Elite Wireless Pro</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#285207]">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <StarHalf className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-400">(128)</span>
                  </div>
                  <p className="font-bold text-lg">$249.00</p>
                </div>
              </div>
              <div className="group">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    alt="Product"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuANYhStDxp5bqMaQMjMqeilZPGvvqqRgsTVTc8ghdhiaZcgRyNUq99R47QU1MnEcVloSUxW8zWXGTRi-S_0V32_wDMkllIVYHZSattkxZWMlxOtxV2eSFT0pUT-Sikd-Rqd06TnfFZxqcWauephNdK7ojAhd7mZJn-PyerJwPffw9lapakyVu6ICsRJe9lvnIlYRvb5e3fHWthLpRBJqlDsAQRK7Xy58uUGmRQMJ7tbr9bK4n1bV-oJKfiPFVZ_7rS_sJ35qUTYxCU"
                  />
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest">Sale</span>
                  <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-[#285207] transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-[#285207] text-white py-3 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Accessories</p>
                  <h3 className="font-bold text-base truncate">Lume Classic Wristwatch</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#285207]">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <span className="text-xs text-slate-400">(84)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-lg">$189.00</p>
                    <p className="text-sm text-slate-400 line-through">$240.00</p>
                  </div>
                </div>
              </div>
              <div className="group">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    alt="Product"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnDEYJLD2QJsI8t00oz6Jc1r5Q6psXWxrkzb_60okYlLls5qLR5Kh8Vsf-0xWMA4-HQqdBuGGFiV6mm11QBTf879xGP2mznRkE0aHQGTfSMacbqdAJvFnhOlEbXs0qYfGvzHs6s6yQiE9_P2FgMp2apSmnZpnscKLVgq2SnCE0zKcQEl-h2lxIrBF3h0lrPMl5yB8Gb63-SgMsy7hVYLpniQUnfZ8DrhcNbIyWL3dIYLJ-corUQ2rf74FSSjqddQZtVqhgMLk1pS0"
                  />
                  <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-[#285207] transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-[#285207] text-white py-3 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Fashion</p>
                  <h3 className="font-bold text-base truncate">Cotton Blend Overcoat</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#285207]">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-400">(210)</span>
                  </div>
                  <p className="font-bold text-lg">$125.00</p>
                </div>
              </div>
              <div className="group">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                  <img
                    alt="Product"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoGCj1jGO1L4k1d-JogmiNkCi04m7Cl0jEapHf4rFdRp3mnYxk1Kt1M-6Lnk7IPTlY3WlYsX3o5H6drkzBhBJHuC_aPJZ4fHGQZqo1z0sCUPeyWFvffpHnKj0jyXbNx60KiGh5cc6D35UH3qfcctzRz-BeuRNiLGXPOAzPQnihY9KjAqCYy-zyTp3WQw3u-QB4tM-tU8ymRrIZ3IU7k2naeDaKXVZSlgUeUNpjZx8fjv_PWYo5EahR8aWl5dKodExGSrZVDASbXXw"
                  />
                  <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:text-[#285207] transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-[#285207] text-white py-3 rounded-lg font-bold shadow-lg flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Home Decor</p>
                  <h3 className="font-bold text-base truncate">Nordic Oak Lounge Chair</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex text-[#285207]">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-400">(56)</span>
                  </div>
                  <p className="font-bold text-lg">$540.00</p>
                </div>
              </div>
            </>
          )}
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
