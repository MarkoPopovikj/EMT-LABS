import { useCallback, useEffect, useState } from 'react';
import { countryApi } from '../api/countryApi';
import type { Country, CreateCountryDto } from '../api/types/country';

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await countryApi.findAll();
      setCountries(data);
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e?.message ?? 'Failed to load countries');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    countryApi
      .findAll()
      .then((data) => { if (active) setCountries(data); })
      .catch((err: unknown) => {
        const e = err as { message?: string };
        if (active) setError(e?.message ?? 'Failed to load countries');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const create = async (dto: CreateCountryDto) => {
    await countryApi.create(dto);
    await fetch();
  };

  const update = async (id: number, dto: CreateCountryDto) => {
    await countryApi.update(id, dto);
    await fetch();
  };

  const remove = async (id: number) => {
    await countryApi.remove(id);
    await fetch();
  };

  return { countries, loading, error, refetch: fetch, create, update, remove };
}
