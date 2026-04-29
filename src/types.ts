export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  isNew?: boolean;
  isLimited?: boolean;
  specs?: {
    breathability: number;
    compression: number;
  };
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type View = 'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'profile';
