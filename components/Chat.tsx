import React, { useState } from 'react';
import { ChatThread } from '../types';
import { Search, Send, ArrowLeft, MoreVertical } from 'lucide-react';

interface ChatProps {
  threads: ChatThread[];
}

export const Chat: React.FC<ChatProps> = ({ threads }) => {
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');

  const activeThread = threads.find(t => t.id === activeThreadId);

  const handleSendMessage = () => {
      if(!inputValue.trim()) return;
      // In a real app, this would append to the thread
      setInputValue('');
  }

  if (activeThreadId && activeThread) {
    return (
      <div className="flex flex-col h-[calc(100vh-80px)] md:h-full bg-white md:rounded-2xl md:shadow-sm md:border md:border-gray-100 overflow-hidden">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
          <div className="flex items-center space-x-3">
            <button onClick={() => setActiveThreadId(null)} className="md:hidden p-1 -ml-1 text-gray-600">
              <ArrowLeft size={20} />
            </button>
            <div className="relative">
                <img src={activeThread.storeImage} alt="Store" className="w-10 h-10 rounded-full border border-gray-100" />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{activeThread.storeName}</h3>
              <p className="text-xs text-green-600">Online agora</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
              <MoreVertical size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {activeThread.messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm shadow-sm
                  ${msg.isUser 
                    ? 'bg-gold-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
                  }
                `}
              >
                {msg.text}
                <div className={`text-[10px] mt-1 text-right ${msg.isUser ? 'text-gold-100' : 'text-gray-400'}`}>
                    10:30
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center space-x-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-200 focus-within:ring-2 focus-within:ring-gold-500 focus-within:border-transparent transition-all">
                <input 
                    type="text" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Digite sua mensagem..."
                    className="flex-1 bg-transparent border-none outline-none text-sm text-gray-900 placeholder-gray-400"
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button 
                    onClick={handleSendMessage}
                    className="p-2 bg-gold-600 text-white rounded-full hover:bg-gold-700 transition"
                >
                    <Send size={16} />
                </button>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full pb-20 md:pb-0">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Mensagens</h1>
      </div>
      
      <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar loja..." 
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:ring-1 focus:ring-gold-500 outline-none"
          />
      </div>

      <div className="space-y-1">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Iniciar Conversa</p>
        {/* Only show threads here for demo, in real app might separate 'All Stores' from 'Active Chats' */}
        {threads.map(thread => (
          <button 
            key={thread.id} 
            onClick={() => setActiveThreadId(thread.id)}
            className="w-full flex items-center space-x-4 p-4 bg-white hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100"
          >
            <div className="relative">
                <img src={thread.storeImage} alt={thread.storeName} className="w-12 h-12 rounded-full object-cover" />
                {thread.unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                        {thread.unreadCount}
                    </span>
                )}
            </div>
            <div className="flex-1 text-left">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-gray-900">{thread.storeName}</h3>
                <span className="text-[10px] text-gray-400">10:30</span>
              </div>
              <p className="text-sm text-gray-500 truncate w-48 md:w-full">{thread.lastMessage}</p>
            </div>
          </button>
        ))}
         
         {/* Simulate more stores to chat with */}
         <div className="mt-6">
            {['Suvinil Design', 'Quartos Etc', 'Lumini', 'Entrepiso'].map((store, idx) => (
                <button key={idx} className="w-full flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-xl transition-colors opacity-60 hover:opacity-100">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">
                        <StoreIcon size={20} />
                    </div>
                    <div className="flex-1 text-left">
                        <h3 className="font-medium text-gray-900">{store}</h3>
                        <p className="text-xs text-gray-400">Toque para iniciar conversa</p>
                    </div>
                </button>
            ))}
         </div>
      </div>
    </div>
  );
};

// Simple Icon component for the placeholder
const StoreIcon = ({size}: {size: number}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/>
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
        <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/>
        <path d="M2 7h20"/>
        <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>
    </svg>
)