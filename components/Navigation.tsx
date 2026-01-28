import React from 'react';
import { Home, ShoppingBag, Calendar, MessageSquare, User } from 'lucide-react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const NavItem = ({ 
  icon: Icon, 
  label, 
  view, 
  currentView, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  view: ViewState, 
  currentView: ViewState, 
  onClick: (v: ViewState) => void 
}) => {
  const isActive = currentView === view;
  return (
    <button
      onClick={() => onClick(view)}
      className={`flex flex-col items-center justify-center p-2 transition-colors duration-200 
        ${isActive ? 'text-gold-600' : 'text-gray-400 hover:text-gray-600'}
      `}
    >
      <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
  );
};

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
          <NavItem icon={Home} label="Início" view="dashboard" currentView={currentView} onClick={onChangeView} />
          <NavItem icon={ShoppingBag} label="Lojas" view="stores" currentView={currentView} onClick={onChangeView} />
          <NavItem icon={Calendar} label="Eventos" view="events" currentView={currentView} onClick={onChangeView} />
          <NavItem icon={MessageSquare} label="Chat" view="chat" currentView={currentView} onClick={onChangeView} />
          <NavItem icon={User} label="Perfil" view="profile" currentView={currentView} onClick={onChangeView} />
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 h-screen fixed left-0 top-0 z-50">
        <div className="p-8">
          <h1 className="text-2xl font-bold tracking-tight">Club<span className="text-gold-600">IA</span></h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {[
            { icon: Home, label: 'Dashboard', view: 'dashboard' },
            { icon: ShoppingBag, label: 'Rede de Lojas', view: 'stores' },
            { icon: Calendar, label: 'Eventos & Exp.', view: 'events' },
            { icon: MessageSquare, label: 'Mensagens', view: 'chat' },
            { icon: User, label: 'Meu Perfil', view: 'profile' },
          ].map((item) => (
             <button
              key={item.view}
              onClick={() => onChangeView(item.view as ViewState)}
              className={`flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200 
                ${currentView === item.view 
                  ? 'bg-gold-600/10 text-gold-700 font-semibold shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
              `}
            >
              <item.icon size={20} className="mr-3" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
           <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-gold-600 flex items-center justify-center text-white text-xs font-bold">
                 MS
              </div>
              <div>
                 <p className="text-sm font-medium text-gray-900">Maria Santos</p>
                 <p className="text-xs text-gray-500">Log out</p>
              </div>
           </div>
        </div>
      </div>
    </>
  );
};