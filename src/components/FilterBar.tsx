'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Filter, Calendar, X } from 'lucide-react';

type DatePreset = {
    label: string;
    value: string;
    getValue: () => { from: string; to: string };
};

const DATE_PRESETS: DatePreset[] = [
    {
        label: 'Today',
        value: 'today',
        getValue: () => {
            const today = new Date().toISOString().split('T')[0];
            return { from: today, to: today };
        }
    },
    {
        label: 'Yesterday',
        value: 'yesterday',
        getValue: () => {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const date = yesterday.toISOString().split('T')[0];
            return { from: date, to: date };
        }
    },
    {
        label: 'Last 7 days',
        value: 'last7days',
        getValue: () => {
            const today = new Date();
            const last7 = new Date();
            last7.setDate(today.getDate() - 7);
            return { from: last7.toISOString().split('T')[0], to: today.toISOString().split('T')[0] };
        }
    },
    {
        label: 'Last 30 days',
        value: 'last30days',
        getValue: () => {
            const today = new Date();
            const last30 = new Date();
            last30.setDate(today.getDate() - 30);
            return { from: last30.toISOString().split('T')[0], to: today.toISOString().split('T')[0] };
        }
    },
    {
        label: 'This month',
        value: 'thisMonth',
        getValue: () => {
            const today = new Date();
            const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
            return { from: firstDay.toISOString().split('T')[0], to: today.toISOString().split('T')[0] };
        }
    },
    {
        label: 'Last month',
        value: 'lastMonth',
        getValue: () => {
            const today = new Date();
            const firstDayThisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
            const lastDayLastMonth = new Date(firstDayThisMonth);
            lastDayLastMonth.setDate(lastDayLastMonth.getDate() - 1);
            const firstDayLastMonth = new Date(lastDayLastMonth.getFullYear(), lastDayLastMonth.getMonth(), 1);
            return { from: firstDayLastMonth.toISOString().split('T')[0], to: lastDayLastMonth.toISOString().split('T')[0] };
        }
    },
    {
        label: 'Custom',
        value: 'custom',
        getValue: () => ({ from: '', to: '' })
    }
];

type FilterBarProps = {
    searchPlaceholder?: string;
    searchTargets?: string[];
    onSearchChange: (value: string) => void;
    statusOptions: string[];
    selectedStatus: string;
    onStatusChange: (value: string) => void;
    categoryOptions?: string[];
    selectedCategory?: string;
    onCategoryChange?: (value: string) => void;
    dateFrom?: string;
    dateTo?: string;
    onDateChange?: (from: string, to: string) => void;
    onClearFilters?: () => void;
    hasActiveFilters?: boolean;
    showDateFilter?: boolean;
};

