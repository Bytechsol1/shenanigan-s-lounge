export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Appetizers' | 'Entrees' | 'Cocktails' | 'Non-Alcoholic' | 'Dessert';
  imageUrl: string;
  popular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  cityStateZip: string;
  phone: string;
  website: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  category: 'Food' | 'Drink' | 'Interior' | 'Exterior';
}