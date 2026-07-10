/**
 * Server-side source of truth for restaurants and menu prices.
 * Order pricing is ALWAYS computed from this data — prices sent by a
 * client are never trusted. Item ids must match the frontend seed data
 * (src/lib/data.ts); in a production system both would come from the DB.
 */

export type ServiceType = "delivery" | "pickup" | "dinein";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  popular?: boolean;
}

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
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

const menuFor = (prefix: string): MenuItem[] => [
  { id: `${prefix}-1`, name: "Kacchi Biryani (Mutton)", description: "Fragrant basmati rice slow-cooked with tender mutton, potatoes and signature spices.", price: 320, category: "Biryani & Rice", popular: true },
  { id: `${prefix}-2`, name: "Chicken Biryani", description: "Classic chicken biryani with aromatic rice, served with borhani salad.", price: 240, category: "Biryani & Rice", popular: true },
  { id: `${prefix}-3`, name: "Morog Polao", description: "Traditional Bangladeshi chicken polao with rich, buttery rice.", price: 260, category: "Biryani & Rice" },
  { id: `${prefix}-4`, name: "Beef Cheese Burger", description: "Juicy beef patty with melted cheddar, lettuce, tomato and house sauce.", price: 280, category: "Burgers", popular: true },
  { id: `${prefix}-5`, name: "Crispy Chicken Burger", description: "Crunchy fried chicken fillet with mayo and pickles in a brioche bun.", price: 220, category: "Burgers" },
  { id: `${prefix}-6`, name: "Margherita Pizza (9\")", description: "Fresh mozzarella, basil and tomato sauce on a hand-tossed crust.", price: 450, category: "Pizza" },
  { id: `${prefix}-7`, name: "BBQ Chicken Pizza (9\")", description: "Smoky BBQ chicken, onions and mozzarella.", price: 550, category: "Pizza" },
  { id: `${prefix}-8`, name: "Chicken Fried Rice", description: "Wok-fried rice with chicken, egg and vegetables.", price: 180, category: "Chinese" },
  { id: `${prefix}-9`, name: "Chicken Chow Mein", description: "Stir-fried noodles with chicken and crunchy vegetables.", price: 200, category: "Chinese" },
  { id: `${prefix}-10`, name: "Seekh Kebab (4 pcs)", description: "Char-grilled minced beef kebabs with mint chutney.", price: 260, category: "Kebab & Grill" },
  { id: `${prefix}-11`, name: "Chicken Tikka (6 pcs)", description: "Tandoori-marinated chicken chunks, grilled to perfection.", price: 240, category: "Kebab & Grill" },
  { id: `${prefix}-12`, name: "Chocolate Fudge Cake", description: "Rich, moist chocolate cake with fudge frosting.", price: 160, category: "Desserts" },
  { id: `${prefix}-13`, name: "Firni", description: "Traditional creamy rice pudding with cardamom and nuts.", price: 90, category: "Desserts" },
  { id: `${prefix}-14`, name: "Borhani", description: "Spiced yogurt drink — the classic biryani companion.", price: 60, category: "Drinks" },
  { id: `${prefix}-15`, name: "Cold Coffee", description: "Iced blended coffee topped with cream.", price: 150, category: "Drinks" },
];

