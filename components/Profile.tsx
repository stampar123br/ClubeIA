import React, { useState } from 'react';
import { User, Project } from '../types';
import { Trophy, Clock, CheckCircle, Edit2, Share2, MapPin, Phone, Mail, Save, X } from 'lucide-react';

interface ProfileProps {
  user: User;
}

export const Profile: React.FC<ProfileProps> = ({ user: initialUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(initialUser);

  // Stats Card Component
  const StatCard = ({ icon: Icon, value, label, sub }: { icon: any, value: string, label: string, sub?: string }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
        <div className="w-10 h-10 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center mb-2">
            <Icon size={18} />
        </div>
        <p className="text-xl font-bold text-gray-900">{value}</p>
        <p className="text-xs font-medium text-gray-500">{label}</p>
        {sub && <p className="text-[10px] text-gray-400 mt-1">{sub}</p>}
    </div>
  );

  return (
    <div className="pb-20 md:pb-0">
        {/* Header / Hero Section */}
        <div className="relative mb-6">
             <div className="absolute top-0 right-0 z-10 flex space-x-2">
                {isEditing ? (
                    <>
                        <button onClick={() => setIsEditing(false)} className="flex items-center space-x-1 bg-white text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-200 shadow-sm">
                            <X size={14} /> <span>Cancelar</span>
                        </button>
                         <button onClick={() => setIsEditing(false)} className="flex items-center space-x-1 bg-black text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">
                            <Save size={14} /> <span>Salvar</span>
                        </button>
                    </>
                ) : (
                    <button onClick={() => setIsEditing(true)} className="flex items-center space-x-1 bg-white/80 backdrop-blur-sm text-gray-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-200 shadow-sm hover:bg-white">
                        <Edit2 size={14} /> <span>Editar</span>
                    </button>
                )}
             </div>

            <div className="bg-gradient-to-r from-gold-500 to-gold-400 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Trophy size={140} />
                </div>
                
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
                    <div className="relative">
                        <img 
                            src={user.avatar} 
                            alt={user.name} 
                            className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-4 border-white/30 shadow-xl object-cover" 
                        />
                         <div className="absolute -bottom-2 -right-2 bg-black text-gold-400 text-xs font-bold px-2 py-1 rounded-lg border border-gold-500 shadow-sm flex items-center gap-1">
                            <Trophy size={10} />
                            Nível {user.tier}
                         </div>
                    </div>
                    
                    <div className="text-center md:text-left flex-1">
                        <p className="text-gold-100 font-medium tracking-wide text-xs uppercase mb-1">Seus Pontos</p>
                        <h1 className="text-4xl font-bold mb-2">{user.points.toLocaleString()}</h1>
                        
                        <div className="bg-white/20 backdrop-blur-md rounded-lg p-3 inline-flex items-center gap-2 mb-4">
                            <div className="w-full bg-black/20 rounded-full h-2 w-32 md:w-48 overflow-hidden">
                                <div className="bg-white h-full" style={{ width: `${user.score}%` }}></div>
                            </div>
                            <span className="text-xs font-bold">Score: {user.score}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Profile Details (Landing Page Style) */}
        <div className="space-y-8">
            {/* Bio & Contact */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                        {isEditing ? (
                            <select 
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-gold-500 focus:border-gold-500 sm:text-sm rounded-md"
                                value={user.profession}
                                onChange={(e) => setUser({...user, profession: e.target.value})}
                            >
                                <option>Arquiteto(a)</option>
                                <option>Designer de Interiores</option>
                                <option>Paisagista</option>
                            </select>
                        ) : (
                            <p className="text-gold-600 font-medium">{user.profession}</p>
                        )}
                         <p className="text-xs text-gray-400 font-mono mt-1">CAU/ASBEA: A123456-7</p>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gold-600 transition">
                        <Share2 size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-sm text-gray-600 space-x-3">
                        <Phone size={16} className="text-gray-400" />
                        <span>(11) 99876-5432</span>
                    </div>
                     <div className="flex items-center text-sm text-gray-600 space-x-3">
                        <MapPin size={16} className="text-gray-400" />
                        <span>São Paulo, SP</span>
                    </div>
                     <div className="flex items-center text-sm text-gray-600 space-x-3">
                        <Clock size={16} className="text-gray-400" />
                        <span>{user.yearsInMarket} anos de mercado</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 space-x-3">
                        <Mail size={16} className="text-gray-400" />
                        <span className="truncate">yeceri2292@okyon.com</span>
                    </div>
                </div>

                <div className="prose prose-sm text-gray-500 border-t border-gray-100 pt-4">
                     {isEditing ? (
                        <textarea 
                            className="w-full border p-2 rounded-lg"
                            rows={4}
                            value={user.bio}
                            onChange={(e) => setUser({...user, bio: e.target.value})}
                        />
                     ) : (
                        <p>{user.bio}</p>
                     )}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={CheckCircle} value="0" label="Compras realizadas" />
                <StatCard icon={Trophy} value="R$ 0" label="Total especificado" />
                <StatCard icon={Trophy} value={user.tier} label="Nível atual" />
                <StatCard icon={CheckCircle} value={`${user.score}%`} label="Score de" sub="relacionamento" />
            </div>

            {/* Purchase History Placeholder */}
            <div className="bg-gray-50 rounded-3xl p-8 text-center border-2 border-dashed border-gray-200">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                    <CheckCircle size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Histórico de Compras</h3>
                <p className="text-sm text-gray-500 max-w-xs mx-auto">Nenhuma compra registrada ainda. Suas especificações aparecerão aqui.</p>
            </div>

            {/* Portfolio Section (The Landing Page Element) */}
            <div className="space-y-4">
                <div className="flex justify-between items-end px-2">
                    <h3 className="text-xl font-bold text-gray-900">Portfólio</h3>
                    <span className="text-xs text-gray-500">{user.projects.length} projetos</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {user.projects.map((project, index) => (
                        <div key={project.id} className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all">
                             <div className="aspect-[4/3] w-full overflow-hidden">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                                />
                             </div>
                             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90">
                                <div className="absolute bottom-0 left-0 p-6 w-full">
                                    <p className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-1">{project.category}</p>
                                    <h4 className="text-white text-xl font-bold">{project.title}</h4>
                                </div>
                             </div>
                        </div>
                    ))}
                    {/* Add new project placeholder */}
                     <div className="aspect-[4/3] w-full rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-gold-500 hover:text-gold-500 hover:bg-gold-50 transition cursor-pointer group">
                        <div className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center mb-2 group-hover:scale-110 transition">
                            <span className="text-2xl font-light">+</span>
                        </div>
                        <span className="font-medium text-sm">Adicionar Projeto</span>
                     </div>
                </div>
            </div>
        </div>
    </div>
  );
};