'use client';

import React, { useEffect, useState } from 'react';
import {
    ArrowUpRight,
    ArrowDownRight,
    MoreHorizontal,
    ChevronDown,
    Globe
} from 'lucide-react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

interface DashboardData {
    totalRevenue: number;
    totalOrders: number;
    totalProducts: number;
    trendPercent: string;
    topProducts: {
        name: string;
        sku: string;
        stock: number;
        price: number;
        totalSold: number;
        earnings: number;
    }[];
    categories: {
        name: string;
        sales: number;
        percent: string;
    }[];
}

const SalesFunnelChart = () => {
    const data = {
        labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
        datasets: [
            {
                fill: true,
                label: 'Sessions',
                data: [4000, 4500, 4200, 5000, 4800, 5500, 5200],
                borderColor: '#2D6A4F',
                backgroundColor: 'rgba(45, 106, 79, 0.1)',
                tension: 0.4,
                pointRadius: 0,
            },
            {
                fill: true,
                label: 'Checkout',
                data: [2000, 2200, 2100, 2500, 2400, 2800, 2600],
                borderColor: '#F59E0B',
                backgroundColor: 'rgba(245, 158, 11, 0.05)',
                tension: 0.4,
                pointRadius: 0,
            }
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
        },
        scales: {
            x: { display: false },
            y: { display: false }
        }
    } as const;

    return (
        <div className="h-40 w-full mt-4">
            <Line data={data} options={options} />
        </div>
    );
};

