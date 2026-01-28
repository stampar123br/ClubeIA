import React, { useState } from 'react';
import { Event } from '../types';
import { Calendar, MapPin, Users, Search, Sparkles } from 'lucide-react';

interface EventsProps {
  events: Event[];
}

export const Events: React.FC<EventsProps> = ({ events }) => {
    const [filter, setFilter] = useState('Todos');

    return (
        <div className="space-y-6 pb-20 md:pb-0">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Eventos & Experiências</h1>
                <p className="text-sm text-gray-500 mt-1">Viagens, cursos, palestras e muito mais para você.</p>
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Buscar eventos..." 
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-gold-500 outline-none shadow-sm"
                />
            </div>

            <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
                {['Todos', 'Viagens', 'Cursos', 'Feiras'].map(f => (
                     <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2
                            ${filter === f 
                                ? 'bg-gold-600 text-white shadow-md shadow-gold-600/20' 
                                : 'bg-white text-gray-600 hover:bg-gray-50 border border-transparent'
                            }
                        `}
                    >
                        {f === 'Todos' && <Sparkles size={14} />}
                        <span>{f}</span>
                    </button>
                ))}
            </div>

            <div className="space-y-2">
                <h2 className="text-lg font-bold flex items-center gap-2">
                    <Sparkles className="text-gold-600" size={18}/> Destaques
                </h2>
                <div className="space-y-6">
                    {events.map(event => (
                        <div key={event.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300">
                            <div className="relative h-48 overflow-hidden">
                                <img 
                                    src={event.image} 
                                    alt={event.title} 
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                                />
                                <div className="absolute top-3 left-3 bg-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                                    {event.type}
                                </div>
                                {event.type === 'Viagem' && (
                                     <div className="absolute top-3 right-3 bg-gold-500 text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
                                        <Sparkles size={10} /> Destaque
                                    </div>
                                )}
                            </div>
                            <div className="p-5">
                                <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{event.title}</h3>
                                
                                <div className="flex flex-col space-y-2 mb-4">
                                    <div className="flex items-center text-gray-500 text-sm">
                                        <Calendar size={16} className="mr-2 text-gold-600" />
                                        {event.date}
                                    </div>
                                    <div className="flex items-center text-gray-500 text-sm">
                                        <MapPin size={16} className="mr-2 text-gold-600" />
                                        {event.location}
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                                    <div className="flex items-center space-x-2 text-gold-700 font-bold bg-gold-50 px-3 py-1 rounded-lg">
                                        <span className="text-lg">🎫</span>
                                        <span>{event.pointsCost.toLocaleString()} pts</span>
                                    </div>
                                    <div className="flex items-center text-gray-400 text-xs">
                                        <Users size={14} className="mr-1" />
                                        {event.attendees}/{event.maxAttendees}
                                    </div>
                                </div>
                                <button className="w-full mt-4 bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition">
                                    Resgatar Experiência
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};