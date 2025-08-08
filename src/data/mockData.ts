import { Retailer, Deal, Review } from '../types/types';

export const mockRetailers: Retailer[] = [
  { id: '1', name: 'Amazon.in', nameHindi: 'अमेज़न', logo: '🛒', url: 'https://amazon.in', isIndianRetailer: true, rating: 4.2 },
  { id: '2', name: 'Flipkart', nameHindi: 'फ्लिपकार्ट', logo: '🛍️', url: 'https://flipkart.com', isIndianRetailer: true, rating: 4.1 },
  { id: '3', name: 'Croma', nameHindi: 'क्रोमा', logo: '🏪', url: 'https://croma.com', isIndianRetailer: true, rating: 4.0 },
  { id: '4', name: 'Reliance Digital', nameHindi: 'रिलायंस डिजिटल', logo: '🏬', url: 'https://reliancedigital.in', isIndianRetailer: true, rating: 3.9 },
  { id: '5', name: 'Vijay Sales', nameHindi: 'विजय सेल्स', logo: '🛒', url: 'https://vijaysales.com', isIndianRetailer: true, rating: 3.8 },
  { id: '6', name: 'Poorvika', nameHindi: 'पूर्विका', logo: '📱', url: 'https://poorvika.com', isIndianRetailer: true, rating: 4.0 }
];

export const mockPhones = [
  {
    id: '1',
    brand: 'Apple',
    model: 'iPhone 15 Pro Max',
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg',
    launchPrice: 134900,
    specifications: {
      display: '6.7" Super Retina XDR',
      processor: 'A17 Pro',
      ram: '8GB',
      storage: '256GB',
      camera: '48MP Triple',
      battery: '4441mAh',
      os: 'iOS 17'
    },
    highlights: ['Titanium Build', 'Action Button', 'USB-C', '120Hz Display'],
    launchDate: '2023-09-22',
    availability: true,
    rating: 4.5,
    reviewCount: 2450
  },
  {
    id: '2',
    brand: 'Samsung',
    model: 'Galaxy S24 Ultra',
    image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
    launchPrice: 124999,
    specifications: {
      display: '6.8" Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12GB',
      storage: '256GB',
      camera: '200MP Quad',
      battery: '5000mAh',
      os: 'Android 14'
    },
    highlights: ['S Pen', 'AI Features', '100x Zoom', 'Titanium Frame'],
    launchDate: '2024-01-24',
    availability: true,
    rating: 4.4,
    reviewCount: 1850
  },
  {
    id: '3',
    brand: 'OnePlus',
    model: 'OnePlus 12',
    image: 'https://images.pexels.com/photos/1616470/pexels-photo-1616470.jpeg',
    launchPrice: 64999,
    specifications: {
      display: '6.82" LTPO AMOLED',
      processor: 'Snapdragon 8 Gen 3',
      ram: '12GB',
      storage: '256GB',
      camera: '50MP Triple',
      battery: '5400mAh',
      os: 'OxygenOS 14'
    },
    highlights: ['120Hz Display', 'Hasselblad Camera', '100W Charging', 'Premium Build'],
    launchDate: '2024-01-23',
    availability: true,
    rating: 4.3,
    reviewCount: 920
  },
  {
    id: '4',
    brand: 'Xiaomi',
    model: 'Xiaomi 14',
    image: 'https://images.pexels.com/photos/1006293/pexels-photo-1006293.jpeg',
    launchPrice: 54999,
    specifications: {
      display: '6.36" LTPO AMOLED',
      processor: 'Snapdragon 8 Gen 3',
      ram: '8GB',
      storage: '256GB',
      camera: '50MP Triple Leica',
      battery: '4610mAh',
      os: 'HyperOS'
    },
    highlights: ['Leica Camera', 'Compact Design', '90W Charging', 'IP68 Rating'],
    launchDate: '2024-03-07',
    availability: true,
    rating: 4.2,
    reviewCount: 675
  },
  {
    id: '5',
    brand: 'Realme',
    model: 'Realme GT 6',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    launchPrice: 37999,
    specifications: {
      display: '6.78" LTPO AMOLED',
      processor: 'Snapdragon 8s Gen 3',
      ram: '8GB',
      storage: '256GB',
      camera: '50MP Triple',
      battery: '5500mAh',
      os: 'Realme UI 5.0'
    },
    highlights: ['120W Charging', 'AI Photography', 'Gaming Performance', 'Premium Design'],
    launchDate: '2024-06-20',
    availability: true,
    rating: 4.1,
    reviewCount: 450
  },
  {
    id: '6',
    brand: 'Nothing',
    model: 'Nothing Phone (2a)',
    image: 'https://images.pexels.com/photos/4271927/pexels-photo-4271927.jpeg',
    launchPrice: 23999,
    specifications: {
      display: '6.7" AMOLED',
      processor: 'MediaTek Dimensity 7200 Pro',
      ram: '8GB',
      storage: '128GB',
      camera: '50MP Dual',
      battery: '5000mAh',
      os: 'Nothing OS 2.5'
    },
    highlights: ['Unique Glyph Interface', 'Clean Android', 'Transparent Design', 'Great Value'],
    launchDate: '2024-03-05',
    availability: true,
    rating: 4.0,
    reviewCount: 320
  }
];

