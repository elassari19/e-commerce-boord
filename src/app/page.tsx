"use client";

import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Bell,
  ChevronRight,
  Download,
  ShoppingBag,
  CreditCard,
  Truck,
  Filter,
  Eye,
  RefreshCw,
  MoreVertical,
  ChevronLeft
} from 'lucide-react';

// Mock data for the ledger
const MOCK_PAYMENTS = [
  { id: '#DL-94821', date: 'Oct 24, 2023', amount: '$124.50', status: 'Delivered', method: 'Visa •••• 4242' },
  { id: '#DL-94820', date: 'Oct 20, 2023', amount: '$85.00', status: 'Shipped', method: 'Mastercard •••• 5555' },
  { id: '#DL-94819', date: 'Oct 18, 2023', amount: '$210.25', status: 'Processing', method: 'PayPal' },
  { id: '#DL-94818', date: 'Oct 15, 2023', amount: '$45.90', status: 'Delivered', method: 'Visa •••• 4242' },
  { id: '#DL-94817', date: 'Oct 12, 2023', amount: '$12.00', status: 'Failed', method: 'Visa •••• 4242' },
  { id: '#DL-94816', date: 'Oct 10, 2023', amount: '$320.00', status: 'Delivered', method: 'Apple Pay' },
  { id: '#DL-94815', date: 'Oct 05, 2023', amount: '$150.75', status: 'Delivered', method: 'Mastercard •••• 5555' },
];

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    'Delivered': 'bg-green-100 text-green-700',
    'Processing': 'bg-purple-100 text-purple-700',
    'Shipped': 'bg-blue-100 text-blue-700',
    'Failed': 'bg-red-100 text-red-700',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  );
};

export default function PaymentLedgerPage() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="min-h-screen bg-surface-50 text-surface-900 font-sans selection:bg-primary/20">
      {/* Global Header */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-surface-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transform rotate-45">
              <div className="w-4 h-4 border-2 border-white rounded-sm -rotate-45"></div>
            </div>
            <span className="text-xl font-bold text-primary tracking-tight">DeliCom</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 ml-8">
            {['Home', 'Shop', 'Categories', 'Deals'].map((item) => (
              <a key={item} href="#" className="text-sm font-medium text-surface-600 hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </nav>

          {/* Search & Icons */}
          <div className="flex items-center gap-4 flex-1 justify-end max-w-2xl">
            <div className="relative w-full max-w-md hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
              <input
                type="text"
                placeholder="Search orders..."
                className="w-full pl-10 pr-4 py-2 bg-surface-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-surface-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-surface-500 hover:bg-surface-100 rounded-lg transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
              </button>
              <button className="p-2 text-surface-500 hover:bg-surface-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
              </button>
            </div>
            <div className="w-9 h-9 rounded-full overflow-hidden border border-surface-200 cursor-pointer hover:border-primary transition-colors">
              <img src="https://ui-avatars.com/api/?name=Hicham&background=7C3AED&color=fff" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-surface-400">
          <a href="#" className="hover:text-primary">Home</a>
          <ChevronRight className="w-3 h-3" />
          <a href="#" className="hover:text-primary">My Account</a>
          <ChevronRight className="w-3 h-3" />
          <span className="text-surface-600 font-medium">Payment History</span>
        </nav>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-surface-900 tracking-tight">Payment History</h1>
            <p className="text-surface-500">View and manage all your past transactions and order status.</p>
          </div>
          <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-primary/20 active:scale-95">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Orders', value: '42', trend: '+12.5%', icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/10' },
            { label: 'Total Spent', value: '$2,840.50', trend: '+5.2%', icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active Shipments', value: '02', trend: '0.0%', icon: Truck, color: 'text-green-600', bg: 'bg-green-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-surface-200 shadow-sm flex items-center justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-surface-400 uppercase tracking-widest">{stat.label}</span>
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold">{stat.value}</h2>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${i === 2 ? 'bg-surface-100 text-surface-500' : 'bg-green-100 text-green-700'}`}>
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          ))}
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl border border-surface-200 shadow-sm overflow-hidden">
          {/* Table Toolbar */}
          <div className="p-4 border-b border-surface-200 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input
                  type="text"
                  placeholder="Search by Order ID..."
                  className="w-full pl-10 pr-4 py-2 bg-surface-50 border border-surface-200 rounded-xl text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-500">
                <span>Sort by:</span>
                <select className="bg-transparent font-medium text-surface-900 border-none focus:ring-0 cursor-pointer">
                  <option>Latest First</option>
                  <option>Oldest First</option>
                  <option>Amount: High to Low</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
              {['All', 'Processing', 'Shipped', 'Delivered'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab
                      ? 'bg-primary text-white shadow-md shadow-primary/20'
                      : 'text-surface-500 hover:bg-surface-100'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Main Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-50 border-b border-surface-200">
                  <th className="px-6 py-4 text-xs font-bold text-surface-400 uppercase tracking-widest">Order ID</th>
                  <th className="px-6 py-4 text-xs font-bold text-surface-400 uppercase tracking-widest">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-surface-400 uppercase tracking-widest">Amount</th>
                  <th className="px-6 py-4 text-xs font-bold text-surface-400 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-surface-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {MOCK_PAYMENTS.map((payment, i) => (
                  <tr key={i} className="group hover:bg-surface-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-primary cursor-pointer hover:underline">{payment.id}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-surface-500">{payment.date}</td>
                    <td className="px-6 py-4 text-sm font-bold text-surface-900">{payment.amount}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={payment.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-3">
                        <button className="text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Eye className="w-3 h-3" />
                          View
                        </button>
                        <button className="text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <RefreshCw className="w-3 h-3" />
                          Reorder
                        </button>
                        <button className="p-1 text-surface-400 hover:bg-surface-200 rounded transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 bg-surface-50 border-t border-surface-200 flex items-center justify-between">
            <p className="text-sm text-surface-500 hidden sm:block">
              Showing <span className="font-medium text-surface-900">1</span> to <span className="font-medium text-surface-900">7</span> of <span className="font-medium text-surface-900">42</span> results
            </p>
            <div className="flex items-center gap-2">
              <button className="p-2 border border-surface-200 rounded-lg hover:bg-white transition-colors disabled:opacity-50" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2, 3, '...', 12].map((p, i) => (
                <button
                  key={i}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${p === 1
                      ? 'bg-primary text-white shadow-md'
                      : 'text-surface-500 hover:bg-white'
                    }`}
                >
                  {p}
                </button>
              ))}
              <button className="p-2 border border-surface-200 rounded-lg hover:bg-white transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Support Banner */}
        <div className="bg-[#F5F3FF] border border-primary/10 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="space-y-2 relative z-10 text-center md:text-left">
            <h3 className="text-xl font-bold text-surface-900">Need help with a payment?</h3>
            <p className="text-surface-600">Our customer support team is available 24/7 to resolve any billing issues.</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 relative z-10">
            <button className="px-6 py-2.5 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-all">
              Contact Support
            </button>
            <button className="px-6 py-2.5 rounded-xl bg-primary text-white font-bold hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all">
              Visit FAQ
            </button>
          </div>
        </div>
      </main>

      <footer className="mt-12 border-t border-surface-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 text-sm text-surface-500">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2 grayscale group-hover:grayscale-0 transition-all opacity-70">
              <div className="w-6 h-6 bg-surface-400 rounded-md transform rotate-45"></div>
              <span className="text-lg font-bold text-surface-400">DeliCom</span>
            </div>
            <p>© 2024 DeliCom E-commerce. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-primary">Terms of Service</a>
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Cookie Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
