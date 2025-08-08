import { supabase, PhoneWithPrices, calculateLowestPrice, calculateHighestDiscount } from '../lib/supabase';
import { mockPhones, mockRetailers, mockPrices } from '../data/mockData';

// Cache for mock data to prevent repeated processing
let cachedMockPhones: any[] | null = null;

export class PhoneService {
  // Check if Supabase is properly configured
  private static isSupabaseConfigured(): boolean {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
    return !!(url && key && url !== 'placeholder' && key !== 'placeholder');
  }

  // Get all phones with their prices
  static async getAllPhones(): Promise<PhoneWithPrices[]> {
    if (!this.isSupabaseConfigured()) {
      console.log('Using mock data - Supabase not configured');
      return this.getMockPhonesWithPrices();
    }

    try {
      const { data: phones, error } = await supabase
        .from('phones')
        .select('*')
        .eq('india_availability', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching phones:', error);
        return this.getMockPhonesWithPrices();
      }

      // Get prices for each phone
      const phonesWithPrices = await Promise.all(
        phones.map(async (phone) => {
          const { data: prices } = await supabase
            .from('prices')
            .select(`
              *,
              retailer:retailers (*)
            `)
            .eq('phone_id', phone.id);

          return {
            ...phone,
            prices: prices || [],
            lowest_price: calculateLowestPrice(prices || []),
            highest_discount: calculateHighestDiscount(prices || [])
          };
        })
      );

      return phonesWithPrices;
    } catch (error) {
      console.error('Supabase connection error:', error);
      return this.getMockPhonesWithPrices();
    }
  }