export default function FilterBar({
    searchPlaceholder = 'Search...',
    searchTargets = [],
    onSearchChange,
    statusOptions,
    selectedStatus,
    onStatusChange,
    categoryOptions,
    selectedCategory = 'All',
    onCategoryChange,
    dateFrom = '',
    dateTo = '',
    onDateChange,
    onClearFilters,
    hasActiveFilters = false
}: FilterBarProps) {
    const [search, setSearch] = useState('');
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
    const [showDateDropdown, setShowDateDropdown] = useState(false);
    const [datePreset, setDatePreset] = useState<string>('');
    const [customDateFrom, setCustomDateFrom] = useState(dateFrom);
    const [customDateTo, setCustomDateTo] = useState(dateTo);

    const statusRef = useRef<HTMLDivElement>(null);
    const categoryRef = useRef<HTMLDivElement>(null);
    const dateRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (statusRef.current && !statusRef.current.contains(event.target as Node)) {
                setShowStatusDropdown(false);
            }
            if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
                setShowCategoryDropdown(false);
            }
            if (dateRef.current && !dateRef.current.contains(event.target as Node)) {
                setShowDateDropdown(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        onSearchChange(value);
    };

    const handleStatusSelect = (status: string) => {
        onStatusChange(status);
        setShowStatusDropdown(false);
    };

    const handleCategorySelect = (category: string) => {
        onCategoryChange?.(category);
        setShowCategoryDropdown(false);
    };

    const handleDatePresetSelect = (preset: DatePreset) => {
        setDatePreset(preset.value);
        if (preset.value !== 'custom') {
            const dates = preset.getValue();
            setCustomDateFrom(dates.from);
            setCustomDateTo(dates.to);
            onDateChange?.(dates.from, dates.to);
        }
        setShowDateDropdown(false);
    };

    const handleCustomDateChange = () => {
        setDatePreset('custom');
        onDateChange?.(customDateFrom, customDateTo);
    };

    const handleClearFilters = () => {
        setSearch('');
        setDatePreset('');
        setCustomDateFrom('');
        setCustomDateTo('');
        onSearchChange('');
        onStatusChange('All');
        onCategoryChange?.('All');
        onDateChange?.('', '');
        onClearFilters?.();
    };

    const getDateLabel = () => {
        if (dateFrom && dateTo) {
            const preset = DATE_PRESETS.find(p => p.value === datePreset && p.value !== 'custom');
            if (preset) return preset.label;
            return 'Custom Date';
        }
        return 'Select Date';
    };

    const hasActiveSearch = search.length > 0;
    const hasActiveStatus = selectedStatus !== 'All';
    const hasActiveCategory = categoryOptions && selectedCategory !== 'All';
    const hasActiveDate = dateFrom || dateTo;
    const showClearButton = hasActiveSearch || hasActiveStatus || hasActiveCategory || hasActiveDate;

    return (
        <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4">
            {/* Search Input */}
            <div className="relative flex-1 group w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#2D6A4F] transition-colors" size={20} />
                <input
                    type="text"
                    placeholder={searchTargets.length > 0 
                        ? `Search by ${searchTargets.join(', ')}...` 
                        : searchPlaceholder}
                    value={search}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all font-medium"
                />
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
                {/* Status Filter */}
                <div className="relative" ref={statusRef}>
                    <button 
                        onClick={() => { setShowStatusDropdown(!showStatusDropdown); setShowCategoryDropdown(false); setShowDateDropdown(false); }}
                        className={`flex items-center gap-2 px-6 py-3 bg-white border rounded-2xl text-xs font-black transition-all shadow-sm w-full md:w-auto ${
                            hasActiveStatus 
                                ? 'border-[#2D6A4F] text-[#2D6A4F] bg-[#E7F3EF]' 
                                : 'border-gray-50 text-[#112F28] hover:bg-gray-50 hover:border-gray-100'
                        }`}
                    >
                        <Filter size={18} />
                        {selectedStatus === 'All' ? 'All Status' : selectedStatus}
                        <ChevronDown size={14} className={`ml-2 text-gray-400 transition-transform ${showStatusDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    {showStatusDropdown && (
                        <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 z-50">
                            {statusOptions.map(status => (
                                <button
                                    key={status}
                                    onClick={() => handleStatusSelect(status)}
                                    className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-gray-50 ${
                                        selectedStatus === status ? 'bg-[#E7F3EF] text-[#2D6A4F]' : 'text-[#112F28]'
                                    }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Category Filter */}
                {categoryOptions && (
                    <div className="relative" ref={categoryRef}>
                        <button 
                            onClick={() => { setShowCategoryDropdown(!showCategoryDropdown); setShowStatusDropdown(false); setShowDateDropdown(false); }}
                            className={`flex items-center gap-2 px-6 py-3 bg-white border rounded-2xl text-xs font-black transition-all shadow-sm w-full md:w-auto ${
                                hasActiveCategory 
                                    ? 'border-[#2D6A4F] text-[#2D6A4F] bg-[#E7F3EF]' 
                                    : 'border-gray-50 text-[#112F28] hover:bg-gray-50 hover:border-gray-100'
                            }`}
                        >
                            <Filter size={18} />
                            {selectedCategory === 'All' ? 'All Categories' : selectedCategory}
                            <ChevronDown size={14} className={`ml-2 text-gray-400 transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`} />
                        </button>
                        {showCategoryDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 z-50">
                                {categoryOptions.map(category => (
                                    <button
                                        key={category}
                                        onClick={() => handleCategorySelect(category)}
                                        className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-gray-50 ${
                                            selectedCategory === category ? 'bg-[#E7F3EF] text-[#2D6A4F]' : 'text-[#112F28]'
                                        }`}
                                    >
                                        {category === 'All' ? 'All Categories' : category}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Date Filter */}
                <div className="relative" ref={dateRef}>
                    <button 
                        onClick={() => { setShowDateDropdown(!showDateDropdown); setShowStatusDropdown(false); }}
                        className={`flex items-center gap-2 px-6 py-3 bg-white border rounded-2xl text-xs font-black transition-all shadow-sm w-full md:w-auto ${
                            hasActiveDate 
                                ? 'border-[#2D6A4F] text-[#2D6A4F] bg-[#E7F3EF]' 
                                : 'border-gray-50 text-[#112F28] hover:bg-gray-50 hover:border-gray-100'
                        }`}
                    >
                        <Calendar size={18} />
                        {getDateLabel()}
                        <ChevronDown size={14} className={`ml-2 text-gray-400 transition-transform ${showDateDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    {showDateDropdown && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 z-50">
                            {DATE_PRESETS.map(preset => (
                                <button
                                    key={preset.value}
                                    onClick={() => handleDatePresetSelect(preset)}
                                    className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-gray-50 ${
                                        datePreset === preset.value ? 'bg-[#E7F3EF] text-[#2D6A4F]' : 'text-[#112F28]'
                                    }`}
                                >
                                    {preset.label}
                                </button>
                            ))}
                            {datePreset === 'custom' && (
                                <div className="px-4 py-3 border-t border-gray-100 space-y-2">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase">From</label>
                                        <input
                                            type="date"
                                            value={customDateFrom}
                                            onChange={(e) => setCustomDateFrom(e.target.value)}
                                            onBlur={handleCustomDateChange}
                                            className="w-full mt-1 px-3 py-2 bg-gray-50 border-none rounded-xl text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase">To</label>
                                        <input
                                            type="date"
                                            value={customDateTo}
                                            onChange={(e) => setCustomDateTo(e.target.value)}
                                            onBlur={handleCustomDateChange}
                                            className="w-full mt-1 px-3 py-2 bg-gray-50 border-none rounded-xl text-sm"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Clear Filters */}
                {showClearButton && (
                    <button 
                        onClick={handleClearFilters}
                        className="flex items-center gap-2 px-4 py-3 text-xs font-black text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                    >
                        <X size={16} />
                        Clear
                    </button>
                )}
            </div>
        </div>
    );
}