export const mockPrices = [
  // iPhone 15 Pro Max prices
  { id: '1', phoneId: '1', retailerId: '1', currentPrice: 129900, originalPrice: 134900, discount: 5000, inStock: true, lastUpdated: '2024-12-18T10:30:00Z' },
  { id: '2', phoneId: '1', retailerId: '2', currentPrice: 131900, originalPrice: 134900, discount: 3000, inStock: true, lastUpdated: '2024-12-18T09:15:00Z' },
  { id: '3', phoneId: '1', retailerId: '3', currentPrice: 134900, originalPrice: 134900, discount: 0, inStock: false, lastUpdated: '2024-12-18T08:00:00Z' },
  
  // Galaxy S24 Ultra prices
  { id: '4', phoneId: '2', retailerId: '1', currentPrice: 119999, originalPrice: 124999, discount: 5000, inStock: true, lastUpdated: '2024-12-18T11:00:00Z' },
  { id: '5', phoneId: '2', retailerId: '2', currentPrice: 117999, originalPrice: 124999, discount: 7000, inStock: true, lastUpdated: '2024-12-18T10:45:00Z' },
  { id: '6', phoneId: '2', retailerId: '3', currentPrice: 122999, originalPrice: 124999, discount: 2000, inStock: true, lastUpdated: '2024-12-18T09:30:00Z' },

  // OnePlus 12 prices
  { id: '7', phoneId: '3', retailerId: '1', currentPrice: 62999, originalPrice: 64999, discount: 2000, inStock: true, lastUpdated: '2024-12-18T10:15:00Z' },
  { id: '8', phoneId: '3', retailerId: '2', currentPrice: 61999, originalPrice: 64999, discount: 3000, inStock: true, lastUpdated: '2024-12-18T11:30:00Z' },
  
  // Xiaomi 14 prices
  { id: '9', phoneId: '4', retailerId: '1', currentPrice: 52999, originalPrice: 54999, discount: 2000, inStock: true, lastUpdated: '2024-12-18T09:45:00Z' },
  { id: '10', phoneId: '4', retailerId: '2', currentPrice: 51999, originalPrice: 54999, discount: 3000, inStock: true, lastUpdated: '2024-12-18T10:00:00Z' },

  // Realme GT 6 prices
  { id: '11', phoneId: '5', retailerId: '1', currentPrice: 35999, originalPrice: 37999, discount: 2000, inStock: true, lastUpdated: '2024-12-18T08:30:00Z' },
  { id: '12', phoneId: '5', retailerId: '2', currentPrice: 34999, originalPrice: 37999, discount: 3000, inStock: true, lastUpdated: '2024-12-18T11:15:00Z' },

  // Nothing Phone (2a) prices
  { id: '13', phoneId: '6', retailerId: '1', currentPrice: 22999, originalPrice: 23999, discount: 1000, inStock: true, lastUpdated: '2024-12-18T10:45:00Z' },
  { id: '14', phoneId: '6', retailerId: '2', currentPrice: 22499, originalPrice: 23999, discount: 1500, inStock: true, lastUpdated: '2024-12-18T09:00:00Z' }
];

export const mockDeals = [
  {
    id: '1',
    phoneId: '2',
    retailerId: '2',
    dealType: 'festival_offer',
    title: 'New Year Special - Extra ₹5,000 Off',
    titleHindi: 'नए साल का स्पेशल - अतिरिक्त ₹5,000 छूट',
    discountAmount: 5000,
    validUntil: '2025-01-05',
    terms: 'Valid on HDFC Bank cards only'
  },
  {
    id: '2',
    phoneId: '5',
    retailerId: '1',
    dealType: 'cashback',
    title: '₹2,000 Cashback on Amazon Pay',
    titleHindi: 'अमेज़न पे पर ₹2,000 कैशबैक',
    discountAmount: 2000,
    validUntil: '2024-12-31',
    terms: 'Min transaction ₹25,000'
  },
  {
    id: '3',
    phoneId: '3',
    retailerId: '2',
    dealType: 'exchange',
    title: 'Exchange Offer up to ₹8,000',
    titleHindi: 'एक्सचेंज ऑफर ₹8,000 तक',
    discountAmount: 8000,
    validUntil: '2024-12-25',
    terms: 'Old phone required'
  }
];

export const mockReviews = [
  {
    id: '1',
    phoneId: '1',
    userId: '1',
    userName: 'Rajesh Kumar',
    rating: 5,
    comment: 'Excellent phone! Camera quality is outstanding and build quality is premium. Worth the price!',
    isVerifiedPurchase: true,
    date: '2024-12-15',
    helpful: 45
  },
  {
    id: '2',
    phoneId: '2',
    userId: '2',
    userName: 'Priya Sharma',
    rating: 4,
    comment: 'Great performance and display. S Pen is very useful for work. Battery life could be better.',
    isVerifiedPurchase: true,
    date: '2024-12-10',
    helpful: 32
  },
  {
    id: '3',
    phoneId: '3',
    userId: '3',
    userName: 'Arjun Patel',
    rating: 4,
    comment: 'Smooth performance and fast charging. Good value for money. Camera quality is impressive.',
    isVerifiedPurchase: true,
    date: '2024-12-08',
    helpful: 28
  }
];