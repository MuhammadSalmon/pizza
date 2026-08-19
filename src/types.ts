export type CategoryId = 'pizzas' | 'combos' | 'snacks' | 'desserts' | 'drinks' | 'sauces' | 'merch';

export type DoughType = 'traditional' | 'thin';
export type PizzaSize = 25 | 30 | 35; // cm
export type CrustType = 'standard' | 'cheese' | 'hotdog';

export interface ExtraTopping {
  id: string;
  name: string;
  nameTj?: string;
  price: number; // in TJS
  image: string;
  category?: string;
}

export interface RemovableIngredient {
  id: string;
  name: string;
  removable?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  nameTj?: string;
  nameEn?: string;
  description: string;
  descriptionTj?: string;
  descriptionEn?: string;
  price: number; // base price in TJS
  category: CategoryId;
  image: string;
  isPizza?: boolean;
  isCustomHalf?: boolean;
  badge?: 'ХИТ' | 'НОВИНКА' | '100% ХАЛЯЛЬ' | 'ВЫГОДА' | 'ОСТРОЕ' | 'ДЕТЯМ' | 'VEGAN';
  tags: ('halal' | 'spicy' | 'vegetarian' | 'hit' | 'new' | 'no-pork' | 'kids')[];
  weight?: string;
  calories?: number;
  proteins?: number;
  fats?: number;
  carbs?: number;
  availableSizes?: PizzaSize[];
  availableDoughs?: DoughType[];
  extraToppings?: ExtraTopping[];
  removableIngredients?: RemovableIngredient[];
  comboItemsCount?: number;
}

export interface CartItemOption {
  size?: PizzaSize;
  dough?: DoughType;
  crust?: CrustType;
  crustPrice?: number;
  removedIngredients?: string[];
  addedToppings?: ExtraTopping[];
  halfAndHalf?: {
    left: { id: string; name: string; image: string };
    right: { id: string; name: string; image: string };
  };
}

export interface CartItem {
  cartItemId: string;
  item: MenuItem;
  quantity: number;
  options?: CartItemOption;
  totalUnitPrice: number;
}

export interface DodoStory {
  id: string;
  title: string;
  previewImage: string;
  viewsCount?: string;
  badge?: string;
  slides: {
    id: string;
    image: string;
    headline: string;
    description: string;
    buttonText?: string;
    buttonAction?: 'menu' | 'combo' | 'halal' | 'webcam' | 'coins';
    tag?: string;
  }[];
}

export interface RestaurantLocation {
  id: string;
  name: string;
  address: string;
  district: string;
  hours: string;
  phone: string;
  features: string[];
  image: string;
  rating: number;
  reviewsCount: number;
  is24h?: boolean;
  coordinates: { lat: number; lng: number };
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed' | 'free_item';
  value: number; // e.g. 20 for 20% or 15 for 15 TJS
  minOrderAmount: number;
  description: string;
}

export type OrderStatus = 'accepted' | 'preparing' | 'in_oven' | 'packing' | 'delivering' | 'delivered';

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  discount: number;
  coinsSpent: number;
  coinsEarned: number;
  deliveryFee: number;
  total: number;
  deliveryType: 'delivery' | 'pickup';
  address?: {
    street: string;
    house: string;
    apartment?: string;
    entrance?: string;
    floor?: string;
    intercom?: string;
    comment?: string;
  };
  pickupLocationId?: string;
  scheduledTime?: string;
  customer: {
    name: string;
    phone: string;
  };
  paymentMethod: 'cash' | 'card_online' | 'korti_milli' | 'alif_dc';
  cashChangeFrom?: string;
  estimatedMinutes: number;
}

export interface UserProfile {
  name: string;
  phone: string;
  dodoCoins: number;
  savedAddresses: {
    id: string;
    title: string;
    fullAddress: string;
  }[];
  referralCode: string;
}
