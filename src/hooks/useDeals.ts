import { useState, useEffect } from 'react';
import { PhoneService } from '../services/phoneService';

export function useDeals() {
  const [deals, setDeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        setLoading(true);
        const data = await PhoneService.getDeals();
        setDeals(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch deals');
        console.error('Error fetching deals:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  const refetch = async () => {
    setLoading(true);
    try {
      const data = await PhoneService.getDeals();
      setDeals(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch deals');
      console.error('Error fetching deals:', err);
    } finally {
      setLoading(false);
    }
  };

  return { deals, loading, error, refetch };
}