export const restaurants: Restaurant[] = [
  { id: "r1", slug: "sultans-dine-dhanmondi", name: "Sultan's Kacchi House", city: "dhaka", cuisines: ["kacchi", "biryani", "bangladeshi"], rating: 4.7, totalReviews: 2843, deliveryTime: "30-40 min", deliveryFee: 30, minOrder: 200, address: "House 12, Road 7, Dhanmondi, Dhaka", promo: "20% OFF up to ৳100", services: ["delivery", "pickup", "dinein"], menu: menuFor("r1") },
  { id: "r2", slug: "pizza-mia-gulshan", name: "Pizza Mia", city: "dhaka", cuisines: ["pizza", "fastfood"], rating: 4.5, totalReviews: 1560, deliveryTime: "25-35 min", deliveryFee: 40, minOrder: 300, address: "Gulshan Avenue, Gulshan 1, Dhaka", promo: "Free delivery over ৳500", services: ["delivery", "pickup"], menu: menuFor("r2") },
  { id: "r3", slug: "burger-lab-banani", name: "Burger Lab", city: "dhaka", cuisines: ["burger", "fastfood"], rating: 4.6, totalReviews: 3211, deliveryTime: "20-30 min", deliveryFee: 25, minOrder: 150, address: "Road 11, Banani, Dhaka", promo: "Buy 1 Get 1 on Classic Burger", services: ["delivery", "pickup", "dinein"], menu: menuFor("r3") },
  { id: "r4", slug: "dragon-wok-uttara", name: "Dragon Wok", city: "dhaka", cuisines: ["chinese"], rating: 4.3, totalReviews: 890, deliveryTime: "35-45 min", deliveryFee: 35, minOrder: 250, address: "Sector 7, Uttara, Dhaka", services: ["delivery", "dinein"], menu: menuFor("r4") },
  { id: "r5", slug: "kebab-king-mirpur", name: "Kebab King", city: "dhaka", cuisines: ["kebab", "bangladeshi"], rating: 4.4, totalReviews: 1275, deliveryTime: "30-40 min", deliveryFee: 30, minOrder: 200, promo: "15% OFF on Grill Platters", address: "Mirpur 10, Dhaka", services: ["delivery", "pickup"], menu: menuFor("r5") },
  { id: "r6", slug: "cafe-mocha-dhanmondi", name: "Café Mocha", city: "dhaka", cuisines: ["coffee", "dessert"], rating: 4.8, totalReviews: 967, deliveryTime: "15-25 min", deliveryFee: 20, minOrder: 100, address: "Satmasjid Road, Dhanmondi, Dhaka", services: ["delivery", "pickup", "dinein"], menu: menuFor("r6") },
  { id: "r7", slug: "mezban-chattogram", name: "Mezban Haile Aiyun", city: "chattogram", cuisines: ["bangladeshi", "kacchi"], rating: 4.6, totalReviews: 2104, deliveryTime: "35-45 min", deliveryFee: 30, minOrder: 250, promo: "10% OFF first order", address: "GEC Circle, Chattogram", services: ["delivery", "dinein"], menu: menuFor("r7") },
  { id: "r8", slug: "panshi-sylhet", name: "Panshi Restaurant", city: "sylhet", cuisines: ["bangladeshi", "biryani"], rating: 4.5, totalReviews: 1893, deliveryTime: "25-35 min", deliveryFee: 25, minOrder: 150, address: "Zindabazar, Sylhet", services: ["delivery", "pickup", "dinein"], menu: menuFor("r8") },
  { id: "r9", slug: "sweet-treats-dhaka", name: "Sweet Treats Bakery", city: "dhaka", cuisines: ["dessert", "coffee"], rating: 4.7, totalReviews: 654, deliveryTime: "20-30 min", deliveryFee: 30, minOrder: 100, promo: "Free cupcake over ৳400", address: "Bashundhara R/A, Dhaka", services: ["delivery", "pickup"], menu: menuFor("r9") },
  { id: "r10", slug: "crispy-crust-khulna", name: "Crispy Crust", city: "khulna", cuisines: ["pizza", "burger", "fastfood"], rating: 4.2, totalReviews: 432, deliveryTime: "30-40 min", deliveryFee: 30, minOrder: 200, address: "Shibbari More, Khulna", services: ["delivery", "dinein"], menu: menuFor("r10") },
  { id: "r11", slug: "star-kabab-dhaka", name: "Star Kabab & Restaurant", city: "dhaka", cuisines: ["kebab", "biryani", "bangladeshi"], rating: 4.4, totalReviews: 3876, deliveryTime: "25-35 min", deliveryFee: 25, minOrder: 150, address: "Elephant Road, Dhaka", services: ["delivery", "pickup", "dinein"], menu: menuFor("r11") },
  { id: "r12", slug: "green-bowl-gulshan", name: "Green Bowl", city: "dhaka", cuisines: ["fastfood", "coffee"], rating: 4.6, totalReviews: 512, deliveryTime: "20-30 min", deliveryFee: 35, minOrder: 200, promo: "Healthy combo — ৳299", address: "Gulshan 2 Circle, Dhaka", services: ["delivery", "pickup"], menu: menuFor("r12") },
];

export function findMenuItem(
  itemId: string
): { restaurant: Restaurant; item: MenuItem } | null {
  for (const restaurant of restaurants) {
    const item = restaurant.menu.find((m) => m.id === itemId);
    if (item) return { restaurant, item };
  }
  return null;
}

export function findRestaurantBySlug(slug: string): Restaurant | undefined {
  return restaurants.find((r) => r.slug === slug);
}
