import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not found. Using mock data mode.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  }
);

// Basic types for the application
export interface Phone {
  id: number;
  brand: string;
  model: string;
  slug: string;
  specifications: any;
  images: string[];
  launch_date: string | null;
  india_availability: boolean;
  launch_price_inr: number | null;
  rating: number | null;
  review_count: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface Retailer {
  id: number;
  name: string;
  display_name: string;
  display_name_hindi: string | null;
  base_url: string;
  logo_url: string | null;
  is_indian_retailer: boolean;
  commission_rate: number | null;
  rating: number | null;
  created_at: string;
}

export interface Price {
  id: number;
  phone_id: number | null;
  retailer_id: number | null;
  current_price_inr: number;
  original_price_inr: number | null;
  discount_percent: number | null;
  availability_status: string;
  last_updated: string;
}

export interface PriceAlert {
  id: number;
  user_id: string | null;
  phone_id: number | null;
  target_price_inr: number;
  isActive: boolean;
  email: string;
  phone_number: string | null;
  notification_method: string | null;
  created_at: string;
}

// Enhanced types for joined queries
export interface PhoneWithPrices extends Phone {
  prices: (Price & { retailer: Retailer })[];
  lowest_price: number;
  highest_discount: number;
}

// Helper functions for price calculations
export const calculateLowestPrice = (prices: Price[]): number => {
  if (prices.length === 0) return 0;
  return Math.min(...prices.filter(p => p.current_price_inr).map(p => p.current_price_inr));
};

export const calculateHighestDiscount = (prices: Price[]): number => {
  if (prices.length === 0) return 0;
  return Math.max(...prices.filter(p => p.discount_percent).map(p => p.discount_percent || 0));
};

export const formatIndianPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
};