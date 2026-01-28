import React, { useState } from 'react';
import { ViewState } from './types';
import { CURRENT_USER, STORES, EVENTS, MOCK_CHATS } from './constants';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { StoreNetwork } from './components/StoreNetwork';
import { Events } from './components/Events';
import { Chat } from './components/Chat';
import { Profile } from './components/Profile';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            user={CURRENT_USER} 
            featuredStores={STORES.filter(s => s.isPartner)} 
            upcomingEvent={EVENTS[0]}
            onNavigate={setCurrentView}
          />
        );
      case 'stores':
        return <StoreNetwork stores={STORES} />;
      case 'events':
        return <Events events={EVENTS} />;
      case 'chat':
        return <Chat threads={MOCK_CHATS} />;
      case 'profile':
        return <Profile user={CURRENT_USER} />;
      default:
        return <Dashboard user={CURRENT_USER} featuredStores={STORES} upcomingEvent={EVENTS[0]} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-800 font-sans selection:bg-gold-200">
      <Navigation currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="md:ml-64 p-4 md:p-8 max-w-7xl mx-auto min-h-screen">
         <div className="max-w-2xl mx-auto w-full h-full">
            {renderView()}
         </div>
      </main>
    </div>
  );
};

export default App;