'use client';

import React, { useState } from 'react';
import {
    Search,
    Plus,
    ChevronRight,
    MoreVertical,
    Truck,
    RotateCcw,
    ShieldAlert,
    HelpCircle,
    MessageSquare,
    MessageCircle
} from 'lucide-react';

const CATEGORIES = [
    {
        id: 'shipping',
        title: 'Shipping',
        desc: 'Track orders & delivery info',
        icon: <Truck size={24} className="text-blue-500" />,
        bgColor: 'bg-blue-50'
    },
    {
        id: 'refunds',
        title: 'Refunds',
        desc: 'Returns & refund policies',
        icon: <RotateCcw size={24} className="text-orange-500" />,
        bgColor: 'bg-orange-50'
    },
    {
        id: 'technical',
        title: 'Technical Issues',
        desc: 'Account & site problems',
        icon: <ShieldAlert size={24} className="text-purple-500" />,
        bgColor: 'bg-purple-50'
    },
    {
        id: 'general',
        title: 'General Inquiry',
        desc: 'Other questions & help',
        icon: <HelpCircle size={24} className="text-[#2D6A4F]" />,
        bgColor: 'bg-[#E7F3EF]'
    }
];

const MOCK_TICKETS = [
    {
        id: '#TCK-2940',
        subject: 'Late delivery for Order #7652',
        msg: 'Message from Sarah Jenkins',
        category: 'Shipping',
        status: 'Open',
        updated: '2 hours ago',
        icon: <Truck size={14} />
    },
    {
        id: '#TCK-2939',
        subject: 'Refund Request - Damaged Item',
        msg: 'Message from Michael K.',
        category: 'Refunds',
        status: 'In Progress',
        updated: '5 hours ago',
        icon: <RotateCcw size={14} />
    },
    {
        id: '#TCK-2938',
        subject: 'Cannot access account settings',
        msg: 'Message from Emma Watson',
        category: 'Technical',
        status: 'Closed',
        updated: '1 day ago',
        icon: <ShieldAlert size={14} />
    },
    {
        id: '#TCK-2937',
        subject: 'Product specifications inquiry',
        msg: 'Message from James Rodriguez',
        category: 'General',
        status: 'Closed',
        updated: '2 days ago',
        icon: <HelpCircle size={14} />
    }
];

const StatusPill = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
        'Open': 'bg-[#E7F3EF] text-[#2D6A4F]',
        'In Progress': 'bg-[#FFF4E5] text-[#F59E0B]',
        'Closed': 'bg-gray-800 text-white'
    };

    return (
        <span className={`px-3 py-1.5 rounded-full text-[10px] font-black w-fit uppercase tracking-wider ${styles[status]}`}>
            {status}
        </span>
    );
};

export default function CustomerSupportPage() {
    const [search, setSearch] = useState('');

    return (
        <div className="space-y-10">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-black text-[#112F28] tracking-tight">Customer Support</h2>
                    <p className="text-sm text-gray-400 font-medium">Manage support tickets and browse common help topics.</p>
                </div>

                <button className="flex items-center gap-2 px-6 py-2.5 bg-[#2D6A4F] text-white rounded-xl text-sm font-black shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all">
                    <Plus size={18} />
                    Open New Ticket
                </button>
            </div>

            {/* Hero Search Section */}
            <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-8">
                <h3 className="text-2xl font-black text-[#112F28]">How can we help you today?</h3>

                <div className="relative w-full max-w-2xl group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-hover:text-[#2D6A4F] transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search our knowledge base..."
                        className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-full text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all font-medium shadow-inner"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    {CATEGORIES.map((cat) => (
                        <div key={cat.id} className="bg-white border border-gray-100 p-6 rounded-[2rem] hover:shadow-md transition-all cursor-pointer group text-left">
                            <div className={`w-12 h-12 ${cat.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                {cat.icon}
                            </div>
                            <h4 className="text-sm font-black text-[#112F28] mb-1">{cat.title}</h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{cat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Support Tickets Section */}
            <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                    <h3 className="text-xl font-black text-[#112F28]">Recent Support Tickets</h3>
                    <button className="text-sm font-black text-[#2D6A4F] hover:underline flex items-center gap-1">
                        View All <ChevronRight size={16} />
                    </button>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left bg-gray-50/50 border-b border-gray-50">
                                    <th className="py-6 pl-8 w-12">
                                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]" />
                                    </th>
                                    <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Ticket ID</th>
                                    <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Subject</th>
                                    <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Category</th>
                                    <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4 text-center">Status</th>
                                    <th className="py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4">Last Updated</th>
                                    <th className="py-6 text-right pr-8">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {MOCK_TICKETS.map((ticket, i) => (
                                    <tr key={ticket.id} className="group hover:bg-[#F8F9FA] transition-all cursor-default">
                                        <td className="py-6 pl-8">
                                            <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]" />
                                        </td>
                                        <td className="py-6 px-4 text-sm font-black text-[#2D6A4F]">{ticket.id}</td>
                                        <td className="py-6 px-4 max-w-sm">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-[#112F28] group-hover:text-[#2D6A4F] transition-colors">{ticket.subject}</span>
                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{ticket.msg}</span>
                                            </div>
                                        </td>
                                        <td className="py-6 px-4">
                                            <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase">
                                                <span className="p-1.5 bg-gray-100 rounded-lg text-gray-400">{ticket.icon}</span>
                                                {ticket.category}
                                            </div>
                                        </td>
                                        <td className="py-6 px-4 text-center">
                                            <div className="flex justify-center">
                                                <StatusPill status={ticket.status} />
                                            </div>
                                        </td>
                                        <td className="py-6 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">{ticket.updated}</td>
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

                    <div className="p-8 bg-gray-50/30 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Showing 1-4 of 15 tickets</p>
                        <div className="flex items-center gap-2">
                            <PaginationButton active label="1" />
                            <PaginationButton label="2" />
                            <div className="w-10 h-10 flex items-center justify-center text-gray-300">
                                <ChevronRight size={16} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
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
