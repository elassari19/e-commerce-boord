'use client';

import React, { useState } from 'react';
import {
    Search,
    MoreVertical,
    ChevronDown,
    Filter,
    Calendar,
    CreditCard,
    CheckCircle2,
    Clock,
    Truck,
    XCircle
} from 'lucide-react';

const MOCK_ORDERS = [
    {
        id: '#ORD-7652',
        customer: {
            name: 'Fadhilah rizky',
            email: 'fadhilah@visual.com',
            avatar: 'FR'
        },
        date: 'Oct 24, 2023',
        payment: {
            method: 'Mastercard',
            last4: '4242'
        },
        status: 'Delivered',
        amount: '$120.50'
    },
    {
        id: '#ORD-7651',
        customer: {
            name: 'Miquella strife',
            email: 'miquella@visual.com',
            avatar: 'MS'
        },
        date: 'Oct 22, 2023',
        payment: {
            method: 'PayPal',
            last4: ''
        },
        status: 'Pending',
        amount: '$85.00'
    },
    {
        id: '#ORD-7650',
        customer: {
            name: 'Husaini amir',
            email: 'husaini@visual.com',
            avatar: 'HA'
        },
        date: 'Oct 20, 2023',
        payment: {
            method: 'Visa',
            last4: '5555'
        },
        status: 'Shipped',
        amount: '$210.25'
    },
    {
        id: '#ORD-7649',
        customer: {
            name: 'Rizky fadhilah',
            email: 'rizky@visual.com',
            avatar: 'RF'
        },
        date: 'Oct 18, 2023',
        payment: {
            method: 'Apple Pay',
            last4: ''
        },
        status: 'Cancelled',
        amount: '$45.90'
    },
    {
        id: '#ORD-7648',
        customer: {
            name: 'Alex Johnson',
            email: 'alex.j@example.com',
            avatar: 'AJ'
        },
        date: 'Oct 15, 2023',
        payment: {
            method: 'Mastercard',
            last4: '1234'
        },
        status: 'Delivered',
        amount: '$320.00'
    },
    {
        id: '#ORD-7647',
        customer: {
            name: 'Sarah Parker',
            email: 'sarah.p@example.com',
            avatar: 'SP'
        },
        date: 'Oct 12, 2023',
        payment: {
            method: 'Visa',
            last4: '8888'
        },
        status: 'Delivered',
        amount: '$150.75'
    }
];

const StatusPill = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
        'Delivered': 'bg-[#E7F3EF] text-[#2D6A4F]',
        'Pending': 'bg-[#FFF4E5] text-[#F59E0B]',
        'Shipped': 'bg-[#EBF5FF] text-[#1D4ED8]',
        'Cancelled': 'bg-[#FEE2E2] text-[#B91C1C]'
    };

    const icons: Record<string, React.ReactNode> = {
        'Delivered': <CheckCircle2 size={12} />,
        'Pending': <Clock size={12} />,
        'Shipped': <Truck size={12} />,
        'Cancelled': <XCircle size={12} />
    };

    return (
        <span className={`px-3 py-1.5 rounded-full text-[10px] font-black flex items-center gap-1.5 w-fit ${styles[status]}`}>
            {icons[status]}
            {status.toUpperCase()}
        </span>
    );
};

export default function OrdersPage() {
    const [search, setSearch] = useState('');

    return (
        <div className="space-y-8">
            {/* Header Info */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black text-[#112F28] tracking-tight">Orders Management</h2>
                    <p className="text-sm text-gray-400 font-medium">Manage and track your customer orders and transactions.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-white border border-gray-100 text-[#112F28] px-6 py-2.5 rounded-xl text-sm font-black transition-all shadow-sm flex items-center gap-2 hover:bg-gray-50">
                        Export Data <ChevronDown size={16} />
                    </button>
                    <button className="bg-[#2D6A4F] text-white px-6 py-2.5 rounded-xl text-sm font-black transition-all shadow-lg hover:bg-[#1A3C34] flex items-center gap-2">
                        Create Order
                    </button>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4">
                <div className="relative flex-1 group w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#2D6A4F] transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search orders by ID, customer..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all font-medium"
                    />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <FilterButton label="All Status" icon={<Filter size={18} />} />
                    <FilterButton label="Select Date" icon={<Calendar size={18} />} />
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left bg-gray-50/50 border-b border-gray-50">
                                <th className="py-6 pl-8">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]" />
                                </th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Order ID</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Customer</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Date</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Payment Method</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Status</th>
                                <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Total Amount</th>
                                <th className="py-6 text-right pr-8"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {MOCK_ORDERS.map((order, i) => (
                                <tr key={i} className="group hover:bg-[#F8F9FA] transition-colors">
                                    <td className="py-6 pl-8">
                                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]" />
                                    </td>
                                    <td className="py-6 px-4">
                                        <span className="text-sm font-black text-[#2D6A4F] hover:underline cursor-pointer">{order.id}</span>
                                    </td>
                                    <td className="py-6 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-[#E9ECEF] rounded-xl flex items-center justify-center font-black text-xs text-[#2D6A4F] shadow-sm">
                                                {order.customer.avatar}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-[#112F28]">{order.customer.name}</span>
                                                <span className="text-[10px] font-bold text-gray-400">{order.customer.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 px-4 text-sm font-bold text-[#495057]">{order.date}</td>
                                    <td className="py-6 px-4">
                                        <div className="flex items-center gap-2">
                                            <div className="p-1.5 bg-gray-50 rounded-lg">
                                                <CreditCard size={14} className="text-[#6C757D]" />
                                            </div>
                                            <span className="text-sm font-bold text-[#112F28]">
                                                {order.payment.method} {order.payment.last4 && `•••• ${order.payment.last4}`}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-6 px-4">
                                        <StatusPill status={order.status} />
                                    </td>
                                    <td className="py-6 px-4 font-black text-sm text-[#112F28]">{order.amount}</td>
                                    <td className="py-6 text-right pr-8">
                                        <button className="p-2 text-gray-400 hover:text-[#112F28] hover:bg-white rounded-xl transition-all">
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-8 border-t border-gray-50 flex items-center justify-between">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Showing 1 to 6 of 42 entries</p>
                    <div className="flex gap-2">
                        {[1, 2, 3, '...', 12].map((p, i) => (
                            <button
                                key={i}
                                className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black transition-all ${p === 1 ? 'bg-[#2D6A4F] text-white shadow-lg' : 'bg-white border border-gray-100 text-[#6C757D] hover:border-[#2D6A4F] hover:text-[#2D6A4F]'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function FilterButton({ label, icon }: { label: string, icon: React.ReactNode }) {
    return (
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-50 rounded-2xl text-xs font-black text-[#112F28] hover:bg-gray-50 hover:border-gray-100 transition-all shadow-sm w-full md:w-auto">
            {icon}
            {label}
            <ChevronDown size={14} className="ml-auto md:ml-2 text-gray-400" />
        </button>
    );
}
