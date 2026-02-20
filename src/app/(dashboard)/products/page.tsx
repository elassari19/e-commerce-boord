'use client';

import React, { useState } from 'react';
import {
    Search,
    MoreVertical,
    ChevronDown,
    Plus,
    Package,
    Layers,
    Smartphone,
    Watch,
    Shirt,
    Armchair,
    Dumbbell
} from 'lucide-react';

const MOCK_PRODUCTS = [
    {
        id: '#SKU-9081',
        name: 'Premium Wireless Headphones',
        desc: 'Black edition',
        category: 'Electronics',
        price: '$299.00',
        stock: 124,
        stockStatus: 'In Stock',
        status: 'Active',
        icon: <Smartphone size={20} className="text-[#2D6A4F]" />
    },
    {
        id: '#SKU-9082',
        name: 'Smart Fitness Tracker',
        desc: 'Waterproof series',
        category: 'Wearables',
        price: '$149.50',
        stock: 45,
        stockStatus: 'Low Stock',
        status: 'Active',
        icon: <Watch size={20} className="text-[#2D6A4F]" />
    },
    {
        id: '#SKU-9083',
        name: 'Cotton Polo T-Shirt',
        desc: 'Navy Blue / XL',
        category: 'Fashion',
        price: '$35.00',
        stock: 850,
        stockStatus: 'In Stock',
        status: 'Active',
        icon: <Shirt size={20} className="text-[#2D6A4F]" />
    },
    {
        id: '#SKU-9084',
        name: 'Ergonomic Desk Chair',
        desc: 'Mesh support',
        category: 'Furniture',
        price: '$189.99',
        stock: 0,
        stockStatus: 'Out of Stock',
        status: 'Inactive',
        icon: <Armchair size={20} className="text-[#2D6A4F]" />
    },
    {
        id: '#SKU-9085',
        name: 'Pro Yoga Mat',
        desc: 'Non-slip surface',
        category: 'Sports',
        price: '$49.00',
        stock: 32,
        stockStatus: 'Low Stock',
        status: 'Draft',
        icon: <Dumbbell size={20} className="text-[#2D6A4F]" />
    },
    {
        id: '#SKU-9086',
        name: 'Mechanical Keyboard G-Pro',
        desc: 'RGB / Brown Switches',
        category: 'Electronics',
        price: '$120.00',
        stock: 15,
        stockStatus: 'In Stock',
        status: 'Active',
        icon: <Smartphone size={20} className="text-[#2D6A4F]" />
    }
];

const StatusPill = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
        'Active': 'bg-[#E7F3EF] text-[#2D6A4F]',
        'Draft': 'bg-gray-100 text-gray-500',
        'Inactive': 'bg-rose-50 text-rose-500'
    };

    return (
        <span className={`px-3 py-1.5 rounded-full text-[10px] font-black w-fit uppercase tracking-wider ${styles[status]}`}>
            {status}
        </span>
    );
};

const StockLabel = ({ count, status }: { count: number, status: string }) => {
    const styles: Record<string, string> = {
        'In Stock': 'text-[#2D6A4F]',
        'Low Stock': 'text-[#F59E0B]',
        'Out of Stock': 'text-rose-500'
    };

    return (
        <div className="flex flex-col">
            <span className="text-sm font-black text-[#112F28]">{count}</span>
            <span className={`text-[10px] font-bold ${styles[status]}`}>{status}</span>
        </div>
    );
};

export default function ProductsPage() {
    const [search, setSearch] = useState('');

    return (
        <div className="space-y-8">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <h2 className="text-3xl font-black text-[#112F28] tracking-tight">Products List</h2>

                <div className="flex flex-col md:flex-row items-center gap-4 flex-1 md:max-w-3xl justify-end">
                    {/* Search */}
                    <div className="relative flex-1 group w-full max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#2D6A4F] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all font-medium shadow-sm"
                        />
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <FilterSelect label="Category" />
                        <FilterSelect label="Status" />
                        <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#2D6A4F] to-[#40916C] text-white rounded-xl text-sm font-black shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all w-full md:w-auto">
                            <Plus size={18} />
                            Add Product
                        </button>
                    </div>
                </div>
            </div>

            {/* Products Table Card */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left bg-gray-50/50 border-b border-gray-50">
                                <th className="py-6 pl-8 w-12">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]" />
                                </th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Product Name</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">SKU</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Category</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Stock</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Price</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Status</th>
                                <th className="py-6 text-right pr-8"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {MOCK_PRODUCTS.map((prod, i) => (
                                <tr key={i} className="group hover:bg-[#F8F9FA] transition-all cursor-default">
                                    <td className="py-6 pl-8">
                                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]" />
                                    </td>
                                    <td className="py-6 px-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:bg-white transition-colors border border-transparent group-hover:border-gray-100 shadow-sm overflow-hidden">
                                                {prod.icon}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-[#112F28] group-hover:text-[#2D6A4F] transition-colors line-clamp-1">{prod.name}</span>
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{prod.desc}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 px-4 text-sm font-bold text-[#495057]">{prod.id}</td>
                                    <td className="py-6 px-4">
                                        <span className="px-3 py-1 bg-[#F1F3F5] text-[#495057] rounded-lg text-[10px] font-black uppercase tracking-wider">
                                            {prod.category}
                                        </span>
                                    </td>
                                    <td className="py-6 px-4">
                                        <StockLabel count={prod.stock} status={prod.stockStatus} />
                                    </td>
                                    <td className="py-6 px-4 text-sm font-black text-[#112F28]">{prod.price}</td>
                                    <td className="py-6 px-4">
                                        <StatusPill status={prod.status} />
                                    </td>
                                    <td className="py-6 text-right pr-8">
                                        <button className="p-2.5 text-gray-300 hover:text-[#112F28] hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm">
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Card Footer */}
                <div className="p-8 bg-gray-50/30 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Showing 1-6 of 450 products</p>
                    <div className="flex items-center gap-2">
                        <PaginationButton active label="1" />
                        <PaginationButton label="2" />
                        <PaginationButton label="3" />
                        <span className="px-2 text-gray-300 font-black">...</span>
                        <PaginationButton label="24" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function FilterSelect({ label }: { label: string }) {
    return (
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-xs font-black text-[#112F28] hover:bg-gray-50 transition-all shadow-sm">
            {label}
            <ChevronDown size={14} className="text-gray-400" />
        </button>
    );
}

function PaginationButton({ label, active }: { label: string, active?: boolean }) {
    return (
        <button className={`w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black transition-all ${active
                ? 'bg-[#2D6A4F] text-white shadow-lg shadow-[#2D6A4F]/20'
                : 'bg-white border border-gray-100 text-[#6C757D] hover:border-[#2D6A4F] hover:text-[#2D6A4F]'
            }`}>
            {label}
        </button>
    );
}
