
import { Category, Product, Settings, User, UserRole } from './types';

// Logo Digital Original: Proporções clássicas preservadas
const BRAND_LOGO = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIxMTAiIGZpbGw9IiM1ODFDODciLz4KICA8cmVjdCB4PSIzMCIgeT0iMzAiIHdpZHRoPSI0NTIiIGhlaWdodD0iNDUyIiByeD0iODAiIGZpbGw9IndoaXRlIiBzdHJva2U9IiNDNUEwNTkiIHN0cm9rZS13aWR0aD0iMTQiLz4KICA8dGV4dCB4PSIyNTYiIHk9IjI5NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IidHZW9yZ2lhJywgc2VyaWYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LXNpemU9IjIxMCI+CiAgICA8dHNwYW4gZmlsbD0iIzA2NEUzQiIgZHg9Ii01Ij5BPC90c3Bhbj4KICAgIDx0c3BhbiBmaWxsPSIjNTgxQzg3IiBkeD0iMTUiPk08L3RzcGFuPgogIDwvdGV4dD4KICA8cmVjdCB4PSIxNzYiIHk9IjM0MCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxMCIgcng9IjUiIGZpbGw9IiNDNUEwNTkiLz4KPC9zdmc+";

const BRAND_BANNER = "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=1600&auto=format&fit=crop";

export const INITIAL_SETTINGS: Settings = {
  storeName: "ART&MODA&CASA",
  logo: BRAND_LOGO,
  banner: BRAND_BANNER,
  primaryColor: "#064E3B", // Verde Esmeralda
  backgroundColor: "#f0fdf4", // Mint Mist
  cardColor: "#ffffff", 
  whatsappNumber: "5596984306344", 
  pixKey: "5596984306344", 
  pixInstructions: "Pagamento seguro via PIX para ART&MODA&CASA. Envie o comprovante para nosso WhatsApp para liberação imediata. Sua peça exclusiva será separada com carinho.",
  enableNegotiation: true,
  maxInstallments: 12,
  enableFloatingWA: true,
  msgNegotiation: "Olá! Vi a peça {produto} na ART&MODA&CASA e gostaria de negociar o valor de R$ {preco}.",
  msgFeedback: "Olá ART&MODA&CASA! Estou encantado com minha nova peça de curadoria.",
  msgShareApp: "Confira a ART&MODA&CASA! Curadoria exclusiva de peças autorais: {link}"
};

export const MOCK_CATEGORIES: Category[] = [
  { id: '1', name: 'Curadoria da Semana', order: 0 },
  { id: '2', name: 'Arte & Décor', order: 1 },
  { id: '3', name: 'Moda Autoral', order: 2 },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '101',
    name: 'Vaso Cerâmica Minimal',
    description: 'Peça artesanal exclusiva com acabamento fosco. Uma obra de arte para seu ambiente.',
    price: 389.90,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=600&fit=crop',
    categoryId: '2',
    active: true,
    order: 0,
    stock: 3
  },
  {
    id: '102',
    name: 'Tote Bag ART&MODA&CASA',
    description: 'Confeccionada em lona premium com estampa de artista local. Praticidade e estilo.',
    price: 159.00,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=600&fit=crop',
    categoryId: '3',
    active: true,
    order: 1,
    stock: 15
  }
];

export const MOCK_USERS: User[] = [
  { id: 'admin1', email: 'admin@zap.com', name: 'ART&MODA&CASA Admin', role: UserRole.ADMIN },
  { id: 'client1', email: 'cliente@exemplo.com', name: 'Amante da Arte', role: UserRole.CLIENT }
];

export const ADMIN_CREDENTIALS_DEFAULT = {
  email: 'admin@zap.com',
  password: '1234' 
};
