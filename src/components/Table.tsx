'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type Column<T> = {
    key: string;
    header: string;
    width?: string;
    render?: (row: T, index: number) => React.ReactNode;
    align?: 'left' | 'center' | 'right';
};

export type Pagination = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

type TableProps<T> = {
    columns: Column<T>[];
    data: T[];
    loading?: boolean;
    emptyMessage?: string;
    onEmptyClear?: () => void;
    showCheckbox?: boolean;
    checkedRows?: string[];
    onCheckRow?: (id: string, checked: boolean) => void;
    onCheckAll?: (checked: boolean) => void;
    rowKey?: keyof T | ((row: T) => string);
    pagination?: Pagination;
    onPageChange?: (page: number) => void;
    onRowClick?: (row: T) => void;
    renderRowActions?: (row: T) => React.ReactNode;
    selectableIdKey?: string;
};

export default function Table<T>({
    columns,
    data,
    loading = false,
    emptyMessage = 'No data found',
    onEmptyClear,
    showCheckbox = false,
    checkedRows = [],
    onCheckRow,
    onCheckAll,
    rowKey = 'id' as keyof T,
    pagination,
    onPageChange,
    onRowClick,
    renderRowActions,
    selectableIdKey = 'id'
}: TableProps<T>) {
    const getRowId = (row: T): string => {
        if (typeof rowKey === 'function') {
            return rowKey(row);
        }
        return String(row[rowKey]);
    };

    const allChecked = data.length > 0 && data.every(row => checkedRows.includes(getRowId(row)));
    const isIndeterminate = checkedRows.length > 0 && !allChecked;

    const handleCheckAll = () => {
        if (onCheckAll) {
            onCheckAll(!allChecked);
        }
    };

    const handleCheckRow = (row: T) => {
        if (onCheckRow) {
            const id = getRowId(row);
            onCheckRow(id, !checkedRows.includes(id));
        }
    };

    const getPageNumbers = () => {
        if (!pagination || pagination.totalPages === 0) return [];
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

    const handlePageChange = (newPage: number) => {
        if (onPageChange && pagination && newPage >= 1 && newPage <= pagination.totalPages) {
            onPageChange(newPage);
        }
    };

    return (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D6A4F]"></div>
                </div>
            ) : data.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <p className="text-gray-400 font-medium">{emptyMessage}</p>
                    {onEmptyClear && (
                        <button onClick={onEmptyClear} className="mt-2 text-sm font-black text-[#2D6A4F] hover:underline">
                            Clear filters
                        </button>
                    )}
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left bg-gray-50/50 border-b border-gray-50">
                                {showCheckbox && (
                                    <th className="py-6 pl-8 w-12">
                                        <input
                                            type="checkbox"
                                            checked={allChecked}
                                            ref={input => {
                                                if (input) input.indeterminate = isIndeterminate;
                                            }}
                                            onChange={handleCheckAll}
                                            className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                                        />
                                    </th>
                                )}
                                {columns.map((column) => (
                                    <th
                                        key={column.key}
                                        className={`py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest px-4 ${
                                            column.width ? column.width : ''
                                        }`}
                                    >
                                        {column.header}
                                    </th>
                                ))}
                                {renderRowActions && (
                                    <th className="py-6 text-right pr-8 w-12"></th>
                                )}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {data.map((row, index) => {
                                const rowId = getRowId(row);
                                const isChecked = checkedRows.includes(rowId);
                                
                                return (
                                    <tr
                                        key={index}
                                        className={`group hover:bg-[#F8F9FA] transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
                                        onClick={() => onRowClick?.(row)}
                                    >
                                        {showCheckbox && (
                                            <td className="py-6 pl-8" onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    checked={isChecked}
                                                    onChange={() => handleCheckRow(row)}
                                                    className="w-4 h-4 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F]"
                                                />
                                            </td>
                                        )}
                                        {columns.map((column) => (
                                            <td
                                                key={column.key}
                                                className={`py-6 px-4 ${
                                                    column.align === 'right' ? 'text-right' :
                                                    column.align === 'center' ? 'text-center' :
                                                    'text-left'
                                                }`}
                                            >
                                                {column.render
                                                    ? column.render(row, index)
                                                    : String(row[column.key as keyof T] ?? '')}
                                            </td>
                                        ))}
                                        {renderRowActions && (
                                            <td className="py-6 text-right pr-8" onClick={(e) => e.stopPropagation()}>
                                                {renderRowActions(row)}
                                            </td>
                                        )}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Pagination */}
            {pagination && pagination.totalPages > 0 && (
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
                                    className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black transition-all ${
                                        p === pagination.page
                                            ? 'bg-[#2D6A4F] text-white shadow-lg'
                                            : 'bg-white border border-gray-100 text-[#6C757D] hover:border-[#2D6A4F] hover:text-[#2D6A4F]'
                                    }`}
                                >
                                    {p}
                                </button>
                            ) : (
                                <span key={i} className="w-9 h-9 flex items-center justify-center text-xs font-black text-gray-400">
                                    ...
                                </span>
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
    );
}
