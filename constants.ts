import { BusinessInfo, MenuItem, Review, GalleryImage } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Shenanigan's",
  address: "2406 S Cushman St",
  cityStateZip: "Fairbanks, AK 99701",
  phone: "(907) 452-1246",
  website: "http://shenanigansak.localsearch.com",
  coordinates: { lat: 64.82, lng: -147.72 }
};

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah Jenkins',
    rating: 5,
    text: 'First-class experience! The atmosphere is cozy and the cocktails are top-notch. Highly recommend the Fairbanks Frost.',
    date: '2023-10-15'
  },
  {
    id: '2',
    author: 'Mike Ross',
    rating: 4,
    text: 'Better than most places in the Van Horn area. Good burgers and cold beer. Service was a bit busy but friendly.',
    date: '2023-11-02'
  },
  {
    id: '3',
    author: 'Jessica A.',
    rating: 5,
    text: 'A hidden gem in Fairbanks! Great spot to unwind after work.',
    date: '2023-12-10'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    alt: 'Signature Cocktail',
    category: 'Drink'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
    alt: 'Restaurant Interior',
    category: 'Interior'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    alt: 'Gourmet Burger',
    category: 'Food'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
    alt: 'Lounge Exterior Evening',
    category: 'Exterior'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800',
    alt: 'Appetizer Platter',
    category: 'Food'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800',
    alt: 'Bar Counter',
    category: 'Interior'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // Cocktails
  {
    id: 'c1',
    name: 'The Shenanigan',
    description: 'Our house signature. Irish Whiskey, peach schnapps, fresh lemon, and a splash of ginger ale.',
    price: 14,
    category: 'Cocktails',
    imageUrl: 'https://images.unsplash.com/photo-1536935338788-843bb5285246?auto=format&fit=crop&q=80&w=400',
    popular: true
  },
  {
    id: 'c2',
    name: 'Fairbanks Frost',
    description: 'Gin, blue curacao, white chocolate liqueur, and cream. Like a snowy night in a glass.',
    price: 13,
    category: 'Cocktails',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'c3',
    name: 'Midnight Sun Mule',
    description: 'Vodka, lime juice, spicy ginger beer, and mint. Served in a copper mug.',
    price: 12,
    category: 'Cocktails',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400'
  },
  // Appetizers
  {
    id: 'a1',
    name: 'Loaded Totchos',
    description: 'Crispy tater tots topped with melted cheese, bacon bits, sour cream, and green onions.',
    price: 11,
    category: 'Appetizers',
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=400',
    popular: true
  },
  {
    id: 'a2',
    name: 'Alaskan Wings',
    description: '1lb of wings tossed in your choice of Spicy BBQ or Garlic Parmesan.',
    price: 15,
    category: 'Appetizers',
    imageUrl: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'a3',
    name: 'Arctic Crab Dip',
    description: 'Creamy blend of crab meat, cream cheese, and spices served with toasted baguettes.',
    price: 16,
    category: 'Appetizers',
    imageUrl: 'https://images.unsplash.com/photo-1577906096429-f736f9f35961?auto=format&fit=crop&q=80&w=400'
  },
  // Entrees
  {
    id: 'm1',
    name: 'The Cushman Burger',
    description: '1/2lb beef patty, cheddar cheese, caramelized onions, lettuce, tomato, and house sauce on brioche.',
    price: 18,
    category: 'Entrees',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
    popular: true
  },
  {
    id: 'm2',
    name: 'Beer Battered Fish & Chips',
    description: 'Fresh Alaskan Cod, golden fried, served with coleslaw and tartar sauce.',
    price: 22,
    category: 'Entrees',
    imageUrl: 'https://images.unsplash.com/photo-1579208575657-c595a05383b7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'm3',
    name: 'Ribeye Steak Sandwich',
    description: 'Thinly sliced ribeye, provolone, sautéed mushrooms, and onions on a hoagie roll.',
    price: 20,
    category: 'Entrees',
    imageUrl: 'https://images.unsplash.com/photo-1504973960431-1c46b84542d5?auto=format&fit=crop&q=80&w=400'
  },
  // Non-Alcoholic
  {
    id: 'n1',
    name: 'Virgin Mary',
    description: 'Our spicy tomato mix with celery, olives, and lime, minus the vodka.',
    price: 8,
    category: 'Non-Alcoholic',
    imageUrl: 'https://images.unsplash.com/photo-1632935298877-e23886f37803?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'n2',
    name: 'Berry Smash',
    description: 'Muddled fresh berries, mint, lime, and sparkling water.',
    price: 7,
    category: 'Non-Alcoholic',
    imageUrl: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&q=80&w=400'
  },
  // Dessert
  {
    id: 'd1',
    name: 'Lounge Lava Cake',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    price: 10,
    category: 'Dessert',
    imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=400'
  }
];