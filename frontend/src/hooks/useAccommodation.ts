import { useEffect, useState } from 'react';
import { accommodationApi } from '../api/accommodationApi';
import type { Accommodation } from '../api/types/accommodation';

export function useAccommodation(id: number | undefined) {
  const [accommodation, setAccommodation] = useState<Accommodation | null>(null);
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
    accommodationApi
      .findById(id)
      .then((data) => {
        if (active) setAccommodation(data);
      })
      .catch((err) => {
        if (active) setError(err?.response?.data?.message ?? err?.message ?? 'Failed to load accommodation');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return { accommodation, loading, error };
}
