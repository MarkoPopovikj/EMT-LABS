import { useEffect, useState } from 'react';
import { countryApi } from '../api/countryApi';
import type { Country } from '../api/types/country';

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    countryApi
      .findAll()
      .then((data) => {
        if (active) setCountries(data);
      })
      .catch((err) => {
        if (active) setError(err?.message ?? 'Failed to load countries');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { countries, loading, error };
}
