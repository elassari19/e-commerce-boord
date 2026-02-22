import React from 'react';
import BrowserNav from '@/components/BrowserNav';

export default function BrowserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#f7f8f6] text-slate-900 transition-colors duration-300 min-h-screen font-['Inter']">
      <BrowserNav />
      {children}
    </div>
  );
}
