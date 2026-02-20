'use client';

import React, { useState } from 'react';
import {
    Search,
    Plus,
    MoreVertical,
    Edit3,
    SlidersHorizontal,
    Video,
    Phone,
    Info,
    Paperclip,
    Smile,
    Mic,
    Send,
    CheckCheck
} from 'lucide-react';

const MOCK_CHATS = [
    {
        id: 1,
        name: 'Sarah Jenkins',
        status: 'Online',
        lastMsg: 'Hello! I have a question about my last order #SKU-2091.',
        time: '10:42 AM',
        unread: 1,
        online: true,
        avatar: 'SJ'
    },
    {
        id: 2,
        name: 'Michael Chen',
        status: 'Away',
        lastMsg: 'The shipment arrived early. Thanks for the quick processing!',
        time: 'Yesterday',
        unread: 0,
        online: false,
        avatar: 'MC'
    },
    {
        id: 3,
        name: 'DeliCom Support',
        status: 'System',
        lastMsg: 'Your payout of $1,240.00 has been processed successfully.',
        time: 'Yesterday',
        unread: 0,
        online: true,
        avatar: 'DC'
    },
    {
        id: 4,
        name: 'Ahmad Rafiq',
        status: 'Offline',
        lastMsg: 'Can you please check the inventory for the Pro Yoga Mat?',
        time: 'Oct 21',
        unread: 0,
        online: false,
        avatar: 'AR'
    }
];

const MOCK_MESSAGES = [
    {
        id: 1,
        sender: 'Sarah Jenkins',
        text: "Hi, I'm interested in the Premium Wireless Headphones. Do you have the Black edition in stock?",
        time: '10:30 AM',
        isMe: false
    },
    {
        id: 2,
        sender: 'Me',
        text: "Hello Sarah! Yes, we currently have 124 units of the Black edition available in our main warehouse.",
        time: '10:32 AM',
        isMe: true,
        read: true
    },
    {
        id: 3,
        sender: 'Sarah Jenkins',
        text: "That's great! Does it come with a carrying case included or is that a separate purchase?",
        time: '10:33 AM',
        isMe: false
    },
    {
        id: 4,
        sender: 'Me',
        text: "The Premium model includes a hard-shell protective case, a charging cable, and a 2-year warranty in the box.",
        time: '10:35 AM',
        isMe: true,
        read: true
    }
];

