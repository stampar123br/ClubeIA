export type ViewState = 'dashboard' | 'stores' | 'events' | 'chat' | 'profile';

export interface User {
  id: string;
  name: string;
  profession: string;
  yearsInMarket: number;
  points: number;
  tier: 'Bronze' | 'Prata' | 'Ouro' | 'Diamante';
  score: number;
  avatar: string;
  bio: string;
  projects: Project[];
}

export interface Project {
  id: string;
  title: string;
  image: string;
  category: string;
}

export interface Store {
  id: string;
  name: string;
  category: string;
  address: string;
  city: string;
  state: string;
  rating: number;
  image: string;
  lat: number;
  lng: number;
  isPartner: boolean;
  multiplier?: number; // e.g. 1.5x points
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  pointsCost: number;
  type: 'Viagem' | 'Curso' | 'Feira' | 'Experiência';
  attendees: number;
  maxAttendees: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isUser: boolean;
}

export interface ChatThread {
  id: string;
  storeId: string;
  storeName: string;
  storeImage: string;
  lastMessage: string;
  unreadCount: number;
  messages: ChatMessage[];
}