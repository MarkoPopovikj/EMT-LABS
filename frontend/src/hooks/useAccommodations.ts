import { useCallback, useEffect, useState } from 'react';
import { accommodationApi } from '../api/accommodationApi';
import type { Accommodation, AccommodationFilters, CreateAccommodationDto } from '../api/types/accommodation';
import type { SpringPage } from '../api/types/page';

export function useAccommodations(
  page: number,
  size: number,
  filters: AccommodationFilters = {}
) {
  const [data, setData] = useState<SpringPage<Accommodation> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const filtersKey = JSON.stringify(filters);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const result = await accommodationApi.findAll(page, size, JSON.parse(filtersKey));
      setData(result);
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e?.message ?? 'Failed to load accommodations');
    } finally {
      setLoading(false);
    }
  }, [page, size, filtersKey]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    accommodationApi
      .findAll(page, size, JSON.parse(filtersKey))
      .then((result) => { if (active) setData(result); })
      .catch((err: unknown) => {
        const e = err as { message?: string };
        if (active) setError(e?.message ?? 'Failed to load accommodations');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, size, filtersKey]);

  const create = async (dto: CreateAccommodationDto) => {
    await accommodationApi.create(dto);
    await fetch();
  };

  const update = async (id: number, dto: CreateAccommodationDto) => {
    await accommodationApi.update(id, dto);
    await fetch();
  };

  const remove = async (id: number) => {
    await accommodationApi.remove(id);
    await fetch();
  };

  return { data, loading, error, refetch: fetch, create, update, remove };
}
