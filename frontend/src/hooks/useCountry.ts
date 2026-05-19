import { useEffect, useState } from 'react';
import { countryApi } from '../api/countryApi';
import type { Country } from '../api/types/country';

export function useCountry(id: number | undefined) {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id === undefined || Number.isNaN(id)) {
      setLoading(false);
      setError('Invalid id');
      return;
    }
    let active = true;
    setLoading(true);
    setError(null);
    countryApi
      .findById(id)
      .then((data) => {
        if (active) setCountry(data);
      })
      .catch((err) => {
        if (active) setError(err?.response?.data?.message ?? err?.message ?? 'Failed to load country');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { country, loading, error };
}
