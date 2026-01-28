import { User, Store, Event, ChatThread } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Maria Clara Santos',
  profession: 'Arquiteta',
  yearsInMarket: 12,
  points: 35000,
  tier: 'Ouro',
  score: 85,
  avatar: 'https://picsum.photos/id/64/200/200',
  bio: 'Especialista em projetos residenciais de alto padrão. Apaixonada por design contemporâneo, sustentabilidade e uso de materiais naturais. Busco criar espaços que contem histórias.',
  projects: [
    { id: 'p1', title: 'Loft Industrial', category: 'Residencial', image: 'https://picsum.photos/id/1/600/400' },
    { id: 'p2', title: 'Casa de Praia', category: 'Veraneio', image: 'https://picsum.photos/id/15/600/400' },
    { id: 'p3', title: 'Escritório Tech', category: 'Comercial', image: 'https://picsum.photos/id/20/600/400' },
    { id: 'p4', title: 'Apartamento Minimalista', category: 'Residencial', image: 'https://picsum.photos/id/42/600/400' },
  ]
};

export const STORES: Store[] = [
  {
    id: 's1',
    name: 'Tok&Stok',
    category: 'Móveis',
    address: 'Av. Paulista, 1000',
    city: 'São Paulo',
    state: 'SP',
    rating: 4.8,
    image: 'https://picsum.photos/id/180/100/100',
    lat: -23.561684,
    lng: -46.655981,
    isPartner: true,
    multiplier: 1.0
  },
  {
    id: 's2',
    name: 'Portobello Shop',
    category: 'Revestimentos',
    address: 'Rua Gabriel Monteiro, 450',
    city: 'São Paulo',
    state: 'SP',
    rating: 4.9,
    image: 'https://picsum.photos/id/201/100/100',
    lat: -23.566684,
    lng: -46.665981,
    isPartner: true,
    multiplier: 2.0
  },
  {
    id: 's3',
    name: 'Lumini',
    category: 'Iluminação',
    address: 'Rua Barão de Jaguara, 300',
    city: 'Rio de Janeiro',
    state: 'RJ',
    rating: 4.7,
    image: 'https://picsum.photos/id/301/100/100',
    lat: -22.906847,
    lng: -43.172896,
    isPartner: true,
    multiplier: 1.5
  },
  {
    id: 's4',
    name: 'Dpot Objeto',
    category: 'Decoração',
    address: 'Alameda Gabriel, 800',
    city: 'Belo Horizonte',
    state: 'MG',
    rating: 4.6,
    image: 'https://picsum.photos/id/401/100/100',
    lat: -19.916681,
    lng: -43.934493,
    isPartner: true
  },
  {
    id: 's5',
    name: 'Suvinil Design',
    category: 'Tintas',
    address: 'Av. Brasil, 200',
    city: 'São Paulo',
    state: 'SP',
    rating: 4.4,
    image: 'https://picsum.photos/id/501/100/100',
    lat: -23.571684,
    lng: -46.675981,
    isPartner: true
  },
  {
    id: 's6',
    name: 'Quartos Etc',
    category: 'Tecidos',
    address: 'Rua das Flores, 90',
    city: 'Porto Alegre',
    state: 'RS',
    rating: 4.9,
    image: 'https://picsum.photos/id/600/100/100',
    lat: -30.034647,
    lng: -51.217658,
    isPartner: true
  }
];

export const EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'CASACOR São Paulo 2025',
    date: '26 de mai. 2025',
    location: 'Conjunto Nacional, São Paulo',
    image: 'https://picsum.photos/id/34/400/200',
    pointsCost: 3000,
    type: 'Feira',
    attendees: 50,
    maxAttendees: 50
  },
  {
    id: 'e2',
    title: 'Viagem Milan Design Week',
    date: '6 de abr. 2025',
    location: 'Milão, Itália',
    image: 'https://picsum.photos/id/48/400/200',
    pointsCost: 50000,
    type: 'Viagem',
    attendees: 15,
    maxAttendees: 20
  },
  {
    id: 'e3',
    title: 'Curso de Renderização 3D',
    date: '9 de mar. 2025',
    location: 'Online + Presencial',
    image: 'https://picsum.photos/id/60/400/200',
    pointsCost: 8000,
    type: 'Curso',
    attendees: 18,
    maxAttendees: 20
  }
];

export const MOCK_CHATS: ChatThread[] = [
  {
    id: 'c1',
    storeId: 's1',
    storeName: 'Tok&Stok',
    storeImage: STORES[0].image,
    lastMessage: 'Sua reserva de peças foi confirmada!',
    unreadCount: 1,
    messages: [
      { id: 'm1', senderId: 's1', text: 'Olá Maria, tudo bem?', timestamp: new Date(Date.now() - 100000), isUser: false },
      { id: 'm2', senderId: 'u1', text: 'Olá! Gostaria de reservar as cadeiras para o projeto X.', timestamp: new Date(Date.now() - 90000), isUser: true },
      { id: 'm3', senderId: 's1', text: 'Claro! Já separamos para você.', timestamp: new Date(Date.now() - 80000), isUser: false },
    ]
  },
  {
    id: 'c2',
    storeId: 's2',
    storeName: 'Portobello Shop',
    storeImage: STORES[1].image,
    lastMessage: 'Quando você pode visitar o showroom?',
    unreadCount: 0,
    messages: [
      { id: 'm1', senderId: 's2', text: 'Lançamos a nova coleção hoje.', timestamp: new Date(Date.now() - 200000), isUser: false },
    ]
  }
];