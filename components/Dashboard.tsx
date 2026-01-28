import React from 'react';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { User, Store, Event } from '../types';
import { Trophy, TrendingUp, Store as StoreIcon, Bell, ChevronRight, Star } from 'lucide-react';

interface DashboardProps {
  user: User;
  featuredStores: Store[];
  upcomingEvent: Event;
  onNavigate: (view: any) => void;
}

const data = [
  { name: 'Jan', points: 24000 },
  { name: 'Fev', points: 28000 },
  { name: 'Mar', points: 26000 },
  { name: 'Abr', points: 30000 },
  { name: 'Mai', points: 35000 },
];

export const Dashboard: React.FC<DashboardProps> = ({ user, featuredStores, upcomingEvent, onNavigate }) => {
  return (
    <div className="space-y-6 pb-24 md:pb-10">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">Olá,</p>
          <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-xs text-gold-600 font-medium">{user.profession} • {user.yearsInMarket} Anos de Mercado</p>
        </div>
        <button className="relative p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
      </div>

      {/* Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gold-500 to-gold-700 text-white shadow-xl shadow-gold-500/20">
        <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-10 -translate-y-10">
          <Trophy size={180} />
        </div>
        <div className="relative p-6 z-10">
          <div className="flex items-center space-x-2 mb-2">
            <Trophy size={20} className="text-yellow-200" />
            <span className="font-bold tracking-wide uppercase text-sm">Nível {user.tier}</span>
          </div>
          <p className="text-xs opacity-90 mb-1">SEUS PONTOS</p>
          <h2 className="text-4xl font-bold mb-6">{user.points.toLocaleString()}</h2>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 inline-flex items-center space-x-2 border border-white/20">
            <TrendingUp size={16} />
            <span className="text-sm font-medium">Score: {user.score}%</span>
          </div>
        </div>
        
        <div className="h-16 w-full -mb-1">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPoints" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="points" stroke="#FFFFFF" strokeWidth={2} fillOpacity={1} fill="url(#colorPoints)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center mb-3">
            <TrendingUp size={20} className="text-green-600" />
          </div>
          <p className="text-gray-500 text-xs mb-1">Este mês</p>
          <p className="text-xl font-bold text-gray-900">+1.250</p>
          <p className="text-[10px] text-gray-400">pontos acumulados</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center mb-3">
            <StoreIcon size={20} className="text-purple-600" />
          </div>
          <p className="text-gray-500 text-xs mb-1">Parceiras</p>
          <p className="text-xl font-bold text-gray-900">800+</p>
          <p className="text-[10px] text-gray-400">lojas na rede</p>
        </div>
      </div>

      {/* Featured Stores */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900">Lojas em Destaque</h3>
          <button onClick={() => onNavigate('stores')} className="text-gold-600 text-sm font-medium flex items-center hover:underline">
            Ver todas <ChevronRight size={16} />
          </button>
        </div>
        <div className="space-y-4">
          {featuredStores.slice(0, 3).map((store) => (
            <div key={store.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src={store.image} alt={store.name} className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{store.name}</h4>
                  <p className="text-xs text-gray-500">{store.category}</p>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-1">
                 {store.multiplier && store.multiplier > 1 && (
                     <span className="bg-gold-100 text-gold-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
                         {store.multiplier}x pontos
                     </span>
                 )}
                <div className="flex items-center space-x-1">
                  <Star size={12} className="text-gold-500 fill-current" />
                  <span className="text-xs font-medium text-gray-700">{store.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Event */}
      <div className="bg-gray-900 rounded-2xl p-6 text-white relative overflow-hidden">
        <img 
            src={upcomingEvent.image} 
            alt="Event bg" 
            className="absolute inset-0 w-full h-full object-cover opacity-30" 
        />
        <div className="relative z-10">
            <span className="bg-gold-600 text-white text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider">
                {upcomingEvent.type}
            </span>
            <h3 className="mt-3 text-xl font-bold">{upcomingEvent.title}</h3>
            <p className="text-sm text-gray-300 mt-1 mb-4">{upcomingEvent.date}</p>
            <button 
                onClick={() => onNavigate('events')}
                className="w-full bg-white text-gray-900 py-2 rounded-lg text-sm font-bold hover:bg-gray-100 transition"
            >
                Ver Detalhes
            </button>
        </div>
      </div>
    </div>
  );
};