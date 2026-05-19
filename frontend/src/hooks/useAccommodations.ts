import { useEffect, useState } from 'react';
import { accommodationApi } from '../api/accommodationApi';
import type { Accommodation, AccommodationFilters } from '../api/types/accommodation';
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

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    accommodationApi
      .findAll(page, size, filters)
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) setError(err?.message ?? 'Failed to load accommodations');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, size, filtersKey]);

  return { data, loading, error };
}
