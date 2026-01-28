import React, { useState } from 'react';
import { Store } from '../types';
import { Search, Map as MapIcon, List, Filter, MapPin, Star } from 'lucide-react';

interface StoreNetworkProps {
  stores: Store[];
}

export const StoreNetwork: React.FC<StoreNetworkProps> = ({ stores }) => {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filters = ['Todos', 'Móveis', 'Iluminação', 'Revestimentos', 'Decoração', 'Paisagismo', 'Eletrodomésticos', 'Tecidos', 'Metais e Louças', 'Tintas'];

  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          store.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'Todos' || store.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="h-full flex flex-col pb-20 md:pb-0">
      <div className="bg-white sticky top-0 z-10 px-0 pt-0 pb-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Rede de Lojas</h1>
        <p className="text-sm text-gray-500 mb-4">Mais de 800 lojas parceiras em todo o Brasil</p>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por nome ou cidade..." 
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-gold-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-2">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200">
                <Filter size={16} />
                <span>Filtros</span>
            </button>
            <div className="flex bg-gray-100 p-1 rounded-lg">
                <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
                >
                    <List size={18} />
                </button>
                <button 
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-md transition-all ${viewMode === 'map' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
                >
                    <MapIcon size={18} />
                </button>
            </div>
        </div>

        {/* Horizontal Scroll Filters */}
        <div className="flex space-x-2 overflow-x-auto py-4 scrollbar-hide -mx-4 px-4">
            {filters.map(f => (
                <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium border transition-colors
                        ${activeFilter === f 
                            ? 'bg-gold-600 border-gold-600 text-white' 
                            : 'bg-white border-gray-200 text-gray-600 hover:border-gold-600'
                        }
                    `}
                >
                    {f}
                </button>
            ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <p className="text-xs text-gray-500 mb-4">{filteredStores.length} lojas encontradas</p>
        
        {viewMode === 'list' ? (
            <div className="space-y-4">
            {filteredStores.map(store => (
                <div key={store.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                    <div className="relative h-32 w-full">
                        <img src={`https://picsum.photos/seed/${store.id}/400/200`} alt={store.name} className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded font-bold uppercase">
                            Destaque
                        </div>
                        {store.multiplier && store.multiplier > 1 && (
                            <div className="absolute top-3 right-3 bg-gold-500 text-white text-[10px] px-2 py-1 rounded font-bold shadow-sm">
                                ⚡ {store.multiplier}x pontos
                            </div>
                        )}
                    </div>
                    <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 rounded bg-gold-100 text-gold-700 flex items-center justify-center font-bold text-sm">
                                        {store.name.charAt(0)}
                                    </div>
                                    <h3 className="font-bold text-gray-900">{store.name}</h3>
                                </div>
                                <div className="flex items-center text-gray-500 text-xs mt-1 ml-10">
                                    <MapPin size={12} className="mr-1" />
                                    {store.city}, {store.state}
                                </div>
                            </div>
                            <div className="flex items-center space-x-1 bg-gray-50 px-2 py-1 rounded-lg">
                                <Star size={12} className="text-gold-500 fill-current" />
                                <span className="font-bold text-sm text-gray-900">{store.rating}</span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                            <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{store.category}</span>
                            <div className="flex space-x-2">
                                <button className="text-gold-600 text-xs font-bold border border-gold-600 px-3 py-1.5 rounded-lg hover:bg-gold-50">
                                    Avaliar
                                </button>
                                <button className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-gray-800">
                                    Ver Detalhes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        ) : (
            <div className="w-full h-[500px] bg-gray-200 rounded-2xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-40" style={{
                    backgroundImage: 'url("https://carto.com/help/images/guides/styling/basemaps_01.jpg")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}></div>
                {/* Simulated Pins */}
                {filteredStores.map((store, index) => (
                    <div 
                        key={store.id}
                        className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer hover:z-10 transition-all hover:scale-110"
                        style={{ top: `${40 + (index * 10)}%`, left: `${30 + (index * 15)}%` }}
                    >
                        <MapPin size={32} className="text-gold-600 fill-white drop-shadow-md" />
                    </div>
                ))}
                
                <div className="absolute bottom-4 left-4 right-4 bg-white p-3 rounded-xl shadow-lg">
                    <p className="text-center text-sm font-medium text-gray-600">
                        {filteredStores.length} lojas nesta região
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};