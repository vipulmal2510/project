import { useState, useEffect } from 'react';
import { PhoneService } from '../services/phoneService';
import { Phone } from '../lib/supabase';

export interface PhoneWithPrices extends Phone {
  prices: any[];
  lowest_price: number;
  highest_discount: number;
}

export function usePhones() {
  const [phones, setPhones] = useState<PhoneWithPrices[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPhones = async () => {
      try {
        setLoading(true);
        const data = await PhoneService.getAllPhones();
        setPhones(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch phones');
        console.error('Error fetching phones:', err);
        setPhones([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };

    // Add small delay to prevent rapid re-renders
    const timer = setTimeout(fetchPhones, 100);
    return () => clearTimeout(timer);
  }, []);

  const refetch = async () => {
    setLoading(true);
    try {
      const data = await PhoneService.getAllPhones();
      setPhones(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch phones');
      console.error('Error fetching phones:', err);
      setPhones([]);
    } finally {
      setLoading(false);
    }
  };

  return { phones, loading, error, refetch };
}

export function usePhone(slug: string) {
  const [phone, setPhone] = useState<PhoneWithPrices | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPhone = async () => {
      if (!slug) {
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        const data = await PhoneService.getPhoneBySlug(slug);
        setPhone(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch phone');
        console.error('Error fetching phone:', err);
        setPhone(null);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchPhone, 50);
    return () => clearTimeout(timer);
  }, [slug]);

  return { phone, loading, error };
}

export function useBrands() {
  const [brands, setBrands] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const data = await PhoneService.getBrands();
        setBrands(data);
      } catch (err) {
        console.error('Error fetching brands:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  return { brands, loading };
}