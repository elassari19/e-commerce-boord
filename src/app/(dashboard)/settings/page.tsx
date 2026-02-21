'use client';

import React, { useState } from 'react';
import {
    User,
    Store,
    Bell,
    ShieldCheck,
    CreditCard,
    Mail,
    Phone,
    Camera,
    Upload
} from 'lucide-react';

const SETTINGS_TABS = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'store', label: 'Store Settings', icon: <Store size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'security', label: 'Security', icon: <ShieldCheck size={18} /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard size={18} /> },
];

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');
    const [bio, setBio] = useState('Owner of a small boutique selling handcrafted goods.');

    return (
        <div className="space-y-8">
            {/* Header Area */}
            <div>
                <h2 className="text-3xl font-black text-[#112F28] tracking-tight">Account Settings</h2>
                <p className="text-sm text-gray-400 font-medium">Manage your personal information and store preferences.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Settings Navigation */}
                <div className="w-full lg:w-[280px] bg-white rounded-[2.5rem] p-4 shadow-sm border border-gray-100">
                    <div className="space-y-1">
                        {SETTINGS_TABS.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl transition-all font-black text-sm ${activeTab === tab.id
                                        ? 'bg-[#E7F3EF] text-[#2D6A4F] shadow-sm'
                                        : 'text-gray-400 hover:text-[#2D6A4F] hover:bg-gray-50'
                                    }`}
                            >
                                <div className={activeTab === tab.id ? 'text-[#2D6A4F]' : 'text-gray-300'}>
                                    {tab.icon}
                                </div>
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Settings Content Area */}
                <div className="flex-1 w-full bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100">
                    <div className="mb-10">
                        <h3 className="text-2xl font-black text-[#112F28]">Public Profile</h3>
                        <p className="text-sm text-gray-400 font-medium">Update your photo and personal details here.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                        {/* Avatar Section */}
                        <div className="md:col-span-4 flex flex-col items-center">
                            <div className="relative group cursor-pointer">
                                <div className="w-40 h-40 rounded-[2.5rem] bg-gray-100 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden transition-all group-hover:scale-[1.02]">
                                    <div className="text-[#2D6A4F] font-black text-4xl">MS</div>
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2">
                                        <Camera size={24} />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Change photo</span>
                                    </div>
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#2D6A4F] text-white rounded-2xl flex items-center justify-center shadow-lg border-4 border-white group-hover:rotate-12 transition-transform">
                                    <Upload size={18} />
                                </div>
                            </div>
                            <div className="mt-6 text-center">
                                <p className="text-xs font-black text-[#112F28] mb-1">Upload new avatar</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Max 3.1 MB is recommended.</p>
                                <button className="mt-4 text-[10px] font-black text-[#2D6A4F] uppercase tracking-widest hover:underline">Change Avatar</button>
                            </div>
                        </div>

                        {/* Form Section */}
                        <div className="md:col-span-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">First Name</label>
                                    <input
                                        type="text"
                                        defaultValue="Miquella"
                                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-black text-[#112F28] focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all shadow-inner"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Last Name</label>
                                    <input
                                        type="text"
                                        defaultValue="Strife"
                                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-black text-[#112F28] focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#2D6A4F] transition-colors" size={18} />
                                    <input
                                        type="email"
                                        defaultValue="miquellastrife@gmail.com"
                                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-black text-[#112F28] focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                                <div className="relative group">
                                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#2D6A4F] transition-colors" size={18} />
                                    <input
                                        type="tel"
                                        defaultValue="+1 (555) 123-4567"
                                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-black text-[#112F28] focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all shadow-inner"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bio</label>
                                    <span className="text-[10px] font-bold text-gray-300">{bio.length}/200 characters</span>
                                </div>
                                <textarea
                                    className="w-full px-6 py-5 bg-gray-50 border-none rounded-3xl text-sm font-black text-[#112F28] focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all shadow-inner min-h-[120px] resize-none"
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value.slice(0, 200))}
                                />
                            </div>

                            <div className="flex justify-end items-center gap-4 pt-4">
                                <button className="px-6 py-3 text-sm font-black text-gray-400 hover:text-gray-600 transition-colors uppercase tracking-widest">Cancel</button>
                                <button className="px-10 py-4 bg-[#2D6A4F] text-white rounded-2xl text-sm font-black shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all">
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
