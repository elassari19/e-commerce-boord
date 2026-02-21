'use client';

import React from 'react';
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    BarChart3,
    MessageSquare,
    Settings,
    HelpCircle,
    LogOut,
    Search,
    Bell,
    Mail,
    ChevronDown,
    ShoppingBasket
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const NavItem = ({ icon, label, href, badge }: { icon: React.ReactNode, label: string, href: string, badge?: string }) => {
    const pathname = usePathname();
    const active = pathname === href;

    return (
        <Link href={href} className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group ${active ? 'bg-[#E7F3EF] text-[#2D6A4F] shadow-sm' : 'text-[#6C757D] hover:text-[#2D6A4F] hover:bg-white'
            }`}>
            <div className="flex items-center gap-3">
                <div className={active ? 'text-[#2D6A4F]' : 'text-[#ADB5BD] group-hover:text-[#2D6A4F] transition-colors'}>
                    {icon}
                </div>
                <span className="text-sm font-semibold">{label}</span>
            </div>
            {badge && (
                <span className="bg-[#2D6A4F] text-white text-[10px] px-1.5 py-0.5 rounded-md font-bold">{badge}</span>
            )}
            {active && (
                <div className="w-1.5 h-1.5 bg-[#2D6A4F] rounded-full" />
            )}
        </Link>
    );
};

const HeaderIconButton = ({ icon, active }: { icon: React.ReactNode, active?: boolean }) => (
    <div className="relative p-2.5 bg-[#F8F9FA] text-[#6C757D] rounded-xl hover:bg-[#E9ECEF] hover:text-[#2D6A4F] transition-all cursor-pointer">
        {icon}
        {active && (
            <div className="absolute top-2 right-2 w-2 h-2 bg-[#F59E0B] rounded-full border-2 border-[#F8F9FA]" />
        )}
    </div>
);

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#F1F3F5] font-sans selection:bg-[#2D6A4F]/20">
            {/* Sidebar */}
            <aside className="w-64 bg-[#F8F9FA] text-[#495057] flex flex-col h-screen fixed left-0 top-0 border-r border-gray-100 overflow-y-auto z-20">
                <div className="p-6 flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-[#2D6A4F] rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-full opacity-80" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-[#112F28]">Visualboord</span>
                </div>

                <div className="px-4 mb-6">
                    <div className="bg-white border border-gray-100 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#E9ECEF] rounded-md flex items-center justify-center font-bold text-xs text-[#2D6A4F]">BV</div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-[#212529]">Barudak visual</span>
                                <span className="text-[10px] text-gray-400">Workspace</span>
                            </div>
                        </div>
                        <ChevronDown size={14} className="text-gray-400" />
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-6">
                    <div>
                        <h3 className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-4 ml-2">General</h3>
                        <div className="space-y-1">
                            <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" href="/dashboard" />
                            <NavItem icon={<ShoppingBag size={18} />} label="Orders" href="/orders" />
                            <NavItem icon={<Package size={18} />} label="Products" href="/products" />
                            <NavItem icon={<BarChart3 size={18} />} label="Analytics" href="/analytics" />
                            <NavItem icon={<MessageSquare size={18} />} label="Messages" href="/messages" badge="4" />
                        </div>
                    </div>

                    <div>
                        <h3 className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-4 ml-2">Help & Settings</h3>
                        <div className="space-y-1">
                            <NavItem icon={<Settings size={18} />} label="Settings" href="/settings" />
                            <NavItem icon={<HelpCircle size={18} />} label="Customer support" href="/help" badge="5" />
                            <NavItem icon={<LogOut size={18} />} label="Log Out" href="/logout" />
                        </div>
                    </div>
                </nav>

                <div className="p-4">
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 relative overflow-hidden group shadow-sm">
                        <div className="bg-[#E7F3EF] w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                            <ShoppingBasket size={20} className="text-[#2D6A4F]" />
                        </div>
                        <h4 className="text-sm font-bold text-[#112F28] mb-1">Upgrade your plan</h4>
                        <p className="text-[10px] text-gray-400 mb-4 font-medium">You're now using Free plan. Upgrade to unlock all features.</p>
                        <button className="w-full bg-[#2D6A4F] text-white py-2 rounded-xl text-xs font-bold hover:bg-[#1A3C34] transition-colors">
                            Upgrade Plan
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-col min-h-screen">
                {/* Header */}
                <header className="flex items-center justify-between px-8 py-6 bg-white border-b border-gray-100 sticky top-0 z-10 ml-64">
                    <div>
                        <h1 className="text-xl font-bold text-[#112F28]">Good Morning,</h1>
                        <p className="text-2xl font-black text-[#112F28]">Fadhilah rizky husaini</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <HeaderIconButton icon={<Search size={20} />} />
                            <HeaderIconButton icon={<Bell size={20} />} active />
                            <HeaderIconButton icon={<Mail size={20} />} />
                        </div>
                        <div className="h-8 w-[1px] bg-gray-100 mx-2" />
                        <div className="flex items-center gap-3 cursor-pointer group">
                            <div className="text-right">
                                <p className="text-sm font-bold text-[#112F28] group-hover:text-[#2D6A4F] transition-colors">Miquella stiffe</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Super Administrator</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#F1F3F5] border border-gray-100 flex items-center justify-center text-[#2D6A4F] font-black transition-transform group-hover:scale-105 shadow-sm">
                                MS
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="ml-64 p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}
