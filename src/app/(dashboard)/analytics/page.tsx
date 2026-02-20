'use client';

import React from 'react';
import {
    ArrowUpRight,
    ArrowDownRight,
    Download,
    ChevronDown,
    MoreVertical,
    Star
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

// Revenue Chart Component
const RevenueChart = () => {
    const data = {
        labels: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
        datasets: [
            {
                label: 'Current',
                data: [35000, 22000, 42000, 38000, 48000, 32000, 28000],
                backgroundColor: '#2D6A4F',
                borderRadius: 8,
                barThickness: 20,
            },
            {
                label: 'Previous',
                data: [25000, 28000, 32000, 30000, 35000, 25000, 22000],
                backgroundColor: '#E9ECEF',
                borderRadius: 8,
                barThickness: 20,
            }
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'top' as const,
                align: 'end' as const,
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle',
                    font: {
                        size: 10,
                        weight: 'bold' as const
                    }
                }
            },
            tooltip: {
                backgroundColor: '#112F28',
                padding: 12,
                titleFont: { size: 14, weight: 'bold' as const },
                bodyFont: { size: 12 },
                cornerRadius: 8,
                displayColors: false
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: {
                    font: { size: 10, weight: 'bold' as const },
                    color: '#ADB5BD'
                }
            },
            y: {
                grid: {
                    color: '#F1F3F5',
                    drawTicks: false
                },
                border: { dash: [4, 4], display: false },
                ticks: {
                    font: { size: 10, weight: 'bold' as const },
                    color: '#ADB5BD',
                    callback: (value: any) => '$' + value / 1000 + 'k'
                }
            }
        }
    };

    return (
        <div className="h-[350px] w-full mt-6">
            <Bar data={data} options={options} />
        </div>
    );
};

