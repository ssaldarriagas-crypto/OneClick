export type Category = 
  | 'gpu'
  | 'cpu'
  | 'ram'
  | 'storage'
  | 'motherboard'
  | 'psu'
  | 'peripherals'
  | 'accessories';

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: Category;
  price: number;
  stock: number;
  condition: 'new' | 'used';
  image: string;
  images: string[];
  description: string;
  specs: Record<string, string>;
  compatibility: {
    socket?: string;
    chipset?: string[];
    ramType?: string;
    formFactor?: string;
    wattage?: number;
  };
  rating: number;
  reviewCount: number;
  reviews: Review[];
  featured?: boolean;
  discount?: number;
}

export interface Review {
  id: number;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CompatibilityCheck {
  cpu?: Product;
  motherboard?: Product;
  ram?: Product;
  gpu?: Product;
  psu?: Product;
  storage?: Product;
}