export default function MessagesPage() {
    const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
    const [message, setMessage] = useState('');

    return (
        <div className="h-[calc(100vh-160px)] flex gap-8">
            {/* Chat List Column */}
            <div className="w-[380px] flex flex-col bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 pb-4">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black text-[#112F28]">Messages</h2>
                        <div className="flex gap-2">
                            <IconButton icon={<SlidersHorizontal size={18} />} />
                            <IconButton icon={<Edit3 size={18} />} primary />
                        </div>
                    </div>

                    <div className="relative group mb-4">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#2D6A4F] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#2D6A4F]/20 outline-none transition-all font-medium"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto px-4 space-y-2 pb-8">
                    {MOCK_CHATS.map((chat) => (
                        <div
                            key={chat.id}
                            onClick={() => setActiveChat(chat)}
                            className={`p-4 rounded-[1.5rem] cursor-pointer transition-all flex items-center gap-4 ${activeChat.id === chat.id ? 'bg-[#E7F3EF] shadow-sm' : 'hover:bg-gray-50'
                                }`}
                        >
                            <div className="relative">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-xs border-2 ${activeChat.id === chat.id ? 'border-white bg-[#2D6A4F] text-white' : 'border-transparent bg-gray-100 text-gray-400'
                                    }`}>
                                    {chat.avatar}
                                </div>
                                {chat.online && (
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className={`text-sm font-black truncate ${activeChat.id === chat.id ? 'text-[#112F28]' : 'text-[#495057]'}`}>
                                        {chat.name}
                                    </span>
                                    <span className="text-[10px] font-bold text-gray-400">{chat.time}</span>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs text-gray-400 truncate font-medium">{chat.lastMsg}</p>
                                    {chat.unread > 0 && (
                                        <span className="bg-[#2D6A4F] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                                            {chat.unread}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Message View Column */}
            <div className="flex-1 flex flex-col bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                {/* Chat Header */}
                <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#F1F3F5] rounded-2xl flex items-center justify-center font-black text-[#2D6A4F] text-sm">
                            {activeChat.avatar}
                        </div>
                        <div>
                            <h3 className="text-lg font-black text-[#112F28]">{activeChat.name}</h3>
                            <div className="flex items-center gap-1.5">
                                <div className={`w-2 h-2 rounded-full ${activeChat.online ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    {activeChat.online ? 'Online' : 'Offline'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <HeaderAction icon={<Phone size={20} />} />
                        <HeaderAction icon={<Video size={20} />} />
                        <div className="w-[1px] h-6 bg-gray-100 mx-2" />
                        <HeaderAction icon={<Info size={20} />} />
                    </div>
                </div>

                {/* Message Thread */}
                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                    <div className="flex justify-center">
                        <span className="px-4 py-1.5 bg-gray-50 text-gray-400 text-[10px] font-black rounded-full uppercase tracking-widest">Today</span>
                    </div>

                    {MOCK_MESSAGES.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex gap-3 max-w-[70%] ${msg.isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                {!msg.isMe && (
                                    <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-400 self-end">
                                        {activeChat.avatar}
                                    </div>
                                )}
                                <div className="space-y-1">
                                    <div className={`px-6 py-4 rounded-3xl text-sm font-medium shadow-sm ${msg.isMe
                                            ? 'bg-[#2D6A4F] text-white rounded-br-none'
                                            : 'bg-[#F8F9FA] text-[#112F28] rounded-bl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                    <div className={`flex items-center gap-2 text-[10px] font-bold text-gray-400 ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                                        {msg.time}
                                        {msg.isMe && msg.read && <CheckCheck size={14} className="text-[#2D6A4F]" />}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Message Input */}
                <div className="p-8 pt-4">
                    <div className="bg-[#F8F9FA] rounded-3xl p-2 flex items-center gap-2 border border-transparent focus-within:border-[#2D6A4F]/20 focus-within:bg-white transition-all shadow-sm">
                        <button className="p-3 text-gray-400 hover:text-[#2D6A4F] hover:bg-white rounded-2xl transition-all">
                            <Plus size={22} />
                        </button>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="flex-1 bg-transparent border-none outline-none py-3 px-2 text-sm font-medium text-[#112F28] placeholder:text-gray-400"
                        />
                        <div className="flex items-center gap-1 px-2">
                            <button className="p-2 text-gray-400 hover:text-[#2D6A4F] transition-all"><Smile size={20} /></button>
                            <button className="p-2 text-gray-400 hover:text-[#2D6A4F] transition-all"><Paperclip size={20} /></button>
                        </div>
                        <button className="w-12 h-12 bg-[#2D6A4F] hover:bg-[#1A3C34] text-white rounded-2xl flex items-center justify-center transition-all shadow-lg active:scale-95">
                            {message ? <Send size={20} className="ml-1" /> : <Mic size={20} />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function IconButton({ icon, primary }: { icon: React.ReactNode, primary?: boolean }) {
    return (
        <button className={`p-2.5 rounded-xl transition-all shadow-sm ${primary
                ? 'bg-[#2D6A4F] text-white hover:bg-[#1A3C34]'
                : 'bg-white border border-gray-100 text-gray-400 hover:text-[#2D6A4F] hover:bg-gray-50'
            }`}>
            {icon}
        </button>
    );
}

function HeaderAction({ icon }: { icon: React.ReactNode }) {
    return (
        <button className="p-2.5 text-gray-400 hover:text-[#2D6A4F] hover:bg-gray-50 rounded-xl transition-all">
            {icon}
        </button>
    );
}