  // Get phone by slug
  static async getPhoneBySlug(slug: string): Promise<PhoneWithPrices | null> {
    if (!this.isSupabaseConfigured()) {
      return this.getMockPhoneBySlug(slug);
    }

    try {
      const { data: phone, error } = await supabase
        .from('phones')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error) {
        console.error('Error fetching phone:', error);
        return this.getMockPhoneBySlug(slug);
      }

      // Get prices for this phone
      const { data: prices } = await supabase
        .from('prices')
        .select(`
          *,
          retailer:retailers (*)
        `)
        .eq('phone_id', phone.id);

      const phoneWithPrices = {
        ...phone,
        prices: prices || [],
        lowest_price: calculateLowestPrice(prices || []),
        highest_discount: calculateHighestDiscount(prices || [])
      };

      return phoneWithPrices;
    } catch (error) {
      console.error('Supabase connection error:', error);
      return this.getMockPhoneBySlug(slug);
    }
  }

  // Search phones
  static async searchPhones(query: string): Promise<PhoneWithPrices[]> {
    if (!this.isSupabaseConfigured()) {
      return this.getMockSearchResults(query);
    }

    try {
      const { data: phones, error } = await supabase
        .from('phones')
        .select('*')
        .or(`brand.ilike.%${query}%,model.ilike.%${query}%`)
        .eq('india_availability', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error searching phones:', error);
        return this.getMockSearchResults(query);
      }

      // Get prices for each phone
      const phonesWithPrices = await Promise.all(
        phones.map(async (phone) => {
          const { data: prices } = await supabase
            .from('prices')
            .select(`
              *,
              retailer:retailers (*)
            `)
            .eq('phone_id', phone.id);

          return {
            ...phone,
            prices: prices || [],
            lowest_price: calculateLowestPrice(prices || []),
            highest_discount: calculateHighestDiscount(prices || [])
          };
        })
      );

      return phonesWithPrices;
    } catch (error) {
      console.error('Supabase connection error:', error);
      return this.getMockSearchResults(query);
    }
  }

  // Get unique brands
  static async getBrands(): Promise<string[]> {
    if (!this.isSupabaseConfigured()) {
      const uniqueBrands = [...new Set(mockPhones.map(p => p.brand))];
      return uniqueBrands.sort();
    }

    try {
      const { data: brands, error } = await supabase
        .from('phones')
        .select('brand')
        .eq('india_availability', true);

      if (error) {
        console.error('Error fetching brands:', error);
        const uniqueBrands = [...new Set(mockPhones.map(p => p.brand))];
        return uniqueBrands.sort();
      }

      const uniqueBrands = [...new Set(brands.map(b => b.brand))];
      return uniqueBrands.sort();
    } catch (error) {
      console.error('Supabase connection error:', error);
      const uniqueBrands = [...new Set(mockPhones.map(p => p.brand))];
      return uniqueBrands.sort();
    }
  }

  // Get deals with phone and retailer details
  static async getDeals(): Promise<any[]> {
    if (!this.isSupabaseConfigured()) {
      return this.getMockDeals();
    }

    try {
      const { data: deals, error } = await supabase
        .from('deals')
        .select(`
          *,
          phone:phones (*),
          retailer:retailers (*)
        `)
        .eq('is_active', true)
        .gte('valid_until', new Date().toISOString())
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching deals:', error);
        return this.getMockDeals();
      }

      return deals;
    } catch (error) {
      console.error('Supabase connection error:', error);
      return this.getMockDeals();
    }
  }

  // Mock data fallback methods
  private static getMockPhonesWithPrices(): PhoneWithPrices[] {
    // Return cached data if available
    if (cachedMockPhones) {
      return cachedMockPhones;
    }
    
    const result = mockPhones.map(phone => {
      const phonePrices = mockPrices.filter(p => p.phoneId === phone.id);
      const pricesWithRetailers = phonePrices.map(price => ({
        id: parseInt(price.id),
        phone_id: parseInt(price.phoneId),
        retailer_id: parseInt(price.retailerId),
        current_price_inr: price.currentPrice,
        original_price_inr: price.originalPrice,
        discount_percent: price.discount ? (price.discount / price.originalPrice) * 100 : 0,
        availability_status: price.inStock ? 'in_stock' : 'out_of_stock',
        last_updated: price.lastUpdated,
        retailer: {
          id: parseInt(price.retailerId),
          name: mockRetailers.find(r => r.id === price.retailerId)?.name || '',
          display_name: mockRetailers.find(r => r.id === price.retailerId)?.name || '',
          display_name_hindi: mockRetailers.find(r => r.id === price.retailerId)?.nameHindi || null,
          base_url: mockRetailers.find(r => r.id === price.retailerId)?.url || '',
          logo_url: null,
          is_indian_retailer: true,
          commission_rate: null,
          rating: mockRetailers.find(r => r.id === price.retailerId)?.rating || null,
          created_at: new Date().toISOString()
        }
      }));

      return {
        id: parseInt(phone.id),
        brand: phone.brand,
        model: phone.model,
        slug: phone.id.toLowerCase().replace(/\s+/g, '-'),
        specifications: phone.specifications,
        images: [phone.image],
        launch_date: phone.launchDate,
        india_availability: phone.availability,
        launch_price_inr: phone.launchPrice,
        rating: phone.rating,
        review_count: phone.reviewCount,
        created_at: new Date().toISOString(),
        updated_at: null,
        prices: pricesWithRetailers,
        lowest_price: phonePrices.length > 0 ? Math.min(...phonePrices.map(p => p.currentPrice)) : 0,
        highest_discount: phonePrices.length > 0 ? Math.max(...phonePrices.map(p => (p.discount || 0) / p.originalPrice * 100)) : 0
      };
    });
    
    // Cache the processed data
    cachedMockPhones = result;
    return result;
  }

  private static getMockPhoneBySlug(slug: string): PhoneWithPrices | null {
    const phones = this.getMockPhonesWithPrices();
    return phones.find(phone => phone.slug === slug) || null;
  }

  private static getMockSearchResults(query: string): PhoneWithPrices[] {
    const phones = this.getMockPhonesWithPrices();
    return phones.filter(phone => 
      phone.brand.toLowerCase().includes(query.toLowerCase()) ||
      phone.model.toLowerCase().includes(query.toLowerCase())
    );
  }

  private static getMockDeals(): any[] {
    // Return mock deals data
    return [];
  }
}