export default function AnalyticsPage() {
    return (
        <div className="space-y-8">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-black text-[#112F28] tracking-tight">Analytics Overview</h2>
                    <p className="text-sm text-gray-400 font-medium">Track your store performance and sales growth.</p>
                </div>

                <div className="flex items-center gap-3">
                    <FilterSelect label="All Categories" />
                    <FilterSelect label="Last 30 Days" />
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-[#2D6A4F] text-white rounded-xl text-sm font-black shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all">
                        <Download size={18} />
                        Export
                    </button>
                </div>
            </div>

            {/* KPI Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard title="Total Revenue" value="$124,500.00" trend="+12.5%" positive={true} />
                <KPICard title="Total Orders" value="1,452" trend="+8.2%" positive={true} />
                <KPICard title="Conversion Rate" value="3.24%" trend="-2.4%" positive={false} />
                <KPICard title="Avg. Order Value" value="$85.40" trend="+5.1%" positive={true} />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-8">
                {/* Revenue Chart */}
                <div className="col-span-12 lg:col-span-8">
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 min-h-[500px]">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-xl font-black text-[#112F28]">Revenue over Time</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[10px] font-black text-[#2D6A4F] uppercase tracking-widest">PERFORMANCE DATA</span>
                                </div>
                            </div>
                            <button className="p-2.5 text-gray-300 hover:text-[#112F28] hover:bg-gray-50 rounded-xl transition-all">
                                <MoreVertical size={20} />
                            </button>
                        </div>
                        <RevenueChart />
                    </div>
                </div>

                {/* Regional Sales */}
                <div className="col-span-12 lg:col-span-4">
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 h-full flex flex-col">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-xl font-black text-[#112F28]">Sales by Region</h3>
                                <p className="text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase">GLOBAL PERFORMANCE</p>
                            </div>
                            <button className="p-2 text-gray-400 hover:text-[#112F28] transition-colors">
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        <div className="space-y-8 flex-1">
                            <RegionItem label="North America" percent={45} value="$56,025" color="bg-[#2D6A4F]" />
                            <RegionItem label="Europe" percent={28} value="$34,860" color="bg-[#40916C]" />
                            <RegionItem label="Asia Pacific" percent={18} value="$22,410" color="bg-[#52B788]" />
                            <RegionItem label="South America" percent={9} value="$11,205" color="bg-[#74C69D]" />
                        </div>

                        <button className="w-full mt-10 py-4 px-6 border border-gray-100 rounded-2xl text-xs font-black text-[#2D6A4F] hover:bg-[#E7F3EF] hover:border-[#2D6A4F]/20 transition-all flex items-center justify-center gap-2">
                            View Global Map
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Grid: Top Products and Feedback */}
            <div className="grid grid-cols-12 gap-8">
                {/* Top Products */}
                <div className="col-span-12 lg:col-span-7">
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-black text-[#112F28]">Top Products</h3>
                            <button className="text-sm font-black text-[#2D6A4F] hover:underline">View All</button>
                        </div>
                        <div className="space-y-6">
                            <ProductAnalyticsItem
                                name="Premium Wireless Headphones"
                                amount="$12,450"
                                trend="+15.2%"
                                positive={true}
                            />
                            <ProductAnalyticsItem
                                name="Smart Watch Series 7"
                                amount="$8,560"
                                trend="+8.4%"
                                positive={true}
                            />
                            <ProductAnalyticsItem
                                name="Leather Laptop Sleeve"
                                amount="$4,230"
                                trend="-2.1%"
                                positive={false}
                            />
                        </div>
                    </div>
                </div>

                {/* Customer Feedback */}
                <div className="col-span-12 lg:col-span-5">
                    <div className="bg-[#112F28] rounded-[2.5rem] p-10 shadow-xl text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#2D6A4F] rounded-full blur-3xl opacity-20 -mr-10 -mt-10" />

                        <h3 className="text-xl font-black mb-8 relative z-10">Customer Feedback</h3>

                        <div className="space-y-6 relative z-10">
                            <FeedbackItem
                                name="Miquella Strife"
                                rating={5}
                                text="The interface is incredibly intuitive. Managing my store has never been easier!"
                            />
                            <FeedbackItem
                                name="Alex Johnson"
                                rating={4}
                                text="Great analytics tool. The real-time updates are a game changer for my business."
                            />
                        </div>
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

function KPICard({ title, value, trend, positive }: { title: string, value: string, trend: string, positive: boolean }) {
    return (
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 group hover:shadow-md transition-all">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{title}</p>
            <div className="flex items-end justify-between">
                <h4 className="text-2xl font-black text-[#112F28] leading-none">{value}</h4>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-black ${positive ? 'bg-[#E7F3EF] text-[#2D6A4F]' : 'bg-rose-50 text-rose-500'
                    }`}>
                    {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {trend}
                </div>
            </div>
        </div>
    );
}

function RegionItem({ label, percent, value, color }: { label: string, percent: number, value: string, color: string }) {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-[#495057]">{label}</span>
                <span className="text-[#112F28]">{value}</span>
            </div>
            <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                <div
                    className={`h-full ${color} rounded-full transition-all duration-1000`}
                    style={{ width: `${percent}%` }}
                />
            </div>
            <div className="flex justify-end">
                <span className="text-[10px] font-black text-gray-400 tracking-widest">{percent}%</span>
            </div>
        </div>
    );
}

function ProductAnalyticsItem({ name, amount, trend, positive }: { name: string, amount: string, trend: string, positive: boolean }) {
    return (
        <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#F1F3F5] rounded-xl flex items-center justify-center">
                    <div className="w-5 h-5 bg-[#2D6A4F] rounded-md opacity-20" />
                </div>
                <span className="text-sm font-black text-[#112F28]">{name}</span>
            </div>
            <div className="text-right">
                <p className="text-sm font-black text-[#112F28]">{amount}</p>
                <p className={`text-[10px] font-black ${positive ? 'text-[#2D6A4F]' : 'text-rose-500'}`}>{trend}</p>
            </div>
        </div>
    );
}

function FeedbackItem({ name, rating, text }: { name: string, rating: number, text: string }) {
    return (
        <div className="p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:bg-white/10 transition-all group">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-black text-[10px]">
                        {name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="text-sm font-bold">{name}</span>
                </div>
                <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            size={12}
                            className={i < rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-white/20'}
                        />
                    ))}
                </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-medium italic">"{text}"</p>
        </div>
    );
}