const CategoriesGaugeChart = ({ categories, totalSales }: { categories: DashboardData['categories'], totalSales: number }) => {
    const chartData = {
        labels: categories.map(c => c.name),
        datasets: [
            {
                data: categories.map(c => parseFloat(c.percent)),
                backgroundColor: ['#2D6A4F', '#F59E0B', '#112F28', '#40916C', '#52B788'],
                borderWidth: 0,
                circumference: 180,
                rotation: 270,
                cutout: '82%',
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
        }
    } as const;

    return (
        <div className="h-48 w-full relative pt-8">
            <Doughnut data={chartData} options={options} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-16">
                <span className="text-3xl font-black text-[#112F28]">${totalSales.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Total Sales</span>
            </div>
        </div>
    );
};

export default function Dashboard() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/dashboard')
            .then(res => res.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to fetch dashboard data:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D6A4F]"></div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <p className="text-gray-400">Failed to load dashboard data</p>
            </div>
        );
    }
    console.log('data', data);

    const totalCategorySales = data.categories.reduce((sum, cat) => sum + cat.sales, 0);
    const isPositiveTrend = parseFloat(data.trendPercent) >= 0;

    return (
        <div className="space-y-8">
            {/* Top Grid: Hero and Stats */}
            <div className="grid grid-cols-12 gap-8">
                {/* Hero Performance Banner */}
                <div className="col-span-12 lg:col-span-8">
                    <div className="bg-[#112F28] rounded-[2.5rem] p-10 text-white relative overflow-hidden flex min-h-[280px] shadow-xl">
                        {/* Abstract background elements */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2D6A4F] rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/4" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2D6A4F] rounded-full blur-[100px] opacity-10 translate-y-1/2 -translate-x-1/4" />

                        <div className="flex-1 relative z-10 flex flex-col justify-center">
                            <div className="flex items-center gap-2 mb-6">
                                <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border border-white/10">PERFORMANCE</span>
                                <div className={`flex items-center gap-1 text-[#2D6A4F] font-bold text-xs bg-white/10 px-2 py-1 rounded-full border border-white/10`}>
                                    {isPositiveTrend ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {isPositiveTrend ? '+' : ''}{data.trendPercent}%
                                </div>
                            </div>
                            <h2 className="text-4xl font-black mb-4 leading-tight tracking-tight">Here's happening in your<br />sales last weeks</h2>
                            <p className="text-gray-300 text-sm mb-8 max-w-md font-medium">
                                <span className="font-black text-white">${data.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })} Sales profit.</span> {data.totalProducts} products are sellings and it's increasing from last weeks.
                            </p>
                            <button className="w-fit bg-[#2D6A4F] hover:bg-[#3E8E68] text-white px-8 py-3.5 rounded-2xl text-sm font-black transition-all shadow-lg active:scale-95 flex items-center gap-2">
                                View report <ChevronDown size={16} />
                            </button>
                        </div>

                        <div className="hidden xl:flex relative w-80 items-center justify-end">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-150 group-hover:scale-175 transition-transform duration-700" />
                                <div className="relative z-10 w-64 h-64 bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/20 shadow-2xl flex items-center justify-center -rotate-6 group-hover:rotate-0 transition-transform duration-500 overflow-hidden">
                                    <div className="p-8 space-y-4 w-full">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                                <Globe className="text-white opacity-80" size={24} />
                                            </div>
                                            <div>
                                                <div className="w-24 h-2 bg-white/20 rounded-full mb-1" />
                                                <div className="w-16 h-2 bg-white/10 rounded-full" />
                                            </div>
                                        </div>
                                        <div className="h-[100px] w-full bg-white/5 rounded-2xl flex items-end p-4 border border-white/5">
                                            {[40, 70, 45, 90, 65].map((h, i) => (
                                                <div key={i} className="flex-1 px-1">
                                                    <div className="bg-[#2D6A4F] rounded-t-lg w-full transition-all duration-1000" style={{ height: `${h}%` }} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#F59E0B] rounded-full blur-3xl opacity-20" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sales Funnel */}
                <div className="col-span-12 lg:col-span-4">
                    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 h-full flex flex-col">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="font-black text-xl text-[#112F28]">Sales funnel</h3>
                                <p className="text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase">CONVERSION TRACKING</p>
                            </div>
                            <div className="p-2.5 bg-[#F8F9FA] text-[#6C757D] rounded-xl hover:bg-[#E9ECEF] transition-all cursor-pointer">
                                <MoreHorizontal size={18} />
                            </div>
                        </div>

                        <div className="space-y-4 mb-auto">
                            <FunnelItem label="All sessions" value="289.12K" sub="48.5% No action" color="text-[#112F28]" />
                            <FunnelItem label="Product views" value="184.64K" sub="24.9% No cart" color="text-[#2D6A4F]" />
                            <FunnelItem label="Add to cart" value="156.3K" sub="16.7% Abandon" color="text-[#F59E0B]" />
                            <FunnelItem label="Checkout" value="65.8K" sub="19.2% Abandon" color="text-[#3E8E68]" />
                        </div>

                        <SalesFunnelChart />
                    </div>
                </div>
            </div>

            {/* Bottom Grid: Products and Categories */}
            <div className="grid grid-cols-12 gap-8">
                {/* Top Selling Products Table */}
                <div className="col-span-12 lg:col-span-8">
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-2xl font-black text-[#112F28]">Top selling products</h3>
                                <p className="text-sm text-gray-400 font-medium">Detailed performance of your best items</p>
                            </div>
                            <button className="text-sm font-black text-[#2D6A4F] hover:bg-[#E7F3EF] px-4 py-2 rounded-xl transition-all flex items-center gap-2 group">
                                See All <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-left border-b border-gray-50">
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Product</th>
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Stocks</th>
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Price</th>
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Sales</th>
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right pr-2">Earnings</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {data.topProducts.map((product, index) => (
                                        <ProductRow
                                            key={index}
                                            name={product.name}
                                            id={product.sku}
                                            stock={product.stock}
                                            price={`$${product.price.toFixed(2)}`}
                                            sales={product.totalSold}
                                            earnings={`$${product.earnings.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                                            trend={index === 0 ? "+12%" : index === 1 ? "+8%" : "+5%"}
                                            positive={true}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Top Categories and Upcoming Event */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    {/* Top Categories Gauge */}
                    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-black text-xl text-[#112F28]">Top categories</h3>
                                <p className="text-[10px] text-gray-400 font-bold tracking-[0.2em] uppercase">LAST 30 DAYS</p>
                            </div>
                            <div className="p-2.5 bg-[#F8F9FA] text-[#6C757D] rounded-xl hover:bg-[#E9ECEF] transition-all cursor-pointer">
                                <MoreHorizontal size={18} />
                            </div>
                        </div>

                        <CategoriesGaugeChart categories={data.categories} totalSales={totalCategorySales} />

                        <div className="grid grid-cols-1 gap-3 mt-10">
                            {data.categories.map((category, index) => (
                                <CategoryDetail
                                    key={index}
                                    label={category.name}
                                    color={['#2D6A4F', '#F59E0B', '#112F28', '#40916C', '#52B788'][index % 5]}
                                    percent={`${category.percent}%`}
                                    amount={`$${category.sales.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FunnelItem({ label, value, sub, color }: { label: string, value: string, sub: string, color: string }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#F8F9FA] transition-colors cursor-default">
            <div className="space-y-1">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
                <p className={`text-lg font-black ${color}`}>{value}</p>
            </div>
            <div className="text-right">
                <p className="text-[10px] font-bold text-rose-500 opacity-80">{sub}</p>
                <div className="w-16 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-gray-200 w-2/3" />
                </div>
            </div>
        </div>
    );
}

function CategoryDetail({ label, color, percent, amount }: { label: string, color: string, percent: string, amount: string }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#F8F9FA] transition-all group">
            <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-sm font-bold text-[#495057] group-hover:text-[#112F28] transition-colors">{label}</span>
            </div>
            <div className="text-right">
                <p className="text-sm font-black text-[#112F28]">{amount}</p>
                <p className="text-[10px] font-bold text-gray-400">{percent}</p>
            </div>
        </div>
    );
}

function ProductRow({ name, id, stock, price, sales, earnings, trend, positive }: any) {
    return (
        <tr className="group hover:bg-[#F8F9FA] transition-colors">
            <td className="py-6 pl-2">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#F1F3F5] rounded-2xl flex items-center justify-center font-black text-xs text-[#ADB5BD] group-hover:bg-white transition-colors border border-transparent group-hover:border-gray-100 shadow-sm">
                        {name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-black text-[#112F28]">{name}</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{id}</span>
                    </div>
                </div>
            </td>
            <td className="py-6 text-center text-sm font-bold text-[#495057]">{stock}</td>
            <td className="py-6 text-center text-sm font-black text-[#112F28]">{price}</td>
            <td className="py-6 text-center text-sm font-bold text-[#495057]">{sales}</td>
            <td className="py-6 text-right pr-2">
                <div className="flex flex-col items-end">
                    <span className="text-sm font-black text-[#112F28]">{earnings}</span>
                    <div className={`flex items-center text-[10px] font-black ${positive ? 'text-[#2D6A4F]' : 'text-rose-500'}`}>
                        {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {trend}
                    </div>
                </div>
            </td>
        </tr>
    );
}
