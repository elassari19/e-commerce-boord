'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
    MoreVertical,
    ChevronDown,
    Plus,
    Smartphone,
    Watch,
    Shirt,
    Armchair,
    Dumbbell,
    Package,
    X,
    Trash2,
    Pencil,
    Edit3
} from 'lucide-react';
import FilterBar from '@/components/FilterBar';
import Table, { Column } from '@/components/Table';

type Product = {
    id: string;
    sku: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    status: string;
    stockStatus: string;
    category: string;
    image: string | null;
};

const STATUS_OPTIONS = ['All', 'Active', 'Draft', 'Inactive'];
const CATEGORY_OPTIONS = ['All', 'Electronics', 'Fashion', 'Wearables', 'Furniture', 'Sports'];

const getCategoryIcon = (category: string) => {
    const icons: Record<string, React.ReactNode> = {
        'Electronics': <Smartphone size={20} className="text-[#2D6A4F]" />,
        'Wearables': <Watch size={20} className="text-[#2D6A4F]" />,
        'Fashion': <Shirt size={20} className="text-[#2D6A4F]" />,
        'Furniture': <Armchair size={20} className="text-[#2D6A4F]" />,
        'Sports': <Dumbbell size={20} className="text-[#2D6A4F]" />,
        'Uncategorized': <Package size={20} className="text-[#2D6A4F]" />
    };
    return icons[category] || <Package size={20} className="text-[#2D6A4F]" />;
};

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
    const [statusFilter, setStatusFilter] = useState('All');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
    const [checkedRows, setCheckedRows] = useState<string[]>([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [exporting, setExporting] = useState(false);

    // Create product form state
    const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
    const [newProduct, setNewProduct] = useState({
        name: '',
        sku: '',
        description: '',
        price: '',
        stock: '',
        status: 'Active',
        categoryId: ''
    });
    const [creating, setCreating] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
    const [deleting, setDeleting] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (statusFilter !== 'All') params.set('status', statusFilter);
            if (categoryFilter !== 'All') params.set('category', categoryFilter);
            params.set('page', pagination.page.toString());
            params.set('limit', pagination.limit.toString());

            const response = await fetch(`/api/products?${params}`);
            const data = await response.json();

            if (data.products) {
                setProducts(data.products);
                setPagination(data.pagination);
            }
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        setExporting(true);
        try {
            const params = new URLSearchParams();
            if (search) params.set('search', search);
            if (statusFilter !== 'All') params.set('status', statusFilter);
            if (categoryFilter !== 'All') params.set('category', categoryFilter);
            params.set('export', 'csv');
            
            const response = await fetch(`/api/products?${params}`);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'products.csv';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Failed to export products:', error);
        } finally {
            setExporting(false);
        }
    };

    const openCreateModal = async () => {
        setShowCreateModal(true);
        try {
            const response = await fetch('/api/categories');
            const data = await response.json();
            setCategories(data.categories || []);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };

    const handleCreateProduct = async () => {
        if (!newProduct.name || !newProduct.sku || !newProduct.price || !newProduct.stock) {
            alert('Please fill in all required fields');
            return;
        }

        setCreating(true);
        try {
            const response = await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: newProduct.name,
                    sku: newProduct.sku,
                    description: newProduct.description,
                    price: parseFloat(newProduct.price),
                    stock: parseInt(newProduct.stock),
                    status: newProduct.status,
                    categoryId: newProduct.categoryId || null
                })
            });

            if (response.ok) {
                setShowCreateModal(false);
                setNewProduct({ name: '', sku: '', description: '', price: '', stock: '', status: 'Active', categoryId: '' });
                fetchProducts();
            } else {
                alert('Failed to create product');
            }
        } catch (error) {
            console.error('Failed to create product:', error);
            alert('Failed to create product');
        } finally {
            setCreating(false);
        }
    };

    const handleEditProduct = async () => {
        if (!editingProduct) return;
        
        const stockStatus = editingProduct.stock === 0 ? 'Out of Stock' : editingProduct.stock < 10 ? 'Low Stock' : 'In Stock';

        try {
            const response = await fetch('/api/products', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: editingProduct.id,
                    name: editingProduct.name,
                    sku: editingProduct.sku,
                    description: editingProduct.description,
                    price: editingProduct.price,
                    stock: editingProduct.stock,
                    status: editingProduct.status,
                    categoryId: (editingProduct as any).categoryId || null,
                    stockStatus
                })
            });

            if (response.ok) {
                setEditingProduct(null);
                fetchProducts();
            } else {
                alert('Failed to update product');
            }
        } catch (error) {
            console.error('Failed to update product:', error);
            alert('Failed to update product');
        }
    };

    const handleDeleteProduct = async () => {
        if (!deletingProduct) return;

        setDeleting(true);
        try {
            const response = await fetch(`/api/products?id=${deletingProduct.id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                setDeletingProduct(null);
                fetchProducts();
            } else {
                alert('Failed to delete product');
            }
        } catch (error) {
            console.error('Failed to delete product:', error);
            alert('Failed to delete product');
        } finally {
            setDeleting(false);
        }
    };

    const openEditModal = async (product: Product) => {
        setEditingProduct({ ...product });
        if (categories.length === 0) {
            try {
                const response = await fetch('/api/categories');
                const data = await response.json();
                setCategories(data.categories || []);
            } catch (error) {
                console.error('Failed to fetch categories:', error);
            }
        }
    };

    const openDeleteModal = (product: Product) => {
        setDeletingProduct(product);
    };

    const [showActionMenu, setShowActionMenu] = useState<string | null>(null);

    useEffect(() => {
        if (!showActionMenu) return;
        
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (!target.closest('.action-menu')) {
                setShowActionMenu(null);
            }
        };
        
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [showActionMenu]);

    useEffect(() => {
        const debounce = setTimeout(fetchProducts, 300);
        return () => clearTimeout(debounce);
    }, [search, statusFilter, categoryFilter, pagination.page]);

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= pagination.totalPages) {
            setPagination({ ...pagination, page: newPage });
        }
    };

    const handleCheckRow = (id: string, checked: boolean) => {
        if (checked) {
            setCheckedRows([...checkedRows, id]);
        } else {
            setCheckedRows(checkedRows.filter(rowId => rowId !== id));
        }
    };

    const handleCheckAll = (checked: boolean) => {
        if (checked) {
            setCheckedRows(products.map(p => p.id));
        } else {
            setCheckedRows([]);
        }
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('All');
        setCategoryFilter('All');
        setPagination({ ...pagination, page: 1 });
        setCheckedRows([]);
    };

    const columns: Column<Product>[] = [
        {
            key: 'name',
            header: 'Product Name',
            render: (row) => (
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:bg-white transition-colors border border-transparent group-hover:border-gray-100 shadow-sm overflow-hidden">
                        {getCategoryIcon(row.category)}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-black text-[#112F28] group-hover:text-[#2D6A4F] transition-colors line-clamp-1">{row.name}</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{row.description || 'No description'}</span>
                    </div>
                </div>
            )
        },
        {
            key: 'sku',
            header: 'SKU',
            render: (row) => <span className="text-sm font-bold text-[#495057]">{row.sku}</span>
        },
        {
            key: 'category',
            header: 'Category',
            render: (row) => (
                <span className="px-3 py-1 bg-[#F1F3F5] text-[#495057] rounded-lg text-[10px] font-black uppercase tracking-wider">
                    {row.category}
                </span>
            )
        },
        {
            key: 'stock',
            header: 'Stock',
            render: (row) => <StockLabel count={row.stock} status={row.stockStatus} />
        },
        {
            key: 'price',
            header: 'Price',
            align: 'right',
            render: (row) => <span className="text-sm font-black text-[#112F28]">${row.price.toFixed(2)}</span>
        },
        {
            key: 'status',
            header: 'Status',
            render: (row) => <StatusPill status={row.status} />
        }
    ];

    const renderRowActions = (row: Product) => (
        <div className="relative action-menu">
            <button 
                onClick={(e) => { e.stopPropagation(); setShowActionMenu(showActionMenu === row.id ? null : row.id); }}
                className="p-2.5 text-gray-300 hover:text-[#112F28] hover:bg-white rounded-xl transition-all shadow-none hover:shadow-sm"
            >
                <MoreVertical size={18} />
            </button>
            {showActionMenu === row.id && (
                <div className="absolute right-0 top-full mt-1 w-40 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowActionMenu(null); openEditModal(row); }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#112F28] hover:bg-gray-50"
                    >
                        <Edit3 size={16} />
                        Edit
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowActionMenu(null); openDeleteModal(row); }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm font-medium text-rose-500 hover:bg-rose-50"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>
                </div>
            )}
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Header Info */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black text-[#112F28] tracking-tight">Products List</h2>
                    <p className="text-sm text-gray-400 font-medium">Manage and track your product inventory.</p>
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
                        Add Product
                    </button>
                </div>
            </div>

            {/* Filter Bar */}
            <FilterBar
                searchPlaceholder="Search products by name, SKU..."
                searchTargets={['name', 'SKU', 'description']}
                onSearchChange={(value) => { setSearch(value); setPagination({ ...pagination, page: 1 }); }}
                statusOptions={STATUS_OPTIONS}
                selectedStatus={statusFilter}
                onStatusChange={(value) => { setStatusFilter(value); setPagination({ ...pagination, page: 1 }); }}
                categoryOptions={CATEGORY_OPTIONS}
                selectedCategory={categoryFilter}
                onCategoryChange={(value) => { setCategoryFilter(value); setPagination({ ...pagination, page: 1 }); }}
                onClearFilters={clearFilters}
                hasActiveFilters={search !== '' || statusFilter !== 'All' || categoryFilter !== 'All'}
            />

            {/* Products Table */}
            <Table
                columns={columns}
                data={products}
                loading={loading}
                emptyMessage="No products found"
                onEmptyClear={clearFilters}
                showCheckbox={true}
                checkedRows={checkedRows}
                onCheckRow={handleCheckRow}
                onCheckAll={handleCheckAll}
                rowKey="id"
                pagination={pagination}
                onPageChange={handlePageChange}
                renderRowActions={(row) => renderRowActions(row)}
            />

            {/* Create Product Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-black text-[#112F28]">Add New Product</h3>
                            <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-gray-100 rounded-xl">
                                <X size={20} className="text-gray-400" />
                            </button>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Product Name *</label>
                                <input
                                    type="text"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                    className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    placeholder="Enter product name"
                                />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">SKU *</label>
                                    <input
                                        type="text"
                                        value={newProduct.sku}
                                        onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                        placeholder="SKU-001"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Status</label>
                                    <select
                                        value={newProduct.status}
                                        onChange={(e) => setNewProduct({ ...newProduct, status: e.target.value })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Draft">Draft</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Description</label>
                                <textarea
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                    className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    placeholder="Product description..."
                                    rows={3}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Price *</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Stock *</label>
                                    <input
                                        type="number"
                                        value={newProduct.stock}
                                        onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                        placeholder="0"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Category</label>
                                <select
                                    value={newProduct.categoryId}
                                    onChange={(e) => setNewProduct({ ...newProduct, categoryId: e.target.value })}
                                    className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                >
                                    <option value="">Select category</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setShowCreateModal(false)}
                                className="flex-1 px-6 py-2.5 border border-gray-100 text-[#112F28] rounded-xl text-sm font-black hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateProduct}
                                disabled={creating}
                                className="flex-1 px-6 py-2.5 bg-[#2D6A4F] text-white rounded-xl text-sm font-black hover:bg-[#1A3C34] disabled:opacity-50"
                            >
                                {creating ? 'Creating...' : 'Create Product'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Product Modal */}
            {editingProduct && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-black text-[#112F28]">Edit Product</h3>
                            <button onClick={() => setEditingProduct(null)} className="p-2 hover:bg-gray-100 rounded-xl">
                                <X size={20} className="text-gray-400" />
                            </button>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Product Name *</label>
                                <input
                                    type="text"
                                    value={editingProduct.name}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                                    className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">SKU *</label>
                                    <input
                                        type="text"
                                        value={editingProduct.sku}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Status</label>
                                    <select
                                        value={editingProduct.status}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, status: e.target.value })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Draft">Draft</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Description</label>
                                <textarea
                                    value={editingProduct.description || ''}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                                    className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    rows={3}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Price *</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={editingProduct.price}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Stock *</label>
                                    <input
                                        type="number"
                                        value={editingProduct.stock}
                                        onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) })}
                                        className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase mb-1.5">Category</label>
                                <select
                                    value={(editingProduct as any).categoryId || ''}
                                    onChange={(e) => setEditingProduct({ ...editingProduct, categoryId: e.target.value } as any)}
                                    className="w-full px-4 py-2.5 border border-gray-100 rounded-xl text-sm font-bold text-[#112F28] focus:outline-none focus:border-[#2D6A4F]"
                                >
                                    <option value="">Select category</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setEditingProduct(null)}
                                className="flex-1 px-6 py-2.5 border border-gray-100 text-[#112F28] rounded-xl text-sm font-black hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleEditProduct}
                                className="flex-1 px-6 py-2.5 bg-[#2D6A4F] text-white rounded-xl text-sm font-black hover:bg-[#1A3C34]"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deletingProduct && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-black text-[#112F28]">Delete Product</h3>
                            <button onClick={() => setDeletingProduct(null)} className="p-2 hover:bg-gray-100 rounded-xl">
                                <X size={20} className="text-gray-400" />
                            </button>
                        </div>
                        
                        <p className="text-sm text-gray-500 mb-6">
                            Are you sure you want to delete <span className="font-black text-[#112F28]">{deletingProduct.name}</span>? This action cannot be undone.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeletingProduct(null)}
                                className="flex-1 px-6 py-2.5 border border-gray-100 text-[#112F28] rounded-xl text-sm font-black hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteProduct}
                                disabled={deleting}
                                className="flex-1 px-6 py-2.5 bg-rose-500 text-white rounded-xl text-sm font-black hover:bg-rose-600 disabled:opacity-50"
                            >
                                {deleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
