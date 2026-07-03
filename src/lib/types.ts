export type ServiceType = "delivery" | "pickup" | "dinein";

export interface Cuisine {
  id: string;
  name: string;
  emoji: string;
  image: string;
}

export interface City {
  id: string;
  name: string;
  image: string;
  totalRestaurants: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  popular?: boolean;
}

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  image: string;
  coverImage: string;
  cuisines: string[];
  rating: number;
  totalReviews: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  city: string;
  address: string;
  promo?: string;
  services: ServiceType[];
  menu: MenuItem[];
}

export interface CartItem {
  menuItem: MenuItem;
  restaurantId: string;
  restaurantName: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: string;
  phone: string;
  paymentMethod: string;
  status: "pending" | "confirmed" | "on_the_way" | "delivered";
  createdAt: string;
}
