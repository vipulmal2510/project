export interface Phone {
  id: string;
  brand: string;
  model: string;
  slug?: string;
  image: string;
  images?: string[];
  launchPrice: number;
  specifications: {
    display: string;
    processor: string;
    ram: string;
    storage: string;
    camera: string;
    battery: string;
    os: string;
    colors?: string[];
    [key: string]: any;
  };
  highlights: string[];
  launchDate: string;
  availability: boolean;
  rating: number;
  reviewCount: number;
}

export interface Retailer {
  id: string;
  name: string;
  nameHindi?: string;
  logo: string;
  url: string;
  isIndianRetailer: boolean;
  rating: number;
}

export interface Price {
  id: string;
  phoneId: string;
  retailerId: string;
  currentPrice: number;
  originalPrice: number;
  discount: number;
  inStock: boolean;
  lastUpdated: string;
}

export interface Deal {
  id: string;
  phoneId: string;
  retailerId: string;
  dealType: 'flash_sale' | 'festival_offer' | 'cashback' | 'exchange';
  title: string;
  titleHindi?: string;
  discountAmount: number;
  validUntil: string;
  terms?: string;
}

export interface Review {
  id: string;
  phoneId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  isVerifiedPurchase: boolean;
  date: string;
  helpful: number;
}

export interface PriceAlert {
  id: string;
  phoneId: string;
  targetPrice: number;
  email: string;
  phoneNumber?: string;
  isActive: boolean;
  createdAt: string;
}

export interface CompareItem {
  phone: Phone;
  addedAt: number;
}

export interface User {
  id: string;
  email: string;
  phoneNumber?: string;
  preferredLanguage: 'en' | 'hi';
  createdAt: string;
}