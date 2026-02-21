'use client';

import React, { useState, useEffect } from 'react';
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
    XCircle,
    X,
    Plus,
    Trash2,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

type Order = {
    id: string;
    customer: {
        name: string;
        email: string;
        avatar: string;
    };
    date: string;
    payment: {
        method: string;
        last4: string;
    };
    status: string;
    amount: string;
};

type Customer = {
    id: string;
    name: string;
    email: string;
    phone: string;
};

type Product = {
    id: string;
    name: string;
    sku: string;
    price: number;
    stock: number;
};

type OrderItem = {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
};

type Pagination = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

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

const STATUS_OPTIONS = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersPage() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 10, total: 0, totalPages: 0 });
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [exporting, setExporting] = useState(false);

    // Filter dropdown state
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showDateDropdown, setShowDateDropdown] = useState(false);

    // Create order form state
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
    const [paymentMethod, setPaymentMethod] = useState('Visa');
    const [paymentLast4, setPaymentLast4] = useState('');
    const [orderStatus, setOrderStatus] = useState('Pending');
    const [creating, setCreating] = useState(false);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (statusFilter !== 'All') params.set('status', statusFilter);
            if (dateFrom) params.set('dateFrom', dateFrom);
            if (dateTo) params.set('dateTo', dateTo);
            params.set('page', pagination.page.toString());
            params.set('limit', pagination.limit.toString());
            
            const response = await fetch(`/api/orders?${params}`);
            const data = await response.json();
            
            if (data.orders) {
                setOrders(data.orders);
                setPagination(data.pagination);
            }
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const debounce = setTimeout(fetchOrders, 300);
        return () => clearTimeout(debounce);
    }, [search, statusFilter, dateFrom, dateTo, pagination.page]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= pagination.totalPages) {
            setPagination({ ...pagination, page: newPage });
        }
    };

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const { page, totalPages } = pagination;
        
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            if (page <= 3) {
                pages.push(1, 2, 3, 4, '...', totalPages);
            } else if (page >= totalPages - 2) {
                pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(1, '...', page - 1, page, page + 1, '...', totalPages);
            }
        }
        return pages;
    };

    const handleExport = async () => {
        setExporting(true);
        try {
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (statusFilter !== 'All') params.set('status', statusFilter);
            if (dateFrom) params.set('dateFrom', dateFrom);
            if (dateTo) params.set('dateTo', dateTo);
            params.set('export', 'csv');
            
            const response = await fetch(`/api/orders?${params}`);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'orders.csv';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Failed to export orders:', error);
        } finally {
            setExporting(false);
        }
    };

    const openCreateModal = async () => {
        setShowCreateModal(true);
        try {
            const [customersRes, productsRes] = await Promise.all([
                fetch('/api/customers'),
                fetch('/api/products')
            ]);
            const customersData = await customersRes.json();
            const productsData = await productsRes.json();
            setCustomers(customersData.customers);
            setProducts(productsData.products);
        } catch (error) {
            console.error('Failed to fetch form data:', error);
        }
    };

    const addProduct = (product: Product) => {
        const existing = orderItems.find(item => item.productId === product.id);
        if (existing) {
            setOrderItems(orderItems.map(item => 
                item.productId === product.id 
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setOrderItems([...orderItems, {
                productId: product.id,
                productName: product.name,
                quantity: 1,
                price: product.price
            }]);
        }
    };

    const removeProduct = (productId: string) => {
        setOrderItems(orderItems.filter(item => item.productId !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeProduct(productId);
        } else {
            setOrderItems(orderItems.map(item => 
                item.productId === productId ? { ...item, quantity } : item
            ));
        }
    };

    const calculateTotal = () => {
        return orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    };

    const handleCreateOrder = async () => {
        if (!selectedCustomer || orderItems.length === 0) {
            alert('Please select a customer and add at least one product');
            return;
        }

        setCreating(true);
        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerId: selectedCustomer,
                    products: orderItems,
                    paymentMethod,
                    paymentLast4,
                    status: orderStatus
                })
            });

            if (response.ok) {
                setShowCreateModal(false);
                setSelectedCustomer('');
                setOrderItems([]);
                setPaymentLast4('');
                fetchOrders();
            } else {
                alert('Failed to create order');
            }
        } catch (error) {
            console.error('Failed to create order:', error);
            alert('Failed to create order');
        } finally {
            setCreating(false);
        }
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('All');
        setDateFrom('');
        setDateTo('');
        setPagination({ ...pagination, page: 1 });
    };

    return (
        <div className="space-y-8">
            {/* Header Info */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black text-[#112F28] tracking-tight">Orders Management</h2>
                    <p className="text-sm text-gray-400 font-medium">Manage and track your customer orders and transactions.</p>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={handleExport}
                        disabled={exporting}
                        className="bg-white border border-gray-100 text-[#112F28] px-6 py-2.5 rounded-xl text-sm font-black transition-all shadow-sm flex items-center gap-2 hover:bg-gray-50 disabled:opacity-50"
                    >
                        {exporting ? 'Exporting...' : 'Export Data'} <ChevronDown size={16} />
                    </button>
                    <button 
                        onClick={openCreateModal}
                        className="bg-[#2D6A4F] text-white px-6 py-2.5 rounded-xl text-sm font-black transition-all shadow-lg hover:bg-[#1A3C34] flex items-center gap-2"
                    >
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
                        onChange={(e) => { setSearch(e.target.value); setPagination({ ...pagination, page: 1 }); }}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all font-medium"
                    />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    {/* Status Filter */}
                    <div className="relative">
                        <button 
                            onClick={() => { setShowStatusDropdown(!showStatusDropdown); setShowDateDropdown(false); }}
                            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-50 rounded-2xl text-xs font-black text-[#112F28] hover:bg-gray-50 hover:border-gray-100 transition-all shadow-sm w-full md:w-auto"
                        >
                            <Filter size={18} />
                            {statusFilter === 'All' ? 'All Status' : statusFilter}
                            <ChevronDown size={14} className={`ml-2 text-gray-400 transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} />
                        </button>
                        {showStatusDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 z-50">
                                {STATUS_OPTIONS.map(status => (
                                    <button
                                        key={status}
                                        onClick={() => { setStatusFilter(status); setShowStatusDropdown(false); setPagination({ ...pagination, page: 1 }); }}
                                        className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-gray-50 ${statusFilter === status ? 'bg-[#E7F3EF] text-[#2D6A4F]' : 'text-[#112F28]'}`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Date Filter */}
                    <div className="relative">
                        <button 
                            onClick={() => { setShowDateDropdown(!showDateDropdown); setShowStatusDropdown(false); }}
                            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-50 rounded-2xl text-xs font-black text-[#112F28] hover:bg-gray-50 hover:border-gray-100 transition-all shadow-sm w-full md:w-auto"
                        >
                            <Calendar size={18} />
                            {dateFrom || dateTo ? 'Date Set' : 'Select Date'}
                            <ChevronDown size={14} className={`ml-2 text-gray-400 transition-transform ${showDateDropdown ? 'rotate-180' : ''}`} />
                        </button>
                        {showDateDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-gray-100 p-4 z-50">
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-xs font-black text-gray-400 uppercase">From</label>
                                        <input
                                            type="date"
                                            value={dateFrom}
                                            onChange={(e) => { setDateFrom(e.target.value); setPagination({ ...pagination, page: 1 }); }}
                                            className="w-full mt-1 px-3 py-2 bg-gray-50 border-none rounded-xl text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-black text-gray-400 uppercase">To</label>
                                        <input
                                            type="date"
                                            value={dateTo}
                                            onChange={(e) => { setDateTo(e.target.value); setPagination({ ...pagination, page: 1 }); }}
                                            className="w-full mt-1 px-3 py-2 bg-gray-50 border-none rounded-xl text-sm"
                                        />
                                    </div>
                                    {(dateFrom || dateTo) && (
                                        <button
                                            onClick={clearFilters}
                                            className="w-full text-center text-xs font-black text-red-500 hover:underline"
                                        >
                                            Clear Filters
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D6A4F]"></div>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <p className="text-gray-400 font-medium">No orders found</p>
                        {(search || statusFilter !== 'All' || dateFrom || dateTo) && (
                            <button onClick={clearFilters} className="mt-2 text-sm font-black text-[#2D6A4F] hover:underline">
                                Clear filters
                            </button>
                        )}
                    </div>
                ) : (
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
                                {orders.map((order, i) => (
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
                )}

                {/* Pagination */}
                {pagination.totalPages > 0 && (
                    <div className="p-8 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                            Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} entries
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handlePageChange(pagination.page - 1)}
                                disabled={pagination.page === 1}
                                className="w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black bg-white border border-gray-100 text-[#6C757D] hover:border-[#2D6A4F] hover:text-[#2D6A4F] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            {getPageNumbers().map((p, i) => (
                                typeof p === 'number' ? (
                                    <button
                                        key={i}
                                        onClick={() => handlePageChange(p)}
                                        className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black transition-all ${p === pagination.page ? 'bg-[#2D6A4F] text-white shadow-lg' : 'bg-white border border-gray-100 text-[#6C757D] hover:border-[#2D6A4F] hover:text-[#2D6A4F]'}`}
                                    >
                                        {p}
                                    </button>
                                ) : (
                                    <span key={i} className="w-9 h-9 flex items-center justify-center text-xs font-black text-gray-400">...</span>
                                )
                            ))}
                            <button
                                onClick={() => handlePageChange(pagination.page + 1)}
                                disabled={pagination.page === pagination.totalPages}
                                className="w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black bg-white border border-gray-100 text-[#6C757D] hover:border-[#2D6A4F] hover:text-[#2D6A4F] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Create Order Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-6 border-b border-gray-100">
                            <h3 className="text-xl font-black text-[#112F28]">Create New Order</h3>
                            <button 
                                onClick={() => setShowCreateModal(false)}
                                className="p-2 text-gray-400 hover:text-[#112F28] hover:bg-gray-100 rounded-xl transition-all"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        
                        <div className="p-6 space-y-6">
                            {/* Customer Selection */}
                            <div>
                                <label className="block text-sm font-black text-[#112F28] mb-2">Customer</label>
                                <select
                                    value={selectedCustomer}
                                    onChange={(e) => setSelectedCustomer(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none font-medium"
                                >
                                    <option value="">Select a customer</option>
                                    {customers.map(customer => (
                                        <option key={customer.id} value={customer.id}>
                                            {customer.name} - {customer.email}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Products Selection */}
                            <div>
                                <label className="block text-sm font-black text-[#112F28] mb-2">Add Products</label>
                                <div className="grid grid-cols-2 gap-2 mb-3">
                                    {products.map(product => (
                                        <button
                                            key={product.id}
                                            onClick={() => addProduct(product)}
                                            className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-[#E7F3EF] rounded-xl text-left transition-all"
                                        >
                                            <Plus size={16} className="text-[#2D6A4F]" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-black text-[#112F28] truncate">{product.name}</p>
                                                <p className="text-[10px] text-gray-400">${product.price.toFixed(2)} • {product.stock} stock</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Order Items */}
                            {orderItems.length > 0 && (
                                <div>
                                    <label className="block text-sm font-black text-[#112F28] mb-2">Order Items</label>
                                    <div className="space-y-2">
                                        {orderItems.map(item => (
                                            <div key={item.productId} className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-2xl">
                                                <div className="flex-1">
                                                    <p className="text-sm font-black text-[#112F28]">{item.productName}</p>
                                                    <p className="text-xs text-gray-400">${item.price.toFixed(2)} each</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                                        className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-[#112F28] hover:bg-gray-100"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="w-8 text-center font-black text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                                        className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-[#112F28] hover:bg-gray-100"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <div className="text-right w-20">
                                                    <p className="text-sm font-black text-[#112F28]">${(item.price * item.quantity).toFixed(2)}</p>
                                                </div>
                                                <button
                                                    onClick={() => removeProduct(item.productId)}
                                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        ))}
                                        <div className="flex justify-between px-4 py-3 bg-[#E7F3EF] rounded-2xl">
                                            <span className="text-sm font-black text-[#112F28]">Total</span>
                                            <span className="text-lg font-black text-[#2D6A4F]">${calculateTotal().toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Payment Details */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-black text-[#112F28] mb-2">Payment Method</label>
                                    <select
                                        value={paymentMethod}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none font-medium"
                                    >
                                        <option value="Visa">Visa</option>
                                        <option value="Mastercard">Mastercard</option>
                                        <option value="PayPal">PayPal</option>
                                        <option value="Apple Pay">Apple Pay</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-black text-[#112F28] mb-2">Card Last 4 (optional)</label>
                                    <input
                                        type="text"
                                        value={paymentLast4}
                                        onChange={(e) => setPaymentLast4(e.target.value.slice(0, 4))}
                                        placeholder="1234"
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none font-medium"
                                    />
                                </div>
                            </div>

                            {/* Status */}
                            <div>
                                <label className="block text-sm font-black text-[#112F28] mb-2">Order Status</label>
                                <select
                                    value={orderStatus}
                                    onChange={(e) => setOrderStatus(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none font-medium"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3 p-6 border-t border-gray-100">
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="flex-1 px-6 py-3 bg-gray-100 text-[#112F28] rounded-2xl text-sm font-black transition-all hover:bg-gray-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateOrder}
                                disabled={creating || !selectedCustomer || orderItems.length === 0}
                                className="flex-1 px-6 py-3 bg-[#2D6A4F] text-white rounded-2xl text-sm font-black transition-all hover:bg-[#1A3C34] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {creating ? 'Creating...' : 'Create Order'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
