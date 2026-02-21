"use client";

import React, { useState } from 'react';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  Menu, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  StarHalf,
  Plus,
  Minus,
  Globe,
  Mail,
  Share2,
  Truck,
  RotateCcw,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export default function ProductDetailsPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');

  const productImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDX3i4QjzNMaJ2wTC_xbk8kAjh3u-GibdpYUgxMtsBaxwMxf2qP8JtA9yp_3PxhZ6PxnyryeSA_MCffTWPmUTiYpPNX59Q4ttr7vBE3VP4xCJP87rZNosVBBlYH-1h-VmaWY1mQMLwLb9zFRmxp92UNk1EUO4r5lsZuXzO-p0tEtQZI2KA2CdZAobgz8XVV9gyHV82hJPjLk4tgSUSgs8KwopT3H42MTn7H0keawVRMjasrzWh4Q8Ld3ivIRjFARKJJYhmoazaaqkU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuANYhStDxp5bqMaQMjMqeilZPGvvqqRgsTVTc8ghdhiaZcgRyNUq99R47QU1MnEcVloSUxW8zWXGTRi-S_0V32_wDMkllIVYHZSattkxZWMlxOtxV2eSFT0pUT-Sikd-Rqd06TnfFZxqcWauephNdK7ojAhd7mZJn-PyerJwPffw9lapakyVu6ICsRJe9lvnIlYRvb5e3fHWthLpRBJqlDsAQRK7Xy58uUGmRQMJ7tbr9bK4n1bV-oJKfiPFVZ_7rS_sJ35qUTYxCU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAnDEYJLD2QJsI8t00oz6Jc1r5Q6psXWxrkzb_60okYlLls5qLR5Kh8Vsf-0xWMA4-HQqdBuGGFiV6mm11QBTf879xGP2mznRkE0aHQGTfSMacbqdAJvFnhOlEbXs0qYfGvzHs6s6yQiE9_P2FgMp2apSmnZpnscKLVgq2SnCE0zKcQEl-h2lxIrBF3h0lrPMl5yB8Gb63-SgMsy7hVYLpniQUnfZ8DrhcNbIyWL3dIYLJ-corUQ2rf74FSSjqddQZtVqhgMLk1pS0",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBoGCj1jGO1L4k1d-JogmiNkCi04m7Cl0jEapHf4rFdRp3mnYxk1Kt1M-6Lnk7IPTlY3WlYsX3o5H6drkzBhBJHuC_aPJZ4fHGQZqo1z0sCUPeyWFvffpHnKj0jyXbNx60KiGh5cc6D35UH3qfcctzRz-BeuRNiLGXPOAzPQnihY9KjAqCYy-zyTp3WQw3u-QB4tM-tU8ymRrIZ3IU7k2naeDaKXVZSlgUeUNpjZx8fjv_PWYo5EahR8aWl5dKodExGSrZVDASbXXw"
  ];

  const relatedProducts = [
    {
      id: 1,
      name: "Lume Classic Wristwatch",
      category: "Accessories",
      price: 189,
      originalPrice: 240,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuANYhStDxp5bqMaQMjMqeilZPGvvqqRgsTVTc8ghdhiaZcgRyNUq99R47QU1MnEcVloSUxW8zWXGTRi-S_0V32_wDMkllIVYHZSattkxZWMlxOtxV2eSFT0pUT-Sikd-Rqd06TnfFZxqcWauephNdK7ojAhd7mZJn-PyerJwPffw9lapakyVu6ICsRJe9lvnIlYRvb5e3fHWthLpRBJqlDsAQRK7Xy58uUGmRQMJ7tbr9bK4n1bV-oJKfiPFVZ_7rS_sJ35qUTYxCU",
      rating: 5,
      reviews: 84,
      onSale: true
    },
    {
      id: 2,
      name: "Cotton Blend Overcoat",
      category: "Fashion",
      price: 125,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnDEYJLD2QJsI8t00oz6Jc1r5Q6psXWxrkzb_60okYlLls5qLR5Kh8Vsf-0xWMA4-HQqdBuGGFiV6mm11QBTf879xGP2mznRkE0aHQGTfSMacbqdAJvFnhOlEbXs0qYfGvzHs6s6yQiE9_P2FgMp2apSmnZpnscKLVgq2SnCE0zKcQEl-h2lxIrBF3h0lrPMl5yB8Gb63-SgMsy7hVYLpniQUnfZ8DrhcNbIyWL3dIYLJ-corUQ2rf74FSSjqddQZtVqhgMLk1pS0",
      rating: 4,
      reviews: 210,
      onSale: false
    },
    {
      id: 3,
      name: "Nordic Oak Lounge Chair",
      category: "Home Decor",
      price: 540,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoGCj1jGO1L4k1d-JogmiNkCi04m7Cl0jEapHf4rFdRp3mnYxk1Kt1M-6Lnk7IPTlY3WlYsX3o5H6drkzBhBJHuC_aPJZ4fHGQZqo1z0sCUPeyWFvffpHnKj0jyXbNx60KiGh5cc6D35UH3qfcctzRz-BeuRNiLGXPOAzPQnihY9KjAqCYy-zyTp3WQw3u-QB4tM-tU8ymRrIZ3IU7k2naeDaKXVZSlgUeUNpjZx8fjv_PWYo5EahR8aWl5dKodExGSrZVDASbXXw",
      rating: 4,
      reviews: 56,
      onSale: false
    },
    {
      id: 4,
      name: "Sonic Elite Wireless Pro",
      category: "Electronics",
      price: 249,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDX3i4QjzNMaJ2wTC_xbk8kAjh3u-GibdpYUgxMtsBaxwMxf2qP8JtA9yp_3PxhZ6PxnyryeSA_MCffTWPmUTiYpPNX59Q4ttr7vBE3VP4xCJP87rZNosVBBlYH-1h-VmaWY1mQMLwLb9zFRmxp92UNk1EUO4r5lsZuXzO-p0tEtQZI2KA2CdZAobgz8XVV9gyHV82hJPjLk4tgSUSgs8KwopT3H42MTn7H0keawVRMjasrzWh4Q8Ld3ivIRjFARKJJYhmoazaaqkU",
      rating: 4,
      reviews: 128,
      onSale: false
    }
  ];

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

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
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#285207] transition-colors w-5 h-5" />
              <input
                className="w-full bg-slate-100 border-none rounded-xl pl-10 pr-4 py-2 focus:ring-2 focus:ring-[#285207]/50 text-sm transition-all outline-none"
                placeholder="Search products, brands and more..."
                type="text"
              />
            </div>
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

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <a href="#" className="hover:text-[#285207]">Home</a>
          <span>/</span>
          <a href="#" className="hover:text-[#285207]">Electronics</a>
          <span>/</span>
          <span className="text-slate-900">Sonic Elite Wireless Pro</span>
        </div>
      </div>

      {/* Product Details Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100">
              <img
                alt="Product"
                className="w-full h-full object-cover"
                src={productImages[selectedImage]}
              />
              <button className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg hover:text-[#285207] transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {productImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    selectedImage === idx ? 'border-[#285207]' : 'border-transparent'
                  }`}
                >
                  <img
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    src={img}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-2">Electronics</p>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight">Sonic Elite Wireless Pro</h1>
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
              <span className="text-sm text-slate-500">(128 reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black">$249.00</span>
              <span className="text-lg text-slate-400 line-through">$320.00</span>
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">Save 22%</span>
            </div>

            <p className="text-slate-600 leading-relaxed">
              Experience unparalleled audio quality with the Sonic Elite Wireless Pro. Featuring advanced noise cancellation, 40-hour battery life, and premium comfort for extended listening sessions.
            </p>

            {/* Color Selection */}
            <div>
              <h3 className="font-bold mb-3">Color</h3>
              <div className="flex gap-3">
                <button className="w-10 h-10 rounded-full bg-slate-900 border-2 border-[#285207] flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-slate-900" />
                </button>
                <button className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:border-slate-400">
                  <div className="w-6 h-6 rounded-full bg-white" />
                </button>
                <button className="w-10 h-10 rounded-full bg-blue-600 border border-slate-200 flex items-center justify-center hover:border-slate-400">
                  <div className="w-6 h-6 rounded-full bg-blue-600" />
                </button>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-bold mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border font-medium transition-all ${
                      selectedSize === size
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
                <span className="text-sm text-slate-500">In stock - Ready to ship</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button className="flex-1 bg-[#285207] hover:bg-[#285207]/90 text-white py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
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

      {/* Product Details Tabs */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-12">
        <div className="border-b border-slate-200">
          <div className="flex gap-8">
            <button className="pb-4 border-b-2 border-[#285207] font-bold text-[#285207]">Description</button>
            <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-slate-900">Specifications</button>
            <button className="pb-4 border-b-2 border-transparent text-slate-500 hover:text-slate-900">Reviews (128)</button>
          </div>
        </div>
        <div className="py-8 space-y-4">
          <p className="text-slate-600 leading-relaxed">
            The Sonic Elite Wireless Pro represents the pinnacle of audio engineering, delivering an exceptional listening experience that adapts to your environment. Featuring our proprietary Active Noise Cancellation (ANC) technology, these headphones eliminate distractions so you can focus on what matters.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Designed for comfort during extended wear, the premium memory foam ear cushions and adjustable headband ensure a perfect fit. With up to 40 hours of battery life on a single charge, your music goes wherever you go.
          </p>
          <ul className="list-disc list-inside text-slate-600 space-y-2">
            <li>Active Noise Cancellation with Transparency mode</li>
            <li>40-hour battery life with fast charging</li>
            <li>Premium 40mm custom drivers</li>
            <li>Bluetooth 5.2 with multipoint connection</li>
            <li>Premium memory foam ear cushions</li>
            <li>Built-in voice assistant support</li>
          </ul>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">You May Also Like</h2>
            <p className="text-slate-500 text-sm">Products similar to this one</p>
          </div>
          <a className="text-[#285207] text-sm font-semibold hover:underline flex items-center gap-1" href="#">
            View All <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {relatedProducts.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 mb-4">
                <img
                  alt="Product"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={product.image}
                />
                {product.onSale && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest">Sale</span>
                )}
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
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{product.category}</p>
                <h3 className="font-bold text-base truncate">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <div className="flex text-[#285207]">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < product.rating ? 'fill-current' : ''}`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-lg">${product.price}</p>
                  {product.originalPrice && (
                    <p className="text-sm text-slate-400 line-through">${product.originalPrice}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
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
